import { NextResponse } from "next/server"

export interface NewsArticle {
  title: string
  description: string
  url: string
  image: string | null
  publishedAt: string
  source: {
    name: string
  }
}

export async function GET() {
  // Fallback news data
  const fallbackNews: NewsArticle[] = [
    {
      title: "New Drought-Resistant Wheat Varieties Released by Agricultural Research Institute",
      description:
        "Scientists develop wheat varieties that can withstand extended drought conditions, promising better yields for farmers in arid regions.",
      url: "#",
      image: "/wheat-field-in-drought-conditions.jpg",
      publishedAt: new Date().toISOString(),
      source: { name: "Agricultural News Today" },
    },
    {
      title: "Government Announces Major Subsidy Program for Organic Farming Transition",
      description:
        "New policy provides financial support to farmers switching from conventional to organic farming methods.",
      url: "#",
      image: "/organic-farming-with-natural-fertilizers.jpg",
      publishedAt: new Date().toISOString(),
      source: { name: "Farm Policy Weekly" },
    },
    {
      title: "AI Technology Revolutionizes Crop Disease Detection in Indian Agriculture",
      description:
        "Machine learning algorithms now help farmers identify plant diseases with 95% accuracy using smartphone cameras.",
      url: "#",
      image: "/ai-technology-in-agriculture.jpg",
      publishedAt: new Date().toISOString(),
      source: { name: "Tech Agriculture" },
    },
    {
      title: "Monsoon Forecast Predicts Above-Normal Rainfall This Season",
      description:
        "Meteorological department forecasts favorable monsoon conditions, bringing hope for better crop yields.",
      url: "#",
      image: "/monsoon-rain-over-agricultural-fields.jpg",
      publishedAt: new Date().toISOString(),
      source: { name: "Weather Update" },
    },
    {
      title: "Success Story: Maharashtra Farmer Doubles Income with Smart Farming Techniques",
      description:
        "Local farmer shares how precision agriculture and technology adoption led to remarkable income growth.",
      url: "#",
      image: "/successful-farmer-with-modern-farming-equipment.jpg",
      publishedAt: new Date().toISOString(),
      source: { name: "Success Stories" },
    },
    {
      title: "New Integrated Pest Management Methods Show 80% Effectiveness",
      description:
        "Research reveals that combining biological and chemical pest control methods significantly reduces crop damage.",
      url: "#",
      image: "/pest-control-in-agriculture.jpg",
      publishedAt: new Date().toISOString(),
      source: { name: "Research News" },
    },
  ]

  try {
    // Use server-side environment variable (without NEXT_PUBLIC prefix)
    const apiKey = process.env.NEWS_API_KEY

    if (!apiKey) {
      console.log("NEWS_API_KEY not configured, using fallback data")
      return NextResponse.json(fallbackNews)
    }

    const response = await fetch(
      `https://newsapi.org/v2/everything?q=agriculture+farming+crops+india&language=en&sortBy=publishedAt&pageSize=20&apiKey=${apiKey}`,
      {
        headers: {
          "User-Agent": "Kisan-Drishti/1.0",
        },
        // Cache for 30 minutes
        next: { revalidate: 1800 },
      },
    )

    if (!response.ok) {
      throw new Error(`News API error: ${response.status}`)
    }

    const data = await response.json()

    const articles: NewsArticle[] =
      data.articles
        ?.filter(
          (article: any) =>
            article.title &&
            article.description &&
            article.url &&
            !article.title.includes("[Removed]") &&
            !article.description.includes("[Removed]"),
        )
        .map((article: any) => ({
          title: article.title,
          description: article.description,
          url: article.url,
          image: article.urlToImage,
          publishedAt: article.publishedAt,
          source: {
            name: article.source.name,
          },
        })) || []

    return NextResponse.json(articles.length > 0 ? articles : fallbackNews)
  } catch (error) {
    console.error("News API error:", error)
    return NextResponse.json(fallbackNews)
  }
}
