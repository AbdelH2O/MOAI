import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { UserPlus, Info } from "lucide-react";
import { Link } from "wouter";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-gradient-to-br from-moroccan-green via-teal-700 to-moroccan-red py-20 lg:py-24">
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
        }}
      ></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6" data-testid="hero-title">
            {t('hero.title')}
            <span className="block text-2xl lg:text-3xl font-normal text-gray-200 mt-2">
              المغرب الأولمبياد في الذكاء الاصطناعي
            </span>
          </h2>
          <p className="text-xl lg:text-2xl text-gray-200 mb-8 max-w-4xl mx-auto leading-relaxed" data-testid="hero-subtitle">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button 
                size="lg" 
                className="bg-moroccan-red hover:bg-moroccan-red/90 text-white px-8 py-4 text-lg shadow-lg"
                data-testid="hero-register-button"
              >
                <UserPlus className="mr-2 h-5 w-5" />
                {t('hero.register_btn')}
              </Button>
            </Link>
            <Link href="/about">
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white border-2 border-white px-8 py-4 text-lg backdrop-blur-sm"
                data-testid="hero-learn-more-button"
              >
                <Info className="mr-2 h-5 w-5" />
                {t('hero.learn_more')}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
