'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'

export function School() {
  const t = useTranslations()

  return (
    <section id="school" className="py-20 bg-linear-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('school.title')}
          </h2>
          <div className="w-20 h-1 bg-[#124c96] mx-auto mb-6"></div>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Image */}
          <div className="relative h-96 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-W0rhsYaWV4xwknTzQj7ktGYxYFZ28r.png"
              alt="VKU Campus"
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Right - Vision & Mission */}
          <div className="space-y-8">
            {/* Vision */}
            <div className="group bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-[#124c96]">
              <h3 className="text-2xl font-bold text-[#124c96] mb-3 group-hover:text-[#0a3a7a] transition-colors">
                {t('school.vision')}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {t('school.visionDesc')}
              </p>
            </div>

            {/* Mission */}
            <div className="group bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-[#124c96]">
              <h3 className="text-2xl font-bold text-[#124c96] mb-3 group-hover:text-[#0a3a7a] transition-colors">
                {t('school.mission')}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {t('school.missionDesc')}
              </p>
            </div>

            {/* Values */}
            <div className="group bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-[#124c96]">
              <h3 className="text-2xl font-bold text-[#124c96] mb-3 group-hover:text-[#0a3a7a] transition-colors">
                {t('school.values')}
              </h3>
              <p className="text-gray-700 leading-relaxed font-medium">
                {t('school.valuesDesc')}
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-white rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
            <div className="text-4xl font-bold text-[#124c96] mb-2">10+</div>
            <p className="text-gray-700 font-medium">{t('school.faculties')}</p>
          </div>
          <div className="text-center p-8 bg-white rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
            <div className="text-4xl font-bold text-[#124c96] mb-2">7000+</div>
            <p className="text-gray-700 font-medium">{t('school.students')}</p>
          </div>
          <div className="text-center p-8 bg-white rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
            <div className="text-4xl font-bold text-[#124c96] mb-2">1957</div>
            <p className="text-gray-700 font-medium">{t('school.established')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
