import { Brain, Code, Lightbulb, Calendar, FileText, Trophy, Globe } from "lucide-react";

export function CompetitionFeatures() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="competition-title">
            Competition Overview
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join Morocco's premier AI competition and showcase your skills on the international stage
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-moroccan-red" data-testid="feature-ai-fundamentals">
            <div className="w-16 h-16 bg-moroccan-red rounded-full flex items-center justify-center mb-6">
              <Brain className="text-white text-2xl" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-4">AI Fundamentals</h4>
            <p className="text-gray-600 leading-relaxed">
              Test your knowledge in machine learning, neural networks, computer vision, 
              and natural language processing through challenging theoretical and practical problems.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-moroccan-green" data-testid="feature-programming">
            <div className="w-16 h-16 bg-moroccan-green rounded-full flex items-center justify-center mb-6">
              <Code className="text-white text-2xl" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-4">Programming Skills</h4>
            <p className="text-gray-600 leading-relaxed">
              Demonstrate your coding abilities in Python, R, or other AI-relevant programming languages 
              through algorithm implementation and optimization challenges.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-moroccan-gold" data-testid="feature-innovation">
            <div className="w-16 h-16 bg-moroccan-gold rounded-full flex items-center justify-center mb-6">
              <Lightbulb className="text-white text-2xl" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-4">Innovation Project</h4>
            <p className="text-gray-600 leading-relaxed">
              Develop an original AI solution to real-world problems, showcasing creativity, 
              technical skills, and understanding of ethical AI principles.
            </p>
          </div>
        </div>

        {/* Competition Timeline */}
        <div className="bg-white p-8 rounded-xl shadow-md" data-testid="competition-timeline">
          <h4 className="text-2xl font-bold text-gray-900 mb-8 text-center">Competition Timeline 2025</h4>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center" data-testid="timeline-registration">
              <div className="w-12 h-12 bg-moroccan-red rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-white" />
              </div>
              <h5 className="font-bold text-gray-900 mb-2">Registration</h5>
              <p className="text-sm text-gray-600">March 1 - April 15</p>
            </div>
            <div className="text-center" data-testid="timeline-qualification">
              <div className="w-12 h-12 bg-moroccan-green rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="text-white" />
              </div>
              <h5 className="font-bold text-gray-900 mb-2">Qualification Round</h5>
              <p className="text-sm text-gray-600">May 1 - 15</p>
            </div>
            <div className="text-center" data-testid="timeline-finals">
              <div className="w-12 h-12 bg-moroccan-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="text-white" />
              </div>
              <h5 className="font-bold text-gray-900 mb-2">National Finals</h5>
              <p className="text-sm text-gray-600">June 15 - 16</p>
            </div>
            <div className="text-center" data-testid="timeline-international">
              <div className="w-12 h-12 bg-dark-green rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="text-white" />
              </div>
              <h5 className="font-bold text-gray-900 mb-2">International IOAI</h5>
              <p className="text-sm text-gray-600">August 2025</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
