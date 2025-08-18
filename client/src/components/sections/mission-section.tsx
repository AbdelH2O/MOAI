import { useLanguage } from "@/hooks/use-language";
import { Trophy, Medal } from "lucide-react";

export function MissionSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="about-title">
            {t('about.title')}
          </h3>
          <div className="w-24 h-1 bg-moroccan-gold mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-gradient-to-br from-moroccan-green to-teal-600 p-8 rounded-xl text-white">
              <h4 className="text-2xl font-bold mb-4" data-testid="mission-title">
                <Trophy className="inline mr-3 text-moroccan-gold" />
                {t('about.mission_title')}
              </h4>
              <p className="text-lg leading-relaxed mb-4" data-testid="mission-content">
                {t('about.mission_content')}
              </p>
              <p className="leading-relaxed" data-testid="mission-established">
                {t('about.established')}
              </p>
            </div>
          </div>
          
          <div className="space-y-6">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Students studying AI and technology" 
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="mission-image"
            />
            
            <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-moroccan-red">
              <h5 className="font-bold text-lg text-gray-900 mb-2" data-testid="accredited-title">
                <Medal className="inline mr-2 text-moroccan-gold" />
                {t('about.accredited_title')}
              </h5>
              <p className="text-gray-700" data-testid="accredited-content">
                {t('about.accredited_content')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
