import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { useState } from "react";
import { Link } from "wouter";
import type { News } from "@shared/schema";

export default function News() {
  const { t, language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  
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

  const filteredNews = news?.filter(item => {
    const title = getLocalizedContent(item, 'title');
    const excerpt = getLocalizedContent(item, 'excerpt');
    return (typeof title === 'string' ? title.toLowerCase().includes(searchTerm.toLowerCase()) : false) ||
           (typeof excerpt === 'string' ? excerpt.toLowerCase().includes(searchTerm.toLowerCase()) : false);
  }) || [];

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-moroccan-green to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="news-hero-title">
            Latest {t('nav.news')}
          </h1>
          <p className="text-xl lg:text-2xl text-gray-200 mb-8 max-w-4xl mx-auto">
            Stay updated with the latest announcements, developments, and insights from MOAI
          </p>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center max-w-md mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search news..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="news-search-input"
              />
            </div>
            <Button 
              variant="outline" 
              className="ml-2"
              onClick={() => setSearchTerm("")}
              data-testid="clear-search-button"
            >
              Clear
            </Button>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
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
          ) : filteredNews.length === 0 ? (
            <div className="text-center py-12" data-testid="no-news-found">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No news found</h3>
              <p className="text-gray-600">Try adjusting your search terms</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNews.map((item) => (
                <Card key={item.id} className="overflow-hidden shadow-md hover:shadow-lg transition-shadow" data-testid={`news-card-${item.id}`}>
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
          )}
        </div>
      </section>
    </div>
  );
}
