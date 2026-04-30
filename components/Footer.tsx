'use client'

import { useTranslations } from 'next-intl'

export function Footer() {
  const t = useTranslations('footer')

  return (
    <footer className="bg-[#124c96] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">{t('about')}</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              {t('description')}
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">{t('links')}</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#program" className="hover:text-white transition-colors">Program</a></li>
              <li><a href="#news" className="hover:text-white transition-colors">News</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">{t('contact')}</h4>
            <p className="text-gray-300 text-sm">
              <strong>{t('address')}</strong>
            </p>
            <p className="text-gray-300 text-sm mt-2">
              Email: fintech@vku.udn.vn<br />
              Phone: (+84) 236 3666 888
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Social</h4>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/share/v/18p873Fnq5/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">
                Facebook
              </a>
              <a href="https://vku.udn.vn" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">
                Website
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-400 pt-8">
          <p className="text-center text-gray-300 text-sm">
            {t('copyright')}
          </p>
        </div>
      </div>
    </footer>
  )
}
