"use client"

import { Card, CardContent } from "./ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "./ui/button"
import { useState, useEffect } from "react"
import { fetchAgriculturalNews, type NewsArticle } from "@/lib/news-api"
import { useLanguage } from "@/contexts/language-context"

export function NewsSection() {
  const [newsItems, setNewsItems] = useState<NewsArticle[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const itemsPerView = 4
  const { t } = useLanguage()

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true)
        const articles = await fetchAgriculturalNews()
        setNewsItems(articles)
      } catch (err) {
        setError(t.news.error)
        console.error("News loading error:", err)
      } finally {
        setLoading(false)
      }
    }

    loadNews()
  }, [t.news.error])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + itemsPerView) % newsItems.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - itemsPerView + newsItems.length) % newsItems.length)
  }

  const visibleItems = newsItems.slice(currentIndex, currentIndex + itemsPerView)

  if (loading) {
    return (
      <section id="news" className="py-20 bg-gradient-to-b from-amber-200 via-orange-100 to-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-emerald-900 mb-4">{t.news.title}</h2>
          <p className="text-xl text-emerald-800/80">{t.news.loading}</p>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="news" className="py-20 bg-gradient-to-b from-amber-200 via-orange-100 to-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-emerald-900 mb-4">{t.news.title}</h2>
          <p className="text-xl text-red-400">{error}</p>
        </div>
      </section>
    )
  }

  return (
    <section id="news" className="py-20 bg-gradient-to-b from-amber-200 via-orange-100 to-emerald-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-emerald-900 mb-4">{t.news.title}</h2>
          <p className="text-xl text-emerald-800/80 max-w-2xl mx-auto">{t.news.subtitle}</p>
        </div>

        {/* Nav buttons */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 z-10 hidden lg:block">
          <Button
            onClick={prevSlide}
            variant="outline"
            size="icon"
            className="rounded-full bg-amber-500/30 backdrop-blur-sm border-none hover:bg-amber-500/50 text-emerald-900"
            disabled={newsItems.length <= itemsPerView}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
        </div>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 z-10 hidden lg:block">
          <Button
            onClick={nextSlide}
            variant="outline"
            size="icon"
            className="rounded-full bg-amber-500/30 backdrop-blur-sm border-none hover:bg-amber-500/50 text-emerald-900"
            disabled={newsItems.length <= itemsPerView}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* News grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {visibleItems.map((item, index) => (
            <Card
              key={`${item.title}-${currentIndex}-${index}`}
              className="group overflow-hidden rounded-2xl bg-white border-amber-200 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => window.open(item.url, "_blank")}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 to-transparent opacity-70 group-hover:opacity-80 transition-all" />
              </div>
              <CardContent className="p-5">
                <h3 className="text-sm font-bold text-emerald-900 mb-2 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-xs text-emerald-800/80 mb-3 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex justify-between items-center text-xs text-emerald-700/70">
                  <span>{item.source.name}</span>
                  <span>{new Date(item.publishedAt).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
