// News API integration - client-side wrapper for server API
export interface NewsArticle {
  title: string
  description: string
  content?: string
  url: string
  image: string | null
  publishedAt: string
  source: {
    name: string
    url?: string
  }
}

export async function fetchAgriculturalNews(): Promise<NewsArticle[]> {
  try {
    const response = await fetch("/api/news")

    if (!response.ok) {
      throw new Error("Failed to fetch news from server")
    }

    const articles = await response.json()
    return articles
  } catch (error) {
    console.error("Error fetching news:", error)

    // Return fallback mock data if server request fails
    const mockNews: NewsArticle[] = [
      {
        title: "New Drought-Resistant Wheat Varieties Released by Agricultural Research Institute",
        description:
          "Scientists develop wheat varieties that can withstand extended drought conditions, promising better yields for farmers in arid regions.",
        content:
          "Agricultural researchers have successfully developed new wheat varieties that show remarkable resistance to drought conditions...",
        url: "https://example.com/news/drought-resistant-wheat",
        image: "/wheat-field-in-drought-conditions.jpg",
        publishedAt: "2025-01-15T10:30:00Z",
        source: {
          name: "Agricultural News Today",
          url: "https://example.com",
        },
      },
      {
        title: "Government Announces Major Subsidy Program for Organic Farming Transition",
        description:
          "New policy provides financial support to farmers switching from conventional to organic farming methods.",
        content:
          "The government has unveiled a comprehensive subsidy program aimed at encouraging farmers to transition to organic farming practices...",
        url: "https://example.com/news/organic-farming-subsidy",
        image: "/organic-farming-with-natural-fertilizers.jpg",
        publishedAt: "2025-01-14T14:20:00Z",
        source: {
          name: "Farm Policy Weekly",
          url: "https://example.com",
        },
      },
      {
        title: "AI Technology Revolutionizes Crop Disease Detection in Indian Agriculture",
        description:
          "Machine learning algorithms now help farmers identify plant diseases with 95% accuracy using smartphone cameras.",
        content:
          "Artificial intelligence is transforming how farmers detect and manage crop diseases, with new mobile applications achieving unprecedented accuracy...",
        url: "https://example.com/news/ai-crop-disease-detection",
        image: "/ai-technology-in-agriculture.jpg",
        publishedAt: "2025-01-13T09:15:00Z",
        source: {
          name: "Tech Agriculture",
          url: "https://example.com",
        },
      },
      {
        title: "Monsoon Forecast Predicts Above-Normal Rainfall This Season",
        description:
          "Meteorological department forecasts favorable monsoon conditions, bringing hope for better crop yields.",
        content:
          "The India Meteorological Department has released its monsoon forecast, predicting above-normal rainfall across most agricultural regions...",
        url: "https://example.com/news/monsoon-forecast",
        image: "/monsoon-rain-over-agricultural-fields.jpg",
        publishedAt: "2025-01-12T16:45:00Z",
        source: {
          name: "Weather Update",
          url: "https://example.com",
        },
      },
    ]

    return mockNews
  }
}
