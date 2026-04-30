'use client'

import { useTranslations } from 'next-intl'
import { useLocale } from 'next-intl'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ExternalLink, ArrowRight } from 'lucide-react'
import { newsData } from '@/lib/news-data'

export function News() {
  const t = useTranslations('news')
  const locale = useLocale()

  return (
    <section id="news" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#124c96] mb-4 text-balance">
            {t('title')}
          </h2>
          <div className="w-16 h-1 bg-[#124c96] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {newsData.map((item) => {
            const title = locale === 'en' ? item.titleEn : item.title
            const description = locale === 'en' ? item.descriptionEn : item.description
            
            return (
              <Card
                key={item.id}
                className="border-0 border-l-4 border-l-[#124c96] shadow-md hover:shadow-2xl hover:border-l-[#0a3a7a] transition-all duration-300 hover:-translate-y-2 overflow-hidden flex flex-col group"
              >
                <div className="h-2 bg-linear-to-r from-[#124c96] to-[#0a3a7a]"></div>
                
                {/* Image Section */}
                <div className="relative w-full h-48 overflow-hidden bg-gray-200">
                  <Image
                    src={item.image}
                    alt={title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement
                      img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="200"%3E%3Crect fill="%23e0e0e0" width="400" height="200"/%3E%3Ctext x="50%25" y="50%25" font-size="18" fill="%23999" text-anchor="middle" dy=".3em"%3EFintech News%3C/text%3E%3C/svg%3E'
                    }}
                  />
                </div>

                <CardHeader>
                  <CardTitle className="text-base text-[#124c96] line-clamp-2">
                    {title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-3">
                    {description}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-2">
                    <span className="text-xs text-gray-500">{item.date}</span>
                    <div className="flex gap-2">
                      <Link href={`/${locale}/news/${item.id}`}>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[#124c96] hover:text-[#0a3a7a] hover:bg-blue-50"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[#124c96] hover:text-[#0a3a7a] hover:bg-blue-50"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Link href={`/${locale}#news`}>
            <Button
              className="bg-[#124c96] hover:bg-[#0a3a7a] text-white hover:shadow-lg hover:scale-105 transition-all duration-300"
              size="lg"
            >
              {t('viewMore')}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
