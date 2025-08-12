
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Dumbbell, Heart, Zap, BarChart3, Calendar, Users } from 'lucide-react';
import { Button } from '../components/common/Button';

const Home = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-white/90 dark:bg-gray-950/90 backdrop-blur-md z-50 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">FitCoach</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-sm font-medium text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400">
                Home
              </Link>
              <Link to="#features" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
                Features
              </Link>
              <Link to="#pricing" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
                Pricing
              </Link>
              <Link to="#testimonials" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
                Testimonials
              </Link>
              <Link to="#contact" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
                Contact
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Link to="/login" className="hidden md:inline-flex text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
                Login
              </Link>
              <Button variant="gradient" size="sm" className="rounded-full">
                Book a Demo
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-12 md:mb-0 md:pr-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
                Your Health, <span className="text-gray-900 dark:text-white">Simplified</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-xl">
                Track your workouts, meals, and progress with our intuitive dashboard. 
                Stay motivated and reach your fitness goals faster.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Button variant="gradient" size="lg" className="rounded-full">
                  Book a Demo
                </Button>
                <Button variant="outline" size="lg" className="rounded-full">
                  Contact Sales
                </Button>
              </div>

              {/* Floating fitness icons */}
              <div className="hidden md:block relative h-0">
                <div className="absolute -top-32 -left-12 opacity-70 animate-float">
                  <span className="block text-4xl">🏃‍♂️</span>
                </div>
                <div className="absolute -top-48 left-64 opacity-70 animate-float delay-500">
                  <span className="block text-4xl">💪</span>
                </div>
                <div className="absolute -top-16 left-96 opacity-70 animate-float delay-1000">
                  <span className="block text-4xl">🧘‍♀️</span>
                </div>
              </div>
            </div>
            <div className="md:w-1/2">
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/20 dark:to-blue-800/10 rounded-2xl p-3 shadow-xl">
                  <img 
                    src="/lovable-uploads/c557a10b-71ae-4233-9104-a06b0aedb416.png" 
                    alt="FitCoach Dashboard" 
                    className="rounded-xl shadow-sm" 
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 rounded-full p-3 shadow-lg">
                  <div className="bg-blue-500 text-white p-2 rounded-full">
                    <Calendar size={24} />
                  </div>
                </div>
                <div className="absolute -top-6 -left-6 bg-white dark:bg-gray-800 rounded-full p-3 shadow-lg">
                  <div className="bg-green-500 text-white p-2 rounded-full">
                    <Heart size={24} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos Section */}
      <section className="py-10 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 md:px-6">
          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-8">Trusted by leading companies worldwide</p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
            {['Uber', 'Spotify', 'Revolut', 'Klarna', 'Deloitte', 'Microsoft'].map((logo, index) => (
              <div key={index} className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                <span className="text-lg font-bold">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <h3 className="text-4xl font-bold mb-2">10,000+</h3>
              <p className="text-blue-100 text-sm">Workouts Completed</p>
              <p className="text-blue-100 text-xs mt-2">Helping users reach their fitness goals faster with over 10,000 completed workouts</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl font-bold mb-2">85%</h3>
              <p className="text-blue-100 text-sm">Users Satisfaction</p>
              <p className="text-blue-100 text-xs mt-2">85% of our users report increased motivation and better fitness tracking</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl font-bold mb-2">5,000+</h3>
              <p className="text-blue-100 text-sm">Users Tracked</p>
              <p className="text-blue-100 text-xs mt-2">Join 5,000+ active users tracking their daily fitness, nutrition, and progress</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl font-bold mb-2">200+</h3>
              <p className="text-blue-100 text-sm">Trainers Registered</p>
              <p className="text-blue-100 text-xs mt-2">Connect with 200+ certified trainers available to guide you through custom workout programs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">All-in-one fitness solution</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Everything you need to manage your fitness journey and help your clients succeed
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 dark:bg-blue-900/30 h-12 w-12 flex items-center justify-center rounded-lg mb-4">
                <Dumbbell className="text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Workout Tracking</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Create, assign, and track customized workout plans for your clients with detailed progress metrics.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
              <div className="bg-green-100 dark:bg-green-900/30 h-12 w-12 flex items-center justify-center rounded-lg mb-4">
                <Calendar className="text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Scheduling</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Organize your sessions, manage bookings, and send automated reminders to maximize your time.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
              <div className="bg-purple-100 dark:bg-purple-900/30 h-12 w-12 flex items-center justify-center rounded-lg mb-4">
                <Users className="text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Client Management</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Keep detailed profiles of your clients, including goals, progress, and communication history.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
              <div className="bg-yellow-100 dark:bg-yellow-900/30 h-12 w-12 flex items-center justify-center rounded-lg mb-4">
                <BarChart3 className="text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Performance Analytics</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Visualize progress, identify trends, and make data-driven decisions to optimize results.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
              <div className="bg-red-100 dark:bg-red-900/30 h-12 w-12 flex items-center justify-center rounded-lg mb-4">
                <Heart className="text-red-600 dark:text-red-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Health Monitoring</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Track vital health metrics like heart rate, sleep quality, and recovery for holistic fitness management.
              </p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
              <div className="bg-orange-100 dark:bg-orange-900/30 h-12 w-12 flex items-center justify-center rounded-lg mb-4">
                <Zap className="text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Motivation Tools</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Keep clients engaged with challenges, rewards, and community features that boost accountability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to transform your coaching business?</h2>
              <p className="text-xl text-blue-100 mb-8">
                Join thousands of fitness professionals who've streamlined their business with FitCoach.
              </p>
              <Button variant="outline" size="lg" className="bg-white text-blue-600 hover:bg-blue-50 border-white">
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="md:w-1/2 md:pl-12">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <h3 className="text-xl font-semibold mb-4">Start your 14-day free trial</h3>
                <p className="text-blue-100 mb-6">No credit card required. Cancel anytime.</p>
                <div className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-300"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Your email"
                      className="w-full px-4 py-3 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-300"
                    />
                  </div>
                  <Button variant="default" size="lg" fullWidth>
                    Start Free Trial
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What our users say</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Don't just take our word for it - hear from some of our satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="flex items-center mb-4">
                  <div className="h-5 flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Check key={i} className="h-5 w-5" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  "FitCoach has completely transformed my coaching business. I'm able to manage my clients more efficiently and provide better service. The analytics tools are incredibly insightful."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                    <span className="text-blue-600 font-semibold">JD</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">John Doe</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Personal Trainer, NYC</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, transparent pricing</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Choose the plan that's right for your coaching business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Basic</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">Perfect for independent trainers</p>
                <div className="flex items-baseline mb-6">
                  <span className="text-4xl font-bold">$29</span>
                  <span className="text-gray-500 dark:text-gray-400 ml-2">/ month</span>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    <span className="text-gray-600 dark:text-gray-300">Up to 20 clients</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    <span className="text-gray-600 dark:text-gray-300">Workout builder</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    <span className="text-gray-600 dark:text-gray-300">Basic scheduling</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    <span className="text-gray-600 dark:text-gray-300">Email support</span>
                  </li>
                </ul>
                <Button variant="outline" fullWidth>Get Started</Button>
              </div>
            </div>
            
            <div className="bg-blue-600 rounded-xl shadow-lg border border-blue-500 overflow-hidden transform scale-105">
              <div className="bg-blue-700 text-white text-center py-2 text-sm font-medium">MOST POPULAR</div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">Professional</h3>
                <p className="text-blue-100 mb-4">For growing fitness businesses</p>
                <div className="flex items-baseline mb-6">
                  <span className="text-4xl font-bold text-white">$79</span>
                  <span className="text-blue-200 ml-2">/ month</span>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-white mr-2" />
                    <span className="text-white">Unlimited clients</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-white mr-2" />
                    <span className="text-white">Advanced workout tools</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-white mr-2" />
                    <span className="text-white">Client app</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-white mr-2" />
                    <span className="text-white">Payment processing</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-white mr-2" />
                    <span className="text-white">Priority support</span>
                  </li>
                </ul>
                <Button variant="default" className="bg-white text-blue-600 hover:bg-blue-50" fullWidth>Get Started</Button>
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">For fitness studios & gyms</p>
                <div className="flex items-baseline mb-6">
                  <span className="text-4xl font-bold">$199</span>
                  <span className="text-gray-500 dark:text-gray-400 ml-2">/ month</span>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    <span className="text-gray-600 dark:text-gray-300">Multi-coach management</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    <span className="text-gray-600 dark:text-gray-300">White labeling</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    <span className="text-gray-600 dark:text-gray-300">Advanced analytics</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    <span className="text-gray-600 dark:text-gray-300">API access</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    <span className="text-gray-600 dark:text-gray-300">24/7 phone support</span>
                  </li>
                </ul>
                <Button variant="outline" fullWidth>Contact Sales</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">FitCoach</h3>
              <p className="text-gray-400 mb-4">The all-in-one platform for fitness professionals to manage and grow their business.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Reviews</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 mt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            <p>© {new Date().getFullYear()} FitCoach. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
