'use client'

import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface Partner {
  id: number
  name: string
  description: string
  website: string
  logo?: string
}

const partners: Partner[] = [
  {
    id: 1,
    name: 'Hanwha Life Finance',
    description: 'Leading financial institution',
    website: 'https://www.hanwhalife.com/',
  },
  {
    id: 2,
    name: 'ChildFund Korea',
    description: 'International development organization',
    website: 'https://www.childfund.or.kr/',
  },
  {
    id: 3,
    name: 'Vietnam-Korea University of Information and Communication Technology of Technology',
    description: 'Technology & Innovation Partner',
    website: 'https://dut.udn.vn/',
  },
  {
    id: 4,
    name: 'Fintech Cube Korea',
    description: 'FinTech Innovation Center',
    website: 'https://www.fintechcube.com/',
  },
  {
    id: 5,
    name: 'EVENTISTA',
    description: 'Event Management & Marketing',
    website: 'https://eventista.vn/',
  },
  {
    id: 6,
    name: 'Vietnam E-Commerce Association',
    description: 'Digital Commerce Partner',
    website: 'https://vecom.vn/',
  },
]

export function Partners() {
  const t = useTranslations()

  return (
    <section id="partners" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('partners.title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            {t('partners.description')}
          </p>
          <div className="w-20 h-1 bg-[#124c96] mx-auto"></div>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="group bg-white rounded-lg border border-gray-200 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:border-[#124c96]"
            >
              {/* Partner Card */}
              <div className="p-6 h-full flex flex-col justify-between">
                {/* Content */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#124c96] transition-colors">
                    {partner.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {partner.description}
                  </p>
                </div>

                {/* Divider */}
                <div className="w-0 h-0.5 bg-[#124c96] mb-4 group-hover:w-full transition-all duration-300"></div>

                {/* Button */}
                <Link href={partner.website} target="_blank" rel="noopener noreferrer">
                  <Button
                    className="w-full bg-[#124c96] hover:bg-[#0a3a7a] text-white transition-all duration-300 group-hover:shadow-lg"
                    variant="default"
                  >
                    {t('partners.viewWebsite')}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
