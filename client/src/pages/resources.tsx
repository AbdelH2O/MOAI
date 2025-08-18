import { useLanguage } from "@/hooks/use-language";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, BookOpen, Code, Video, FileText, Download, Brain, Calculator, Database } from "lucide-react";

export default function Resources() {
  const { t } = useLanguage();

  const categories = [
    {
      id: 'learning',
      title: 'Learning Materials',
      icon: BookOpen,
      color: 'bg-moroccan-red',
      resources: [
        {
          title: 'Introduction to Artificial Intelligence',
          description: 'Comprehensive guide covering AI fundamentals for beginners',
          type: 'PDF Guide',
          difficulty: 'Beginner',
          url: '#'
        },
        {
          title: 'Machine Learning Basics',
          description: 'Essential concepts in supervised and unsupervised learning',
          type: 'Interactive Tutorial',
          difficulty: 'Beginner',
          url: '#'
        },
        {
          title: 'Deep Learning Fundamentals',
          description: 'Neural networks, backpropagation, and modern architectures',
          type: 'Video Series',
          difficulty: 'Intermediate',
          url: '#'
        },
        {
          title: 'Computer Vision Applications',
          description: 'Image processing, object detection, and CNN implementations',
          type: 'Hands-on Lab',
          difficulty: 'Advanced',
          url: '#'
        }
      ]
    },
    {
      id: 'programming',
      title: 'Programming Resources',
      icon: Code,
      color: 'bg-moroccan-green',
      resources: [
        {
          title: 'Python for AI Programming',
          description: 'Complete Python course focused on AI applications',
          type: 'Course',
          difficulty: 'Beginner',
          url: '#'
        },
        {
          title: 'NumPy and Pandas Mastery',
          description: 'Data manipulation and numerical computing libraries',
          type: 'Tutorial Series',
          difficulty: 'Intermediate',
          url: '#'
        },
        {
          title: 'TensorFlow and PyTorch Guide',
          description: 'Comprehensive comparison and tutorials for both frameworks',
          type: 'Documentation',
          difficulty: 'Advanced',
          url: '#'
        },
        {
          title: 'AI Algorithm Implementation',
          description: 'Step-by-step coding of classic AI algorithms',
          type: 'Code Repository',
          difficulty: 'Intermediate',
          url: '#'
        }
      ]
    },
    {
      id: 'practice',
      title: 'Practice Problems',
      icon: Brain,
      color: 'bg-moroccan-gold',
      resources: [
        {
          title: 'MOAI Practice Sets',
          description: 'Official practice problems from previous years',
          type: 'Problem Set',
          difficulty: 'Mixed',
          url: '#'
        },
        {
          title: 'Algorithm Challenges',
          description: 'Programming challenges focused on AI algorithms',
          type: 'Online Platform',
          difficulty: 'Intermediate',
          url: '#'
        },
        {
          title: 'Mock Competitions',
          description: 'Timed practice sessions simulating actual competition',
          type: 'Practice Test',
          difficulty: 'Advanced',
          url: '#'
        },
        {
          title: 'Weekly Problem Sets',
          description: 'Fresh problems released every week during training season',
          type: 'Problem Set',
          difficulty: 'Mixed',
          url: '#'
        }
      ]
    },
    {
      id: 'tools',
      title: 'Tools & Software',
      icon: Database,
      color: 'bg-teal-600',
      resources: [
        {
          title: 'Jupyter Notebook Setup',
          description: 'Complete guide to setting up your development environment',
          type: 'Installation Guide',
          difficulty: 'Beginner',
          url: '#'
        },
        {
          title: 'Google Colab for AI',
          description: 'Using cloud-based notebooks for AI development',
          type: 'Tutorial',
          difficulty: 'Beginner',
          url: '#'
        },
        {
          title: 'Dataset Collections',
          description: 'Curated datasets for practice and experimentation',
          type: 'Data Repository',
          difficulty: 'Mixed',
          url: '#'
        },
        {
          title: 'Visualization Tools',
          description: 'Matplotlib, Seaborn, and Plotly for data visualization',
          type: 'Tool Guide',
          difficulty: 'Intermediate',
          url: '#'
        }
      ]
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-moroccan-green to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="resources-hero-title">
            Learning Resources
          </h1>
          <p className="text-xl lg:text-2xl text-gray-200 mb-8 max-w-4xl mx-auto">
            Comprehensive materials to prepare for Morocco's AI Olympiad
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="bg-white/20 text-white text-lg px-4 py-2">
              200+ Resources
            </Badge>
            <Badge variant="secondary" className="bg-white/20 text-white text-lg px-4 py-2">
              All Skill Levels
            </Badge>
            <Badge variant="secondary" className="bg-white/20 text-white text-lg px-4 py-2">
              Free Access
            </Badge>
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Quick Start</h2>
            <p className="text-lg text-gray-600">Jump directly to what you need</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer" data-testid="quick-start-beginner">
              <CardContent className="pt-6">
                <BookOpen className="w-12 h-12 text-moroccan-green mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Complete Beginner</h3>
                <p className="text-gray-600 text-sm mb-4">Start with AI fundamentals</p>
                <Button variant="outline" size="sm">Start Learning</Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer" data-testid="quick-start-programmer">
              <CardContent className="pt-6">
                <Code className="w-12 h-12 text-moroccan-red mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Know Programming</h3>
                <p className="text-gray-600 text-sm mb-4">Jump to AI algorithms</p>
                <Button variant="outline" size="sm">View Tutorials</Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer" data-testid="quick-start-practice">
              <CardContent className="pt-6">
                <Brain className="w-12 h-12 text-moroccan-gold mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Ready to Practice</h3>
                <p className="text-gray-600 text-sm mb-4">Solve competition problems</p>
                <Button variant="outline" size="sm">Practice Now</Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer" data-testid="quick-start-advanced">
              <CardContent className="pt-6">
                <Calculator className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Advanced Learner</h3>
                <p className="text-gray-600 text-sm mb-4">Deep learning topics</p>
                <Button variant="outline" size="sm">Advanced Topics</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Resource Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Resource Categories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to excel in artificial intelligence, organized by topic
            </p>
          </div>

          <div className="space-y-12">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <div key={category.id} className="space-y-6" data-testid={`category-${category.id}`}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{category.title}</h3>
                  </div>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                    {category.resources.map((resource, index) => (
                      <Card key={index} className="hover:shadow-lg transition-shadow" data-testid={`resource-${category.id}-${index}`}>
                        <CardHeader className="pb-3">
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-lg text-gray-900">{resource.title}</CardTitle>
                            <Badge className={getDifficultyColor(resource.difficulty)} variant="secondary">
                              {resource.difficulty}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-600 mb-4">{resource.description}</p>
                          <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-2">
                              <FileText className="w-4 h-4 text-gray-400" />
                              <span className="text-sm text-gray-500">{resource.type}</span>
                            </div>
                            <Button variant="outline" size="sm" className="flex items-center space-x-1">
                              <span>Access</span>
                              <ExternalLink className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Study Plan Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Recommended Study Plan</h2>
            <p className="text-lg text-gray-600">A structured 12-week preparation schedule</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card data-testid="study-plan-foundation">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <span className="w-8 h-8 bg-moroccan-red text-white rounded-full flex items-center justify-center text-sm mr-3">1-4</span>
                  Foundation (Weeks 1-4)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Python programming basics</li>
                  <li>• Mathematics for AI (Linear algebra, calculus)</li>
                  <li>• Introduction to AI concepts</li>
                  <li>• Basic algorithms and data structures</li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="study-plan-intermediate">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <span className="w-8 h-8 bg-moroccan-green text-white rounded-full flex items-center justify-center text-sm mr-3">5-8</span>
                  Intermediate (Weeks 5-8)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Machine learning algorithms</li>
                  <li>• Neural networks and deep learning</li>
                  <li>• Computer vision basics</li>
                  <li>• Natural language processing</li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="study-plan-advanced">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <span className="w-8 h-8 bg-moroccan-gold text-white rounded-full flex items-center justify-center text-sm mr-3">9-12</span>
                  Practice (Weeks 9-12)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Competition problem solving</li>
                  <li>• Mock competitions</li>
                  <li>• Advanced topics review</li>
                  <li>• Final preparation and strategy</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-8">
            <Card data-testid="faq-prerequisites">
              <CardContent className="pt-6">
                <h3 className="font-bold text-lg mb-3">What are the prerequisites for using these resources?</h3>
                <p className="text-gray-600">Basic programming knowledge (preferably Python) and high school mathematics. All resources are designed to be accessible to motivated pre-university students.</p>
              </CardContent>
            </Card>

            <Card data-testid="faq-time">
              <CardContent className="pt-6">
                <h3 className="font-bold text-lg mb-3">How much time should I dedicate to preparation?</h3>
                <p className="text-gray-600">We recommend 10-15 hours per week for comprehensive preparation. The study plan is designed for a 12-week intensive preparation period.</p>
              </CardContent>
            </Card>

            <Card data-testid="faq-help">
              <CardContent className="pt-6">
                <h3 className="font-bold text-lg mb-3">How can I get help if I'm stuck?</h3>
                <p className="text-gray-600">Join our community forums, attend virtual office hours, or contact our mentorship program. We also have study groups organized by region across Morocco.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}