import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { Rocket, Download } from "lucide-react";
import { Link } from "wouter";

export function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-gradient-to-r from-moroccan-red to-moroccan-green">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="cta-title">
          Ready to Shape Morocco's AI Future?
        </h3>
        <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto" data-testid="cta-description">
          Join hundreds of talented students from across Morocco in the first national AI Olympiad. 
          Represent your country on the international stage and help build the future of artificial intelligence.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link href="/register">
            <Button 
              size="lg"
              className="bg-white text-moroccan-red hover:bg-gray-100 px-8 py-4 text-lg font-bold shadow-lg"
              data-testid="cta-register-button"
            >
              <Rocket className="mr-2 h-5 w-5" />
              {t('nav.register')}
            </Button>
          </Link>
          <Button 
            size="lg"
            variant="outline" 
            className="border-2 border-white text-white hover:bg-white hover:text-moroccan-red px-8 py-4 text-lg font-bold"
            data-testid="cta-download-button"
          >
            <Download className="mr-2 h-5 w-5" />
            Download Competition Guide
          </Button>
        </div>
        
        <p className="text-gray-200 mt-6" data-testid="cta-deadline">
          Registration deadline: <strong>April 15, 2026</strong>
        </p>
      </div>
    </section>
  );
}
