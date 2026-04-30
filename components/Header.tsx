'use client'

import { useTranslations } from 'next-intl'
import { useRouter, usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

export function Header({ locale }: { locale: string }) {
  const t = useTranslations()
  const router = useRouter()
  const pathname = usePathname()

  const handleLanguageChange = (newLocale: string) => {
    const pathWithoutLocale = pathname.replace(/^\/(vi|en)/, '')
    router.push(`/${newLocale}${pathWithoutLocale || '/'}`)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <a href={`/${locale}`} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="relative w-12 h-12">
              <Image
                src="/fintech-logo.png"
                alt="FinTech Logo"
                width={48}
                height={48}
                priority
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold text-[#124c96]">
                <img src="/vku-logo.png" alt="VKU Logo" className="w-8 h-4 inline-block mr-1" />
              </span>
              <span className="text-xs text-gray-600">FinTech</span>
            </div>
          </a>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#school" className="text-gray-700 hover:text-[#124c96] transition-colors font-medium text-sm relative group">
              {t('nav.school')}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#124c96] transition-all group-hover:w-full"></span>
            </a>
            <a href="#program" className="text-gray-700 hover:text-[#124c96] transition-colors font-medium text-sm relative group">
              {t('nav.program')}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#124c96] transition-all group-hover:w-full"></span>
            </a>
            <a href="#news" className="text-gray-700 hover:text-[#124c96] transition-colors font-medium text-sm relative group">
              {t('nav.news')}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#124c96] transition-all group-hover:w-full"></span>
            </a>
            <a href="#partners" className="text-gray-700 hover:text-[#124c96] transition-colors font-medium text-sm relative group">
              {t('nav.partners')}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#124c96] transition-all group-hover:w-full"></span>
            </a>
            <a href="#gallery" className="text-gray-700 hover:text-[#124c96] transition-colors font-medium text-sm relative group">
              {t('nav.gallery')}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#124c96] transition-all group-hover:w-full"></span>
            </a>
          </nav>

          {/* Language Toggle */}
          <div className="flex items-center gap-2">
            <Button
              variant={locale === 'vi' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleLanguageChange('vi')}
              className={locale === 'vi' ? 'bg-[#124c96] hover:bg-[#0a3a7a] text-white' : 'hover:border-[#124c96] hover:text-[#124c96]'}
            >
              VI
            </Button>
            <Button
              variant={locale === 'en' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleLanguageChange('en')}
              className={locale === 'en' ? 'bg-[#124c96] hover:bg-[#0a3a7a] text-white' : 'hover:border-[#124c96] hover:text-[#124c96]'}
            >
              EN
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
