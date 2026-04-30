import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { newsData } from '@/lib/news-data'

export async function generateStaticParams() {
  return newsData.map((item) => ({
    id: item.id,
    locale: 'vi'
  })).concat(
    newsData.map((item) => ({
      id: item.id,
      locale: 'en'
    }))
  )
}

export function generateMetadata({ params }: { params: { id: string; locale: string } }) {
  const article = newsData.find((item) => item.id === params.id)
  if (!article) return {}

  const title = params.locale === 'en' ? article.titleEn : article.title
  const description = params.locale === 'en' ? article.descriptionEn : article.description

  return {
    title: title + ' | VKU FinTech',
    description: description,
    openGraph: {
      title: title,
      description: description,
      images: [article.image],
    },
  }
}

export default function NewsDetailPage({ params }: { params: { id: string; locale: string } }) {
  const article = newsData.find((item) => item.id === params.id)

  if (!article) {
    notFound()
  }

  const title = params.locale === 'en' ? article.titleEn : article.title
  const description = params.locale === 'en' ? article.descriptionEn : article.description
  const content = params.locale === 'en' ? article.contentEn : article.content

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link href={`/${params.locale}`}>
          <Button
            variant="ghost"
            className="mb-8 text-[#124c96] hover:bg-blue-50"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {params.locale === 'en' ? 'Back' : 'Quay lại'}
          </Button>
        </Link>

        {/* Article Header */}
        <article className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Featured Image */}
          <div className="relative w-full h-96 overflow-hidden bg-gray-200">
            <Image
              src={article.image}
              alt={title}
              fill
              className="object-cover"
              onError={(e) => {
                const img = e.target as HTMLImageElement
                img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="400"%3E%3Crect fill="%23e0e0e0" width="800" height="400"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="%23999" text-anchor="middle" dy=".3em"%3EFintech News%3C/text%3E%3C/svg%3E'
              }}
            />
          </div>

          {/* Article Content */}
          <div className="p-8 md:p-12">
            {/* Meta Information */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
              <span className="text-sm font-medium text-gray-500">
                {params.locale === 'en' ? 'Published' : 'Công bố'}
              </span>
              <span className="text-lg font-semibold text-[#124c96]">{article.date}</span>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto"
              >
                <Button
                  variant="outline"
                  className="border-[#124c96] text-[#124c96] hover:bg-blue-50"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  {params.locale === 'en' ? 'Original Source' : 'Nguồn gốc'}
                </Button>
              </a>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-[#124c96] mb-6 leading-tight">
              {title}
            </h1>

            {/* Description */}
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              {description}
            </p>

            {/* Content */}
            <div className="prose prose-lg max-w-none text-gray-700">
              {content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="mb-6 leading-relaxed whitespace-pre-wrap">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Footer */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-[#124c96] mb-2">
                    {params.locale === 'en' ? 'Want to learn more?' : 'Muốn tìm hiểu thêm?'}
                  </h3>
                  <p className="text-gray-600">
                    {params.locale === 'en'
                      ? 'Visit the original source or contact us for more information about VKU FinTech programs.'
                      : 'Truy cập nguồn gốc hoặc liên hệ chúng tôi để biết thêm thông tin về các chương trình VKU FinTech.'}
                  </p>
                </div>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    className="bg-[#124c96] hover:bg-[#0a3a7a] text-white"
                    size="lg"
                  >
                    {params.locale === 'en' ? 'Read More' : 'Đọc thêm'}
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Related News */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-[#124c96] mb-8">
            {params.locale === 'en' ? 'More News' : 'Tin Tức Khác'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsData
              .filter((item) => item.id !== article.id)
              .slice(0, 3)
              .map((relatedArticle) => {
                const relatedTitle = params.locale === 'en' ? relatedArticle.titleEn : relatedArticle.title

                return (
                  <Link key={relatedArticle.id} href={`/${params.locale}/news/${relatedArticle.id}`}>
                    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden h-full cursor-pointer group">
                      <div className="relative w-full h-40 overflow-hidden bg-gray-200">
                        <Image
                          src={relatedArticle.image}
                          alt={relatedTitle}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            const img = e.target as HTMLImageElement
                            img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="200"%3E%3Crect fill="%23e0e0e0" width="400" height="200"/%3E%3C/svg%3E'
                          }}
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-[#124c96] line-clamp-2 group-hover:text-[#0a3a7a]">
                          {relatedTitle}
                        </h3>
                        <p className="text-xs text-gray-500 mt-2">{relatedArticle.date}</p>
                      </div>
                    </div>
                  </Link>
                )
              })}
          </div>
        </div>
      </div>
    </main>
  )
}
