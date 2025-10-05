# train_gpu_safe.py
"""
GPU-optimized training script with memory-leak protections and diagnostics.
- Uses mixed precision (torch.amp)
- Moves tensors non-blocking to GPU
- Uses pin_memory in DataLoader
- Saves checkpoints with CPU tensors
- Prints basic GPU memory stats to help detect leaks
- Calls gc.collect() and torch.cuda.empty_cache() between epochs
- Adjust `num_workers` if you are on Windows (set to 0 if you hit issues)
"""

import os
import shutil
import time
import gc
from pathlib import Path

import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader
from torchvision import models, transforms
from torchvision.datasets import ImageFolder
from sklearn.metrics import (accuracy_score, precision_score, recall_score,
                             f1_score, confusion_matrix, classification_report)
import matplotlib.pyplot as plt
import seaborn as sns
from tqdm import tqdm  # progress bar
from torchvision.models import efficientnet_b0, EfficientNet_B0_Weights

# ====== CONFIG ======
dataset_root = r"S:\plant detection\MasterDataset"
train_folder = "train"
if "val" in os.listdir(dataset_root):
    val_folder = "val"
elif "valid" in os.listdir(dataset_root):
    val_folder = "valid"
else:
    raise ValueError("Validation folder not found. It should be 'val' or 'valid'.")
test_folder = "test"

batch_size = 32                  # reduce if OOM
num_epochs = 10
learning_rate = 1e-4
checkpoint_dir = "checkpoints"
os.makedirs(checkpoint_dir, exist_ok=True)

