'use client'

import { motion } from 'framer-motion'

const pricingTiers = [
  {
    name: 'Küçük Okullar',
    price: '₺299',
    period: '/ay',
    description: '50 öğrenciye kadar',
    features: [
      'Temel devamsızlık takibi',
      'Not yönetimi',
      'Veli bildirimleri',
      'Temel raporlama',
      'E-posta desteği'
    ],
    popular: false
  },
  {
    name: 'Orta Ölçekli',
    price: '₺599',
    period: '/ay',
    description: '200 öğrenciye kadar',
    features: [
      'Gelişmiş devamsızlık takibi',
      'Kapsamlı not yönetimi',
      'Sınav & ödev yönetimi',
      'SMS bildirimleri',
      'Gelişmiş raporlama',
      'Telefon desteği',
      'API entegrasyonu'
    ],
    popular: true
  },
  {
    name: 'Büyük Kurumlar',
    price: '₺999',
    period: '/ay',
    description: 'Sınırsız öğrenci',
    features: [
      'Tüm özellikler',
      'Özel raporlama',
      'Çoklu kampüs desteği',
      'Özel entegrasyonlar',
      'Dedicated destek',
      'Özel eğitim',
      'Özelleştirilebilir modüller'
    ],
    popular: false
  }
]

export default function Pricing() {
  const scrollToDemo = () => {
    const element = document.getElementById('demo-form')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="pricing" className="bg-white min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            Fiyatlandırma
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Okulunuzun büyüklüğüne uygun plan seçin
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative bg-gray-50 rounded-lg shadow-lg p-8 ${
                tier.popular ? 'ring-2 ring-primary-600 transform scale-105' : ''
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-black text-white px-4 py-1 rounded-full text-sm font-medium">
                    En Popüler
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-black mb-2">{tier.name}</h3>
                <p className="text-gray-700 mb-4">{tier.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-black">{tier.price}</span>
                  <span className="text-gray-700 ml-1">{tier.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-800">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToDemo}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                  tier.popular
                    ? 'bg-black text-white hover:bg-gray-800'
                    : 'bg-white text-black border-2 border-black hover:bg-gray-100'
                }`}
              >
                Demo Talep Et
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
