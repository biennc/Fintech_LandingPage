'use client'

import { useTranslations } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function ProgramStructure() {
  const t = useTranslations('structure')

  const years = [
    {
      key: 'year1',
      title: t('year1'),
      desc: t('year1Desc'),
      color: 'from-blue-500 to-blue-600',
    },
    {
      key: 'year2',
      title: t('year2'),
      desc: t('year2Desc'),
      color: 'from-purple-500 to-purple-600',
    },
    {
      key: 'year3',
      title: t('year3'),
      desc: t('year3Desc'),
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      key: 'year4',
      title: t('year4'),
      desc: t('year4Desc'),
      color: 'from-slate-600 to-slate-700',
    },
  ]

  return (
    <section id="program" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#124c96] mb-4 text-balance">
            {t('title')}
          </h2>
          <div className="w-16 h-1 bg-[#124c96] mx-auto"></div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-linear-to-b from-[#124c96] to-transparent"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {years.map((year, index) => (
              <div
                key={year.key}
                className={`${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}
              >
                <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer">
                  <CardHeader className={`bg-linear-to-r ${year.color} text-white group-hover:opacity-90 transition-all`}>
                    <CardTitle className="text-xl group-hover:scale-105 transition-transform origin-left">{year.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      {year.desc}
                    </p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p>✓ 32 tín chỉ/năm</p>
                      <p>✓ Cân bằng lý thuyết và thực hành</p>
                      <p>✓ Dự án thực tế</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Outcomes */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-[#124c96] mb-8 text-center">
            {t('outcomes')}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Kỹ Năng Kỹ Thuật',
                items: ['Lập trình (Python, Java, JavaScript)', 'Blockchain & Crypto', 'Cloud Computing']
              },
              {
                title: 'Kiến Thức Tài Chính',
                items: ['Kinh tế vĩ mô & vi mô', 'Quản lý tài chính', 'Quy định & Tuân thủ']
              },
              {
                title: 'Kỹ Năng Mềm',
                items: ['Tư duy phản biện', 'Giao tiếp & Hợp tác', 'Lãnh đạo & Quản lý']
              },
              {
                title: 'Công Nghệ AI/ML',
                items: ['Machine Learning & Deep Learning', 'Xử lý dữ liệu', 'Tự động hóa']
              },
              {
                title: 'An Ninh Mạng',
                items: ['Bảo mật ứng dụng', 'Quản lý rủi ro', 'Kiểm toán hệ thống']
              },
              {
                title: 'Sáng Tạo & Kinh Doanh',
                items: ['Khởi động công ty', 'Quản lý dự án', 'Tư duy sáng tạo']
              },
            ].map((outcome, index) => (
              <Card key={index} className="border-l-4 border-l-[#124c96] shadow-md hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg text-[#124c96]">{outcome.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {outcome.items.map((item, i) => (
                      <li key={i} className="text-gray-700 text-sm flex items-start gap-2">
                        <span className="text-[#124c96] font-bold mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
