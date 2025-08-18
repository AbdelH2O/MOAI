import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/hooks/use-language";
import { University, Building, Globe, Handshake } from "lucide-react";
import type { Partner } from "@shared/schema";

export function SponsorsSection() {
  const { t } = useLanguage();
  
  const { data: partners, isLoading } = useQuery<Partner[]>({
    queryKey: ['/api/partners/featured'],
  });

  const getPartnerIcon = (type: string) => {
    switch (type) {
      case 'university':
        return <University className="text-2xl text-moroccan-green" />;
      case 'government':
        return <Building className="text-2xl text-moroccan-red" />;
      case 'international':
        return <Globe className="text-2xl text-moroccan-gold" />;
      default:
        return <Handshake className="text-2xl text-dark-green" />;
    }
  };

  if (isLoading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Skeleton className="h-10 w-64 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-24 w-full rounded-lg" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="sponsors-title">
            {t('nav.sponsors')} & Supporters
          </h3>
          <p className="text-xl text-gray-600">
            Proud to be supported by leading institutions and organizations
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
          {partners?.map((partner) => (
            <div 
              key={partner.id} 
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow flex items-center justify-center h-24"
              data-testid={`partner-${partner.id}`}
            >
              <div className="text-center">
                {getPartnerIcon(partner.type)}
                <p className="text-xs font-medium text-gray-600 mt-2">{partner.name}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            className="bg-moroccan-red text-white hover:bg-moroccan-red/90"
            data-testid="become-partner-button"
          >
            <Handshake className="mr-2 h-5 w-5" />
            Become a Partner
          </Button>
        </div>
      </div>
    </section>
  );
}
