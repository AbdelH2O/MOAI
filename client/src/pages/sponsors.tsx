import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/hooks/use-language";
import { University, Building, Globe, Handshake, Mail, ExternalLink } from "lucide-react";
import type { Partner } from "@shared/schema";

export default function Sponsors() {
  const { t } = useLanguage();
  
  const { data: partners, isLoading } = useQuery<Partner[]>({
    queryKey: ['/api/partners'],
  });

  const getPartnerIcon = (type: string) => {
    switch (type) {
      case 'university':
        return <University className="text-3xl text-moroccan-green" />;
      case 'government':
        return <Building className="text-3xl text-moroccan-red" />;
      case 'international':
        return <Globe className="text-3xl text-moroccan-gold" />;
      case 'sponsor':
        return <Handshake className="text-3xl text-dark-green" />;
      default:
        return <Handshake className="text-3xl text-gray-600" />;
    }
  };

  const getPartnersByType = (type: string) => {
    return partners?.filter(partner => partner.type === type) || [];
  };

  const partnerTypes = [
    { type: 'university', title: 'Academic Partners', description: 'Leading universities and educational institutions' },
    { type: 'government', title: 'Government Partners', description: 'Ministry and government organizations' },
    { type: 'international', title: 'International Partners', description: 'Global AI organizations and competitions' },
    { type: 'sponsor', title: 'Sponsors', description: 'Corporate and institutional sponsors' },
  ];

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-moroccan-green to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="sponsors-hero-title">
            {t('nav.sponsors')} & Partners
          </h1>
          <p className="text-xl lg:text-2xl text-gray-200 mb-8 max-w-4xl mx-auto">
            We are proud to collaborate with leading institutions and organizations to make MOAI possible
          </p>
        </div>
      </section>

      {/* Partners by Category */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="space-y-12">
              {[...Array(4)].map((_, i) => (
                <div key={i}>
                  <Skeleton className="h-8 w-48 mb-6" />
                  <div className="grid md:grid-cols-3 gap-6">
                    {[...Array(3)].map((_, j) => (
                      <Skeleton key={j} className="h-32 rounded-lg" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-16">
              {partnerTypes.map((category) => {
                const categoryPartners = getPartnersByType(category.type);
                
                if (categoryPartners.length === 0) return null;

                return (
                  <div key={category.type} data-testid={`partners-${category.type}`}>
                    <div className="text-center mb-8">
                      <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                        {category.title}
                      </h3>
                      <p className="text-gray-600">{category.description}</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {categoryPartners.map((partner) => (
                        <Card key={partner.id} className="hover:shadow-lg transition-shadow" data-testid={`partner-card-${partner.id}`}>
                          <CardContent className="p-6 text-center">
                            <div className="flex justify-center mb-4">
                              {getPartnerIcon(partner.type)}
                            </div>
                            <h4 className="font-bold text-lg text-gray-900 mb-2">{partner.name}</h4>
                            {partner.website && (
                              <a 
                                href={partner.website} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-moroccan-blue hover:text-moroccan-blue/80 transition-colors inline-flex items-center text-sm"
                                data-testid={`partner-website-${partner.id}`}
                              >
                                Visit Website <ExternalLink className="ml-1 h-3 w-3" />
                              </a>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="benefits-title">
              Partnership Benefits
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join us in shaping the future of AI education in Morocco
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card data-testid="benefit-visibility">
              <CardHeader>
                <CardTitle className="text-center">Brand Visibility</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">
                  Showcase your organization to Morocco's brightest AI talent and 
                  gain recognition in the growing AI education sector.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="benefit-talent">
              <CardHeader>
                <CardTitle className="text-center">Talent Pipeline</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">
                  Connect directly with exceptional students who represent the 
                  future workforce in artificial intelligence and technology.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="benefit-impact">
              <CardHeader>
                <CardTitle className="text-center">Social Impact</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">
                  Contribute to advancing AI education in Morocco and help build 
                  a stronger, more innovative technological ecosystem.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-moroccan-red to-moroccan-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6" data-testid="partnership-cta-title">
            Become a Partner
          </h3>
          <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Partner with MOAI to support the next generation of Moroccan AI innovators. 
            Together, we can build a brighter technological future for the Kingdom.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-white text-moroccan-red hover:bg-gray-100 px-8 py-4 text-lg font-bold"
              data-testid="partnership-contact-button"
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact Partnership Team
            </Button>
            <Button 
              size="lg"
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white hover:text-moroccan-red px-8 py-4 text-lg font-bold"
              data-testid="partnership-proposal-button"
            >
              Download Partnership Proposal
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
