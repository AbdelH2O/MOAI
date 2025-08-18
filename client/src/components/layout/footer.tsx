import { Link } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { Star, Mail, Phone, MapPin } from "lucide-react";
import { SiFacebook, SiX, SiInstagram, SiLinkedin } from "react-icons/si";

export function Footer() {
  const { t, language, setLanguage } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-8 bg-gradient-to-r from-moroccan-red to-moroccan-green rounded-sm flex items-center justify-center">
                <Star className="text-white text-sm" />
              </div>
              <div>
                <h4 className="text-xl font-bold">MOAI</h4>
                <p className="text-sm text-gray-400">Morocco AI Olympiad</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-bold text-lg mb-4">{t('footer.quick_links')}</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors" data-testid="footer-about">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link href="/competition" className="hover:text-white transition-colors" data-testid="footer-competition">
                  {t('nav.competition')}
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-white transition-colors" data-testid="footer-news">
                  {t('nav.news')}
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-white transition-colors" data-testid="footer-resources">
                  {t('nav.resources')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors" data-testid="footer-contact">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h5 className="font-bold text-lg mb-4">{t('footer.contact')}</h5>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center" data-testid="contact-email">
                <Mail className="mr-3 text-moroccan-gold w-4 h-4" />
                <span>info@moai.ma</span>
              </div>
              <div className="flex items-center" data-testid="contact-phone">
                <Phone className="mr-3 text-moroccan-gold w-4 h-4" />
                <span>+212 5 22 XX XX XX</span>
              </div>
              <div className="flex items-center" data-testid="contact-address">
                <MapPin className="mr-3 text-moroccan-gold w-4 h-4" />
                <span>Rabat, Morocco</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h5 className="font-bold text-lg mb-4">{t('footer.follow_us')}</h5>
            <div className="flex space-x-4 mb-6">
              <a 
                href="#" 
                className="w-10 h-10 bg-moroccan-red hover:bg-moroccan-red/80 rounded-full flex items-center justify-center transition-colors"
                data-testid="social-facebook"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-moroccan-green hover:bg-moroccan-green/80 rounded-full flex items-center justify-center transition-colors"
                data-testid="social-twitter"
              >
                <SiX className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-moroccan-gold hover:bg-moroccan-gold/80 rounded-full flex items-center justify-center transition-colors"
                data-testid="social-instagram"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-dark-green hover:bg-dark-green/80 rounded-full flex items-center justify-center transition-colors"
                data-testid="social-linkedin"
              >
                <SiLinkedin className="w-5 h-5" />
              </a>
            </div>
            
            {/* Language Links */}
            <div>
              <h6 className="font-medium text-sm mb-2">{t('footer.languages')}</h6>
              <div className="flex space-x-4 text-sm">
                <button 
                  onClick={() => setLanguage('ar')}
                  className={`${language === 'ar' ? 'text-moroccan-gold' : 'text-gray-400'} hover:text-white transition-colors`}
                  data-testid="footer-lang-ar"
                >
                  العربية
                </button>
                <button 
                  onClick={() => setLanguage('fr')}
                  className={`${language === 'fr' ? 'text-moroccan-gold' : 'text-gray-400'} hover:text-white transition-colors`}
                  data-testid="footer-lang-fr"
                >
                  Français
                </button>
                <button 
                  onClick={() => setLanguage('en')}
                  className={`${language === 'en' ? 'text-moroccan-gold' : 'text-gray-400'} hover:text-white transition-colors`}
                  data-testid="footer-lang-en"
                >
                  English
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2026 MOAI - Morocco Olympiad in Artificial Intelligence. All rights reserved.
          </p>
          <div className="flex space-x-4 text-sm text-gray-400 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
