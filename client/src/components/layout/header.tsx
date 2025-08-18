import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { LanguageSelector } from "@/components/ui/language-selector";
import { useLanguage } from "@/hooks/use-language";
import { Star, Menu } from "lucide-react";
import { useState } from "react";

export function Header() {
  const { t } = useLanguage();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location === path;

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <Link href="/" className="flex items-center space-x-4" data-testid="logo-link">
            <div className="w-12 h-8 bg-gradient-to-r from-moroccan-red to-moroccan-green rounded-sm flex items-center justify-center">
              <Star className="text-white text-sm" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-gray-900">MOAI</h1>
              <p className="text-xs text-gray-600">Morocco AI Olympiad</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className={`text-gray-700 hover:text-moroccan-red transition-colors ${isActive('/') ? 'text-moroccan-red font-medium' : ''}`}
              data-testid="nav-home"
            >
              {t('nav.home')}
            </Link>
            <Link 
              href="/about" 
              className={`text-gray-700 hover:text-moroccan-red transition-colors ${isActive('/about') ? 'text-moroccan-red font-medium' : ''}`}
              data-testid="nav-about"
            >
              {t('nav.about')}
            </Link>
            <Link 
              href="/competition" 
              className={`text-gray-700 hover:text-moroccan-red transition-colors ${isActive('/competition') ? 'text-moroccan-red font-medium' : ''}`}
              data-testid="nav-competition"
            >
              {t('nav.competition')}
            </Link>
            <Link 
              href="/news" 
              className={`text-gray-700 hover:text-moroccan-red transition-colors ${isActive('/news') ? 'text-moroccan-red font-medium' : ''}`}
              data-testid="nav-news"
            >
              {t('nav.news')}
            </Link>

            <Link 
              href="/resources" 
              className={`text-gray-700 hover:text-moroccan-red transition-colors ${isActive('/resources') ? 'text-moroccan-red font-medium' : ''}`}
              data-testid="nav-resources"
            >
              {t('nav.resources')}
            </Link>

            <Link 
              href="/contact" 
              className={`text-gray-700 hover:text-moroccan-red transition-colors ${isActive('/contact') ? 'text-moroccan-red font-medium' : ''}`}
              data-testid="nav-contact"
            >
              {t('nav.contact')}
            </Link>
          </div>

          {/* Language Selector and Register Button */}
          <div className="flex items-center space-x-4">
            <LanguageSelector />
            <Link href="/register">
              <Button className="bg-moroccan-red text-white hover:bg-moroccan-red/90" data-testid="register-button">
                {t('nav.register')}
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-button"
          >
            <Menu className="text-gray-600" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-2">
              <Link href="/" className="text-gray-700 hover:text-moroccan-red py-2">{t('nav.home')}</Link>
              <Link href="/about" className="text-gray-700 hover:text-moroccan-red py-2">{t('nav.about')}</Link>
              <Link href="/competition" className="text-gray-700 hover:text-moroccan-red py-2">{t('nav.competition')}</Link>
              <Link href="/news" className="text-gray-700 hover:text-moroccan-red py-2">{t('nav.news')}</Link>
              <Link href="/resources" className="text-gray-700 hover:text-moroccan-red py-2">{t('nav.resources')}</Link>
              <Link href="/contact" className="text-gray-700 hover:text-moroccan-red py-2">{t('nav.contact')}</Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
