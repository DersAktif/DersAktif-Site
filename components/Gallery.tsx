'use client'

import { motion } from 'framer-motion'

const galleryItems = [
  {
    title: 'Yönetici Paneli',
    description: 'Kapsamlı okul yönetim arayüzü',
    image: 'https://via.placeholder.com/600x400/3B82F6/FFFFFF?text=Yönetici+Paneli',
    alt: 'Yönetici Paneli Ekran Görüntüsü'
  },
  {
    title: 'Öğrenci Görünümü',
    description: 'Öğrenciler için özel arayüz',
    image: 'https://via.placeholder.com/600x400/10B981/FFFFFF?text=Öğrenci+Görünümü',
    alt: 'Öğrenci Görünümü Ekran Görüntüsü'
  },
  {
    title: 'Veli Portalı',
    description: 'Veliler için bilgilendirme sistemi',
    image: 'https://via.placeholder.com/600x400/F59E0B/FFFFFF?text=Veli+Portalı',
    alt: 'Veli Portalı Ekran Görüntüsü'
  },
  {
    title: 'Raporlama Modülü',
    description: 'Detaylı analiz ve raporlar',
    image: 'https://via.placeholder.com/600x400/EF4444/FFFFFF?text=Raporlama+Modülü',
    alt: 'Raporlama Modülü Ekran Görüntüsü'
  }
]

export default function Gallery() {
  return (
    <section id="gallery" className="bg-black min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ürün Galerisi
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            DersAktif sisteminin farklı modüllerini keşfedin
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="aspect-w-16 aspect-h-9">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-300">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional showcase section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gray-800 rounded-lg shadow-sm p-8">
            <h3 className="text-2xl font-semibold text-white mb-4">
              Daha Fazla Özellik
            </h3>
            <p className="text-gray-300 mb-6">
              Mobil uygulama, API entegrasyonları ve daha fazlası
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium">
                Mobil Uygulama
              </span>
              <span className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium">
                API Entegrasyonu
              </span>
              <span className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium">
                Bulut Depolama
              </span>
              <span className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium">
                Güvenli Veri
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
