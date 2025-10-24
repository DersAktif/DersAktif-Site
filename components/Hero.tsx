'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  const scrollToDemo = () => {
    const element = document.getElementById('demo-form')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="bg-black min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Veriler çalışsın, siz yönetin.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
          >
            Okulunuzdaki her şeyi verilerle takip edin.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            onClick={scrollToDemo}
            className="bg-white text-black px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-200 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
          >
            Demo Talep Et
          </motion.button>
        </div>

        {/* Subtle geometric accents */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 flex justify-center space-x-8"
        >
          <div className="w-16 h-16 bg-white rounded-full opacity-60"></div>
          <div className="w-12 h-12 bg-gray-300 rounded-lg opacity-40 transform rotate-45"></div>
          <div className="w-20 h-20 bg-gray-200 rounded-full opacity-30"></div>
        </motion.div>
      </div>
    </section>
  )
}
