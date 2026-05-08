'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-md z-50 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="font-bold text-xl hidden sm:inline text-gray-900 dark:text-white">SOIDONEO</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              <a href="#features" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition">Features</a>
              <a href="#about" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition">Cómo Funciona</a>
              <a href="#pricing" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition">Planes</a>
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex gap-3">
              <Link href="/auth/login" className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 transition">
                Login
              </Link>
              <Link href="/auth/register" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                Registrate
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-3">
              <a href="#features" className="block text-gray-600 dark:text-gray-300 py-2">Features</a>
              <a href="#about" className="block text-gray-600 dark:text-gray-300 py-2">Cómo Funciona</a>
              <Link href="/auth/login" className="block px-4 py-2 text-center text-gray-600 dark:text-gray-300 border border-gray-300 rounded-lg">
                Login
              </Link>
              <Link href="/auth/register" className="block px-4 py-2 text-center bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Registrate
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Domina el Mercado de Capitales
              </h1>
              <p className="mt-4 text-lg sm:text-xl text-gray-600 dark:text-gray-300">
                Prepárate para tus exámenes de certificación financiera con simulacros inteligentes y flashcards personalizadas.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">500+</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Preguntas</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">8</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Módulos</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">100%</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Gratis</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/auth/register" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center font-medium">
                Empezar Ahora
              </Link>
              <Link href="#features" className="px-6 py-3 border-2 border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-800 transition text-center font-medium">
                Más Información
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="bg-gradient-to-br from-blue-100 dark:from-gray-800 to-blue-50 dark:to-gray-900 rounded-2xl p-8 h-96 flex items-center justify-center">
            <div className="text-center">
              <p className="text-6xl mb-4">📊</p>
              <p className="text-gray-600 dark:text-gray-400">Análisis en Tiempo Real</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Todo lo que Necesitas para Prepararte
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🎓', title: 'Simulacros', desc: 'Exámenes completos con tiempo límite y calificación automática' },
              { icon: '🎯', title: 'Flashcards', desc: 'Repasa conceptos clave con sistema spaced repetition' },
              { icon: '📈', title: 'Estadísticas', desc: 'Sigue tu progreso con análisis detallado por tema' },
              { icon: '🔥', title: 'Racha Diaria', desc: 'Mantén tu motivación con desafíos diarios' },
              { icon: '🏆', title: 'Ranking', desc: 'Compite con otros estudiantes y sube de nivel' },
              { icon: '📱', title: 'Mobile First', desc: 'Estudia desde cualquier dispositivo, en cualquier momento' },
            ].map((feature, i) => (
              <div key={i} className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl hover:shadow-lg transition">
                <p className="text-4xl mb-3">{feature.icon}</p>
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
          ¿Listo para comenzar?
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          Únete a cientos de estudiantes que ya están preparándose para sus exámenes de certificación.
        </p>
        <Link href="/auth/register" className="inline-block px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-lg">
          Registrate Gratis
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p>© 2026 SOIDONEO. Todos los derechos reservados.</p>
          <div className="mt-4 flex justify-center gap-6">
            <a href="#" className="hover:text-white transition">Privacidad</a>
            <a href="#" className="hover:text-white transition">Términos</a>
            <a href="#" className="hover:text-white transition">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
