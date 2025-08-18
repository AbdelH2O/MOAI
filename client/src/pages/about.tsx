import { MissionSection } from "@/components/sections/mission-section";
import { useLanguage } from "@/hooks/use-language";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Target, Users, Globe } from "lucide-react";

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="pt-8">
      <MissionSection />
      
      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="values-title">
              Our Values
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              MOAI is built on the foundation of excellence, innovation, and inclusivity
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6" data-testid="value-excellence">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-moroccan-red rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="text-white text-2xl" />
                </div>
                <h4 className="font-bold text-lg mb-2">Excellence</h4>
                <p className="text-gray-600 text-sm">
                  Striving for the highest standards in AI education and competition
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6" data-testid="value-innovation">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-moroccan-green rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="text-white text-2xl" />
                </div>
                <h4 className="font-bold text-lg mb-2">Innovation</h4>
                <p className="text-gray-600 text-sm">
                  Encouraging creative solutions and cutting-edge AI research
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6" data-testid="value-inclusivity">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-moroccan-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-white text-2xl" />
                </div>
                <h4 className="font-bold text-lg mb-2">Inclusivity</h4>
                <p className="text-gray-600 text-sm">
                  Ensuring equal opportunities for all talented students across Morocco
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6" data-testid="value-global">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-dark-green rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="text-white text-2xl" />
                </div>
                <h4 className="font-bold text-lg mb-2">Global Impact</h4>
                <p className="text-gray-600 text-sm">
                  Connecting Morocco to the international AI community
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="team-title">
              Our Team
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leading AI educators and researchers from Morocco's top institutions
            </p>
          </div>

          <div className="bg-gray-50 p-8 rounded-xl text-center">
            <p className="text-lg text-gray-700 mb-4">
              MOAI is organized by a dedicated team of AI researchers, educators, and competition organizers 
              from Morocco's leading universities and research institutions.
            </p>
            <p className="text-gray-600">
              Our organizing committee includes representatives from Mohammed V University, Al Akhawayn University, 
              ENSIAS, INPT, and other prestigious institutions, working together to create Morocco's 
              premier AI competition.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
