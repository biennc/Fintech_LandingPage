'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'

const galleryImages = [
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ohSBaSVww5j9YNV6n7xbpDWX417VnJ.png',
    title: 'Khuôn viên VKU',
    category: 'campus'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-W0rhsYaWV4xwknTzQj7ktGYxYFZ28r.png',
    title: 'Logo VKU',
    category: 'campus'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-odxDk6cGQCkNTIxUueFYQ70gyNOTqQ.png',
    title: 'FinTech Hub Grand Opening',
    category: 'events'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pqGcNkWGJ54KRySq3V5l8KVqdCFSmG.png',
    title: 'Hội thảo Fintech',
    category: 'events'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5KnwNOrSiFWLoBQSIDMLx1uxMqPOth.png',
    title: 'Hợp tác quốc tế',
    category: 'events'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ALMey3r1M3Wj3JqGG1m9DRb2hIKOOx.png',
    title: 'Sinh viên trình bày dự án',
    category: 'students'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-XBGW9Dj7BDXwFTDLaFlSmEmCSbgR1f.png',
    title: 'Thí nghiệm tại lab',
    category: 'students'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-e6dOX2gFWylAECwuRFq4VM6BiJV0ym.png',
    title: 'Sinh viên FinTech',
    category: 'students'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0lUA8ZUq0U40xuH1m2xtpBWSe3Wtny.png',
    title: 'Đội ngũ giảng viên',
    category: 'events'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-J2TN7ifnmwhlnrmgcThjKlwv2KWH6u.png',
    title: 'Tham quan FinTech Hub',
    category: 'events'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lBvW633WOGB24bRTJStfTDyCoXzKwg.png',
    title: 'Sinh viên tham gia sự kiện',
    category: 'students'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-IsA781Mtgflo8s1BhhQaUvHImLn5Wb.jpeg',
    title: 'Sinh viên trên đường bay',
    category: 'students'
  }
]

export function Gallery() {
  const t = useTranslations('gallery')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredImages = selectedCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory)

  const categories = [
    { id: 'all', label: 'Tất cả' },
    { id: 'campus', label: t('campus') },
    { id: 'events', label: t('events') },
    { id: 'students', label: t('students') }
  ]

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#124c96] mb-4 text-balance">
            {t('title')}
          </h2>
          <div className="w-16 h-1 bg-[#124c96] mx-auto"></div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105 ${selectedCategory === cat.id
                  ? 'bg-[#124c96] text-white shadow-lg hover:shadow-xl hover:bg-[#0a3a7a]'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300 hover:shadow-md'
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer h-64"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end">
                <div className="w-full p-4 bg-linear-to-t from-black/80 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="font-semibold">{image.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