# Data loader workers (Windows: using 0 is safest; increase on Linux)
cpu_count = os.cpu_count() or 4
num_workers = min(4, max(0, cpu_count // 2))  # safe default; set 0 on Windows if you get issues
pin_memory = True  # helpful for GPU training

# ====== Dataset Preparation (reorganize to crop-level classes) ======
def create_crop_classifier_dataset(src_root, dest_root, folders, move_files=False):
    for fld in folders:
        src = os.path.join(src_root, fld)
        dst = os.path.join(dest_root, fld)
        if not os.path.exists(src):
            raise ValueError(f"Folder {src} does not exist.")
        os.makedirs(dst, exist_ok=True)

        for disease_folder in os.listdir(src):
            src_sub = os.path.join(src, disease_folder)
            if not os.path.isdir(src_sub):
                continue
            crop = disease_folder.split("___")[0]
            dst_crop = os.path.join(dst, crop)
            os.makedirs(dst_crop, exist_ok=True)

            img_list = os.listdir(src_sub)
            for img in tqdm(img_list, desc=f"Processing {disease_folder}", unit="img"):
                src_img = os.path.join(src_sub, img)
                dst_img = os.path.join(dst_crop, f"{disease_folder}__{img}")
                if move_files:
                    shutil.move(src_img, dst_img)
                else:
                    shutil.copy(src_img, dst_img)


crop_dataset_root = "CropClassifier_Local"
if not os.path.exists(crop_dataset_root):
    print("Creating CropClassifier dataset structure...")
    create_crop_classifier_dataset(dataset_root, crop_dataset_root,
                                   [train_folder, val_folder, test_folder],
                                   move_files=False)
else:
    print("Reorganized dataset already exists. Using:", crop_dataset_root)

# ====== MAIN EXECUTION ======
def print_cuda_stats(prefix=""):
    if torch.cuda.is_available():
        print(f"{prefix} GPU memory allocated: {torch.cuda.memory_allocated() / (1024**2):.1f} MB")
        print(f"{prefix} GPU memory reserved : {torch.cuda.memory_reserved() / (1024**2):.1f} MB")
    else:
        print(f"{prefix} CUDA not available")

if __name__ == "__main__":
    # Device
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print("Device:", device)

    # Data Transforms (you can add augmentation for training)
    data_transforms = {
        "train": transforms.Compose([
            transforms.Resize((320, 320)),
            transforms.RandomHorizontalFlip(),
            transforms.RandomVerticalFlip(),
            transforms.RandomRotation(10),
            transforms.ColorJitter(0.1, 0.1, 0.1, 0.02),
            transforms.ToTensor(),
            transforms.Normalize([0.485, 0.456, 0.406],
                                 [0.229, 0.224, 0.225])
        ]),
        "val": transforms.Compose([
            transforms.Resize((320, 320)),
            transforms.ToTensor(),
            transforms.Normalize([0.485, 0.456, 0.406],
                                 [0.229, 0.224, 0.225])
        ]),
        "test": transforms.Compose([
            transforms.Resize((320, 320)),
            transforms.ToTensor(),
            transforms.Normalize([0.485, 0.456, 0.406],
                                 [0.229, 0.224, 0.225])
        ]),
    }

    # Image Datasets
    image_datasets = {
        "train": ImageFolder(os.path.join(crop_dataset_root, train_folder), data_transforms["train"]),
        "val": ImageFolder(os.path.join(crop_dataset_root, val_folder), data_transforms["val"]),
        "test": ImageFolder(os.path.join(crop_dataset_root, test_folder), data_transforms["test"]),
    }

    # Dataloaders
    dataloaders = {
        x: DataLoader(
            image_datasets[x],
            batch_size=batch_size,
            shuffle=(x == "train"),
            num_workers=(0 if os.name == "nt" else num_workers),  # Windows often safer with 0
            pin_memory=(pin_memory and torch.cuda.is_available()),
            persistent_workers=(False if os.name == "nt" else (num_workers > 0))
        )
        for x in ["train", "val", "test"]
    }

    class_names = image_datasets["train"].classes
    num_classes = len(class_names)
    print("Classes:", class_names)
    print(f"Train samples: {len(image_datasets['train'])}, Val samples: {len(image_datasets['val'])}, Test samples: {len(image_datasets['test'])}")

    # ====== Model: EfficientNet (transfer learning - freeze features) ======
    model = models.efficientnet_b0(weights=EfficientNet_B0_Weights.IMAGENET1K_V1)  # will use pretrained weights
    for param in model.features.parameters():
        param.requires_grad = False  # freeze backbone initially

    in_features = model.classifier[1].in_features
    model.classifier[1] = nn.Linear(in_features, num_classes)
    model = model.to(device)

    criterion = nn.CrossEntropyLoss()
    optimizer = optim.Adam(model.parameters(), lr=learning_rate)

    # Mixed precision scaler (use torch.amp API)
    scaler = torch.amp.GradScaler(enabled=(device.type == "cuda"))

    best_val_acc = 0.0
    best_model_path = None

    # Training loop with memory-leak safe patterns
    for epoch in range(1, num_epochs + 1):
        epoch_start = time.time()
        print(f"\n--- Epoch {epoch}/{num_epochs} ---")
        for phase in ["train", "val"]:
            if phase == "train":
                model.train()
            else:
                model.eval()

            running_loss = 0.0
            running_corrects = 0
            all_labels, all_preds = [], []

            pbar = tqdm(dataloaders[phase], desc=f"{phase} epoch {epoch}", unit="batch")
            for batch_idx, (inputs, labels) in enumerate(pbar):
                # move to device (non_blocking if pinned)
                inputs = inputs.to(device, non_blocking=True)
                labels = labels.to(device, non_blocking=True)

                optimizer.zero_grad(set_to_none=True)

                with torch.set_grad_enabled(phase == "train"):
                    # autocast for mixed precision (use "cuda" device hint)
                    with torch.amp.autocast(device_type="cuda" if device.type == "cuda" else "cpu", enabled=(device.type == "cuda")):
                        outputs = model(inputs)
                        loss = criterion(outputs, labels)

                    _, preds = torch.max(outputs, 1)

                    if phase == "train":
                        scaler.scale(loss).backward()
                        scaler.step(optimizer)
                        scaler.update()

                # metrics accumulation
                running_loss += loss.item() * inputs.size(0)
                running_corrects += torch.sum(preds == labels.data).item()
                all_labels.extend(labels.cpu().numpy())
                all_preds.extend(preds.cpu().numpy())

                # free local references to avoid accidental retention
                del outputs, preds, loss
                del inputs, labels
                torch.cuda.empty_cache() if device.type == "cuda" else None

                if (batch_idx + 1) % 50 == 0:
                    print_cuda_stats(prefix=f" Epoch {epoch} {phase} batch {batch_idx+1} ->")

            epoch_loss = running_loss / len(image_datasets[phase])
            epoch_acc = running_corrects / len(image_datasets[phase])
            print(f"{phase} — Loss: {epoch_loss:.4f} | Acc: {epoch_acc:.4f}")

            if phase == "val":
                prec = precision_score(all_labels, all_preds, average="weighted", zero_division=0)
                rec = recall_score(all_labels, all_preds, average="weighted", zero_division=0)
                f1 = f1_score(all_labels, all_preds, average="weighted", zero_division=0)
                print(f"Val precision: {prec:.4f}, recall: {rec:.4f}, f1: {f1:.4f}")

                # Save checkpoint for this epoch (move state_dict to CPU to avoid GPU-tied tensors)
                ckpt_path = os.path.join(checkpoint_dir, f"epoch_{epoch}.pth")
                try:
                    state_dict_cpu = {k: v.cpu() for k, v in model.state_dict().items()}
                    torch.save(state_dict_cpu, ckpt_path)
                    print("Saved checkpoint:", ckpt_path)
                except Exception as e:
                    print("Warning: failed to save checkpoint:", e)

                # Update best model
                if epoch_acc > best_val_acc:
                    best_val_acc = epoch_acc
                    best_model_path = os.path.join(checkpoint_dir, "best_model.pth")
                    try:
                        state_dict_cpu = {k: v.cpu() for k, v in model.state_dict().items()}
                        torch.save(state_dict_cpu, best_model_path)
                        print("Updated best model:", best_model_path)
                    except Exception as e:
                        print("Warning: failed to save best model:", e)

        epoch_end = time.time()
        print(f"Epoch {epoch} finished in {(epoch_end - epoch_start)/60:.2f} minutes. Best val acc so far: {best_val_acc:.4f}")
        # Run GC and clear caches to reduce memory fragmentation
        gc.collect()
        if device.type == "cuda":
            torch.cuda.empty_cache()
            print_cuda_stats(prefix="After GC ->")

    print("\nTraining done. Best val accuracy:", best_val_acc)

    # ====== Test Evaluation ======
    if best_model_path is None:
        raise RuntimeError("No best model found (training likely failed to produce best_model.pth).")

    # Load model weights (map to device)
    print("Loading best model from:", best_model_path)
    sd = torch.load(best_model_path, map_location="cpu")
    model.load_state_dict(sd)
    model = model.to(device)
    model.eval()

    test_labels, test_preds = [], []

    with torch.no_grad():
        for inputs, labels in tqdm(dataloaders["test"], desc="Testing", unit="batch"):
            inputs = inputs.to(device, non_blocking=True)
            labels = labels.to(device, non_blocking=True)
            outputs = model(inputs)
            _, preds = torch.max(outputs, 1)

            test_labels.extend(labels.cpu().numpy())
            test_preds.extend(preds.cpu().numpy())

            del outputs, preds, inputs, labels
            torch.cuda.empty_cache() if device.type == "cuda" else None

    acc = accuracy_score(test_labels, test_preds)
    prec = precision_score(test_labels, test_preds, average="weighted", zero_division=0)
    rec = recall_score(test_labels, test_preds, average="weighted", zero_division=0)
    f1 = f1_score(test_labels, test_preds, average="weighted", zero_division=0)

    print("\n===== Test Results =====")
    print(f"Accuracy: {acc:.4f}")
    print(f"Precision: {prec:.4f}")
    print(f"Recall: {rec:.4f}")
    print(f"F1 Score: {f1:.4f}")
    print("\nClassification Report:")
    print(classification_report(test_labels, test_preds, target_names=class_names))

    # Confusion matrix (plot)
    cm = confusion_matrix(test_labels, test_preds)
    plt.figure(figsize=(10, 8))
    sns.heatmap(cm, annot=True, fmt="d", cmap="Blues",
                xticklabels=class_names, yticklabels=class_names)
    plt.xlabel("Predicted")
    plt.ylabel("True")
    plt.title("Confusion Matrix - Test")
    plt.tight_layout()
    plt.show()
