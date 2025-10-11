"use client"

import { CheckCircle2, Camera, Cpu, MessageSquare } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      icon: Camera,
      title: "Scan or Upload",
      desc: "Take a photo with your camera or upload a leaf image.",
    },
    {
      icon: Cpu,
      title: "ML Analysis",
      desc: "Our models detect possible diseases from the image.",
    },
    {
      icon: MessageSquare,
      title: "AI Guidance",
      desc: "Get clear, step‑by‑step advice in your language.",
    },
  ]

  return (
    <section id="how-it-works" className="py-16 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">How it works</h2>
          <p className="mt-2 text-muted-foreground">Three simple steps to get reliable help</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {steps.map((step, idx) => (
            <div key={idx} className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-leaf-green/10 text-leaf-green">
                  <step.icon className="h-5 w-5" />
                </span>
                <div className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-leaf-green" />
                  <span className="text-sm text-muted-foreground">Step {idx + 1}</span>
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-1">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


