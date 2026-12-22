import React, { useState } from 'react';
import { 
  ArrowRight, CheckCircle, Users, Calendar, 
  FileText, TrendingUp, Shield, Zap,
  Menu, X, ChevronDown
} from 'lucide-react';

const Landing = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Conference Management",
      description: "Create and manage academic conferences with ease"
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Paper Submission",
      description: "Submit and track papers through the review process"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "User Management",
      description: "Manage participants, reviewers, and administrative roles"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Analytics Dashboard",
      description: "Real-time insights and performance metrics"
    }
  ];

  const stats = [
    { number: "500+", label: "Active Conferences" },
    { number: "10K+", label: "Research Papers" },
    { number: "50K+", label: "Active Users" },
    { number: "99.9%", label: "Uptime" }
  ];

  const testimonials = [
    {
      name: "Dr. Sarah Johnson",
      role: "Conference Organizer",
      content: "Conference Hub has transformed how we manage our academic events. The platform is intuitive and saves us countless hours of administrative work.",
      avatar: "SJ"
    },
    {
      name: "Prof. Michael Chen",
      role: "Research Lead",
      content: "The paper submission and review process is seamless. Our team can focus on research rather than paperwork.",
      avatar: "MC"
    },
    {
      name: "Dr. Emily Davis",
      role: "Department Head",
      content: "Finally, a platform that understands the needs of academic institutions. Highly recommended!",
      avatar: "ED"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
              </div>
              <span className="ml-3 text-xl font-bold text-gray-900">Conference Hub</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                Features
              </a>
              <a href="#testimonials" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                Testimonials
              </a>
              <a
                href="/login"
                className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Sign In
              </a>
              <a
                href="/register"
                className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition-colors"
              >
                Get Started
              </a>
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-gray-400 hover:text-gray-500"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#features" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600">
                Features
              </a>
              <a href="#testimonials" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600">
                Testimonials
              </a>
              <a
                href="/login"
                className="w-full text-left bg-blue-600 text-white px-4 py-2 rounded-md text-base font-medium hover:bg-blue-700"
              >
                Sign In
              </a>
              <a
                href="/register"
                className="w-full text-left bg-green-600 text-white px-4 py-2 rounded-md text-base font-medium hover:bg-green-700 mt-2"
              >
                Get Started
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main>
        <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700">
          <div className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
                Academic Conference
                <br />
                Management Platform
              </h1>
              <p className="mt-6 text-xl text-indigo-200 max-w-3xl mx-auto">
                Streamline your conference management with our all-in-one platform designed for academic institutions
              </p>
              <div className="mt-10 flex justify-center space-x-4">
                <a
                  href="/login"
                  className="bg-white text-blue-600 px-8 py-3 border border-transparent rounded-md shadow text-base font-medium hover:bg-indigo-50 transition-colors"
                >
                  Get Started
                </a>
                <a
                  href="#features"
                  className="bg-indigo-600 text-white px-8 py-3 border border-transparent rounded-md shadow text-base font-medium hover:bg-indigo-700 transition-colors"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-extrabold text-blue-600">{stat.number}</div>
                  <div className="mt-2 text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Everything You Need
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Powerful features to make your conference management effortless
              </p>
            </div>

            <div className="mt-12">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {features.map((feature, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100 text-blue-600 mx-auto mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="mt-6 text-lg font-medium text-gray-900">{feature.title}</h3>
                    <p className="mt-2 text-sm text-gray-600">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div id="testimonials" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Trusted by Academics
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                See what conference organizers and researchers are saying
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gray-50 p-8 rounded-lg">
                  <div className="flex items-center mb-4">
                    <div className="flex-shrink-0 h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold">
                      {testimonial.avatar}
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900">{testimonial.name}</h3>
                      <p className="text-sm text-blue-600">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">"{testimonial.content}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-blue-600">
          <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-white">
              Ready to Transform Your Conference Management?
            </h2>
            <p className="mt-4 text-xl text-indigo-200">
              Join thousands of academics who trust Conference Hub
            </p>
            <div className="mt-8 flex justify-center space-x-4">
              <a
                href="/login"
                className="bg-white text-blue-600 px-8 py-3 border border-transparent rounded-md shadow text-base font-medium hover:bg-indigo-50 transition-colors flex items-center"
              >
                Sign In
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a
                href="/register"
                className="bg-green-500 text-white px-8 py-3 border border-transparent rounded-md shadow text-base font-medium hover:bg-green-600 transition-colors flex items-center"
              >
                Start Free Trial
                <Zap className="ml-2 w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">Product</h3>
              <ul className="mt-4 space-y-4">
                <li><a href="#features" className="text-gray-400 hover:text-white">Features</a></li>
                <li><a href="#pricing" className="text-gray-400 hover:text-white">Pricing</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">API</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">Support</h3>
              <ul className="mt-4 space-y-4">
                <li><a href="#" className="text-gray-400 hover:text-white">Documentation</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">Company</h3>
              <ul className="mt-4 space-y-4">
                <li><a href="#" className="text-gray-400 hover:text-white">About</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Careers</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">Legal</h3>
              <ul className="mt-4 space-y-4">
                <li><a href="#" className="text-gray-400 hover:text-white">Privacy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Terms</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">License</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-800 pt-8">
            <p className="text-center text-gray-400">
              &copy; 2024 Conference Hub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
