import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import type { News } from "@shared/schema";

export function NewsSection() {
  const { t, language } = useLanguage();
  
  const { data: news, isLoading } = useQuery<News[]>({
    queryKey: ['/api/news'],
  });

  const getLocalizedContent = (item: News, field: 'title' | 'content' | 'excerpt') => {
    switch (language) {
      case 'ar':
        return item[`${field}Ar` as keyof News] || item[field];
      case 'fr':
        return item[`${field}Fr` as keyof News] || item[field];
      default:
        return item[field];
    }
  };

  if (isLoading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <Skeleton className="h-10 w-48 mb-4" />
              <Skeleton className="h-6 w-96" />
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="w-full h-48" />
                <CardContent className="p-6">
                  <Skeleton className="h-4 w-24 mb-3" />
                  <Skeleton className="h-6 w-full mb-3" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4 mb-4" />
                  <Skeleton className="h-4 w-20" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const latestNews = news?.slice(0, 3) || [];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="news-title">
              {t('nav.news')}
            </h3>
            <p className="text-xl text-gray-600">Stay updated with MOAI announcements and AI developments</p>
          </div>
          <Link href="/news">
            <Button 
              className="hidden md:block bg-moroccan-green text-white hover:bg-moroccan-green/90"
              data-testid="view-all-news"
            >
              View All News
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {latestNews.map((item) => (
            <Card key={item.id} className="overflow-hidden shadow-md hover:shadow-lg transition-shadow" data-testid={`news-item-${item.id}`}>
              {item.imageUrl && (
                <img 
                  src={item.imageUrl} 
                  alt={getLocalizedContent(item, 'title') as string}
                  className="w-full h-48 object-cover"
                />
              )}
              <CardContent className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <Calendar className="mr-2 h-4 w-4" />
                  <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3" data-testid={`news-title-${item.id}`}>
                  {String(getLocalizedContent(item, 'title'))}
                </h4>
                <p className="text-gray-600 mb-4" data-testid={`news-excerpt-${item.id}`}>
                  {String(getLocalizedContent(item, 'excerpt'))}
                </p>
                <Link href={`/news/${item.id}`}>
                  <button className="text-moroccan-red font-medium hover:text-moroccan-red/80 transition-colors" data-testid={`news-read-more-${item.id}`}>
                    Read More <ArrowRight className="inline ml-1 h-4 w-4" />
                  </button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
