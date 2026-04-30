'use client'

import { useTranslations } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function About() {
  const t = useTranslations('about')

  return (
    <section id="about" className="py-20 bg-linear-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#124c96] mb-4 text-balance">
            {t('title')}
          </h2>
          <div className="w-16 h-1 bg-[#124c96] mx-auto mb-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer">
            <CardHeader className="bg-linear-to-r from-[#124c96] to-[#0a3a7a] text-white group-hover:from-[#0a3a7a] group-hover:to-[#051d52] transition-all">
              <CardTitle className="text-lg">{t('duration')}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-gray-700 text-sm leading-relaxed">
                Một chương trình đào tạo toàn diện trong 4 năm, kết hợp lý thuyết và thực hành
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer">
            <CardHeader className="bg-linear-to-r from-[#124c96] to-[#0a3a7a] text-white group-hover:from-[#0a3a7a] group-hover:to-[#051d52] transition-all">
              <CardTitle className="text-lg">{t('credits')}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-gray-700 text-sm leading-relaxed">
                127 tín chỉ được phân bổ hợp lý giữa các môn học chuyên ngành và kỹ năng mềm
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer">
            <CardHeader className="bg-linear-to-r from-[#124c96] to-[#0a3a7a] text-white group-hover:from-[#0a3a7a] group-hover:to-[#051d52] transition-all">
              <CardTitle className="text-lg">Năng Lực</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-gray-700 text-sm leading-relaxed">
                Phát triển kỹ năng lãnh đạo, tư duy phản biện và khả năng sáng tạo
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <p className="text-gray-800 leading-relaxed text-lg mb-6">
            {t('description')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-8 h-8 bg-[#124c96] rounded-full flex items-center justify-center text-white font-bold">✓</div>
              <div>
                <h3 className="font-bold text-[#124c96] mb-2">Công Nghệ Hiện Đại</h3>
                <p className="text-gray-700 text-sm">Học tập các công nghệ mới nhất như Blockchain, AI, và Cloud Computing</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-8 h-8 bg-[#124c96] rounded-full flex items-center justify-center text-white font-bold">✓</div>
              <div>
                <h3 className="font-bold text-[#124c96] mb-2">Kinh Nghiệm Thực Tế</h3>
                <p className="text-gray-700 text-sm">Thực tập tại các công ty hàng đầu trong ngành Fintech</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-8 h-8 bg-[#124c96] rounded-full flex items-center justify-center text-white font-bold">✓</div>
              <div>
                <h3 className="font-bold text-[#124c96] mb-2">Tầm Nhìn Quốc Tế</h3>
                <p className="text-gray-700 text-sm">Hợp tác với các trường đại học hàng đầu trên thế giới</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-8 h-8 bg-[#124c96] rounded-full flex items-center justify-center text-white font-bold">✓</div>
              <div>
                <h3 className="font-bold text-[#124c96] mb-2">Hỗ Trợ Toàn Diện</h3>
                <p className="text-gray-700 text-sm">Được hỗ trợ từ các giảng viên giàu kinh nghiệm và các mentor từ ngành</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
