'use client'

import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'

export function CTA() {
  const t = useTranslations('cta')
  const b = useTranslations('button')

  return (
    <section className="py-20 bg-linear-to-r from-[#124c96] to-[#0a3a7a]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance">
          {t('title')}
        </h2>
        <p className="text-lg md:text-xl text-gray-100 mb-10 max-w-2xl mx-auto">
          {t('description')}
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button
            className="bg-white text-[#124c96] hover:bg-gray-100 font-semibold px-8 py-3 text-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            size="lg"
          >
            {b('contact')}
          </Button>
          <Button
            variant="outline"
            className="border-white text-[#124c96] hover:bg-[#124c96] font-semibold px-8 py-3 text-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            size="lg"
          >
            {b('learnMore')}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer group">
            <div className="text-4xl font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">2,000+</div>
            <p className="text-gray-100 group-hover:text-white transition-colors">Sinh viên tốt nghiệp</p>
          </div>
          <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer group">
            <div className="text-4xl font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">95%</div>
            <p className="text-gray-100 group-hover:text-white transition-colors">Tỷ lệ việc làm</p>
          </div>
          <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer group">
            <div className="text-4xl font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">20+</div>
            <p className="text-gray-100 group-hover:text-white transition-colors">Đối tác doanh nghiệp</p>
          </div>
        </div>
      </div>
    </section>
  )
}
