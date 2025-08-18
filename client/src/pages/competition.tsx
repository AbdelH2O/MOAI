import { CompetitionFeatures } from "@/components/sections/competition-features";
import { useLanguage } from "@/hooks/use-language";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, Users, Award } from "lucide-react";
import { Link } from "wouter";

export default function Competition() {
  const { t } = useLanguage();

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-moroccan-green to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="competition-hero-title">
            {t('nav.competition')} Details
          </h1>
          <p className="text-xl lg:text-2xl text-gray-200 mb-8 max-w-4xl mx-auto">
            Everything you need to know about participating in Morocco's AI Olympiad
          </p>
          <Link href="/register">
            <Button size="lg" className="bg-moroccan-red hover:bg-moroccan-red/90 text-white" data-testid="competition-register-button">
              Register Now
            </Button>
          </Link>
        </div>
      </section>

      <CompetitionFeatures />

      {/* Eligibility Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="eligibility-title">
              Eligibility Requirements
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card data-testid="eligibility-requirements">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CheckCircle className="mr-2 text-moroccan-green" />
                  Who Can Apply
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 mt-1 h-4 w-4 text-moroccan-green flex-shrink-0" />
                    <span>Moroccan citizens or residents studying in Morocco</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 mt-1 h-4 w-4 text-moroccan-green flex-shrink-0" />
                    <span>Pre-university students (high school level)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 mt-1 h-4 w-4 text-moroccan-green flex-shrink-0" />
                    <span>Age between 15-19 years old</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 mt-1 h-4 w-4 text-moroccan-green flex-shrink-0" />
                    <span>Basic programming knowledge (Python preferred)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 mt-1 h-4 w-4 text-moroccan-green flex-shrink-0" />
                    <span>Strong mathematical foundation</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="competition-structure">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="mr-2 text-moroccan-blue" />
                  Competition Structure
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Registration Phase</span>
                    <Badge variant="outline">March 1 - April 15</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Qualification Round</span>
                    <Badge variant="outline">May 1 - 15</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Semi-Finals</span>
                    <Badge variant="outline">May 25 - 30</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>National Finals</span>
                    <Badge className="bg-moroccan-gold text-white">June 15 - 16</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Team Training</span>
                    <Badge variant="outline">July 1 - 31</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>International IOAI</span>
                    <Badge className="bg-moroccan-green text-white">August 2026</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="awards-title">
              Awards & Recognition
            </h3>
            <p className="text-xl text-gray-600">Outstanding participants will receive prestigious awards and opportunities</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center" data-testid="award-gold">
              <CardContent className="pt-8">
                <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-white text-3xl" />
                </div>
                <h4 className="text-xl font-bold mb-2">Gold Medal</h4>
                <p className="text-gray-600 mb-4">Top 3 finalists</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• International IOAI team selection</li>
                  <li>• University scholarship opportunities</li>
                  <li>• Mentorship programs</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="award-silver">
              <CardContent className="pt-8">
                <div className="w-20 h-20 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-white text-3xl" />
                </div>
                <h4 className="text-xl font-bold mb-2">Silver Medal</h4>
                <p className="text-gray-600 mb-4">Top 10 finalists</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Advanced AI training programs</li>
                  <li>• Industry internship opportunities</li>
                  <li>• National recognition</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="award-bronze">
              <CardContent className="pt-8">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-white text-3xl" />
                </div>
                <h4 className="text-xl font-bold mb-2">Bronze Medal</h4>
                <p className="text-gray-600 mb-4">Top 25 finalists</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• AI certification programs</li>
                  <li>• Networking opportunities</li>
                  <li>• Portfolio recognition</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Preparation Resources */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="resources-title">
              Preparation Resources
            </h3>
            <p className="text-xl text-gray-600">Get ready for the competition with our comprehensive resources</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center" data-testid="resource-syllabus">
              <div className="w-12 h-12 bg-moroccan-red rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" />
              </div>
              <h4 className="font-bold mb-2">Competition Syllabus</h4>
              <p className="text-sm text-gray-600">Detailed breakdown of topics and skills</p>
            </Card>

            <Card className="p-6 text-center" data-testid="resource-practice">
              <div className="w-12 h-12 bg-moroccan-green rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock className="text-white" />
              </div>
              <h4 className="font-bold mb-2">Practice Problems</h4>
              <p className="text-sm text-gray-600">Sample questions from previous years</p>
            </Card>

            <Card className="p-6 text-center" data-testid="resource-tutorials">
              <div className="w-12 h-12 bg-moroccan-gold rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="text-white" />
              </div>
              <h4 className="font-bold mb-2">Video Tutorials</h4>
              <p className="text-sm text-gray-600">Expert-led preparation sessions</p>
            </Card>

            <Card className="p-6 text-center" data-testid="resource-forum">
              <div className="w-12 h-12 bg-dark-green rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" />
              </div>
              <h4 className="font-bold mb-2">Community Forum</h4>
              <p className="text-sm text-gray-600">Connect with other participants</p>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Button className="bg-moroccan-green hover:bg-moroccan-green/90 text-white" data-testid="access-resources-button">
              Access All Resources
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
