'use client'

import { useTranslations } from 'next-intl'
import { Carousel } from 'react-responsive-carousel'
import 'react-responsive-carousel/lib/styles/carousel.min.css'

const heroImages = [
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ohSBaSVww5j9YNV6n7xbpDWX417VnJ.png',
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-odxDk6cGQCkNTIxUueFYQ70gyNOTqQ.png',
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ALMey3r1M3Wj3JqGG1m9DRb2hIKOOx.png',
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-kQj9ho4dzydOf6GPWuRip8zKFYWmRv.png',
]

export function Hero() {
  const t = useTranslations('hero')

  return (
    <section className="pt-16">
      <div className="relative h-[500px] md:h-[600px] overflow-hidden">
        <Carousel
          autoPlay
          infiniteLoop
          showThumbs={false}
          showStatus={false}
          showIndicators={true}
          interval={5000}
          transitionTime={800}
          className="h-full"
        >
          {heroImages.map((image, index) => (
            <div key={index} className="h-[500px] md:h-[600px]">
              <img
                src={image}
                alt={`Hero ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </Carousel>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
          <div className="text-center text-white max-w-3xl px-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">
              {t('title')}
            </h1>
            <p className="text-lg md:text-xl mb-4 text-gray-100">
              {t('subtitle')}
            </p>
            <p className="text-base md:text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
              {t('description')}
            </p>
            <button
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#124c96] hover:bg-[#0a3a7a] text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              {t('cta')}
            </button>
          </div>
        </div>
      </div>

      {/* Carousel styles override */}
      <style jsx global>{`
        .carousel .slide img {
          max-height: none;
        }
        .carousel .thumbs-wrapper {
          display: none;
        }
        .carousel .control-dots {
          bottom: 20px;
        }
        .carousel .control-dots .dot {
          background-color: rgba(255, 255, 255, 0.5);
          box-shadow: none;
        }
        .carousel .control-dots .dot.selected {
          background-color: rgba(255, 255, 255, 0.9);
        }
      `}</style>
    </section>
  )
}
