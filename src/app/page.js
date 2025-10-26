import React, { useState, useEffect } from 'react';
import { Menu, X, Code, TrendingUp, Zap, Users, CheckCircle, ArrowRight, Star, Facebook, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function AquaSolutionsLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % 2);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    {
      icon: <Code className="w-12 h-12" />,
      title: "Software Development",
      description: "Custom web and mobile applications built with cutting-edge technologies like Next.js, React, and Node.js.",
      features: ["Custom Web Applications", "Mobile App Development", "API Integration", "Cloud Solutions"]
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Digital Marketing",
      description: "Data-driven marketing campaigns across Google Ads, Facebook, and social media platforms with 1 week free demo.",
      features: ["Google Ads Management", "Facebook Advertising", "Social Media Marketing", "SEO Optimization"]
    }
  ];

  const projects = [
    { name: "E-Commerce Platform", category: "Web Development", result: "300% increase in sales" },
    { name: "Marketing Campaign", category: "Digital Marketing", result: "5x ROI achieved" },
    { name: "Mobile Banking App", category: "Mobile Development", result: "50k+ downloads" },
    { name: "Brand Launch", category: "Social Media", result: "1M+ impressions" }
  ];

  const testimonials = [
    { name: "Sarah Johnson", company: "TechStart Inc", text: "Aqua Solutions transformed our online presence. The 1-week demo convinced us immediately!", rating: 5 },
    { name: "Michael Chen", company: "GrowthCo", text: "Outstanding development quality and marketing results. Highly recommended!", rating: 5 },
    { name: "Emma Williams", company: "Innovate Labs", text: "Professional team, excellent communication, and incredible ROI on our ad campaigns.", rating: 5 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Aqua Solutions
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#services" className="hover:text-cyan-400 transition-colors">Services</a>
              <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
              <a href="#testimonials" className="hover:text-cyan-400 transition-colors">Testimonials</a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
            </div>
            
            <button className="hidden md:block px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
              Get Free Demo
            </button>
            
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-lg">
            <div className="px-4 py-4 space-y-3">
              <a href="#services" className="block hover:text-cyan-400">Services</a>
              <a href="#projects" className="block hover:text-cyan-400">Projects</a>
              <a href="#testimonials" className="block hover:text-cyan-400">Testimonials</a>
              <a href="#contact" className="block hover:text-cyan-400">Contact</a>
              <button className="w-full px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full">
                Get Free Demo
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-sm">
                🎉 Get 1 Week Free Digital Marketing Demo
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Transform Your
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"> Digital Presence</span>
              </h1>
              <p className="text-xl text-slate-300">
                Expert software development and data-driven digital marketing solutions that drive real results for your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-semibold hover:shadow-xl hover:shadow-cyan-500/50 transition-all flex items-center justify-center group">
                  Start Free Demo
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 border-2 border-cyan-500 rounded-full font-semibold hover:bg-cyan-500/10 transition-all">
                  View Our Work
                </button>
              </div>
              <div className="flex items-center space-x-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-cyan-400">150+</div>
                  <div className="text-sm text-slate-400">Projects Completed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-cyan-400">98%</div>
                  <div className="text-sm text-slate-400">Client Satisfaction</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-cyan-400">5x</div>
                  <div className="text-sm text-slate-400">Average ROI</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur-3xl opacity-20"></div>
              <div className="relative bg-slate-900/50 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/20">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/30">
                    <Code className="w-8 h-8 text-cyan-400" />
                    <div>
                      <div className="font-semibold">Next.js Development</div>
                      <div className="text-sm text-slate-400">Lightning-fast web apps</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl border border-blue-500/30">
                    <TrendingUp className="w-8 h-8 text-blue-400" />
                    <div>
                      <div className="font-semibold">Google & Facebook Ads</div>
                      <div className="text-sm text-slate-400">1 week free demo included</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/30">
                    <Users className="w-8 h-8 text-purple-400" />
                    <div>
                      <div className="font-semibold">Dedicated Support</div>
                      <div className="text-sm text-slate-400">24/7 expert assistance</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-slate-300">Comprehensive solutions for your digital needs</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className={`relative p-8 rounded-2xl border transition-all duration-500 ${
                  activeService === idx
                    ? 'bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/50 shadow-xl shadow-cyan-500/20'
                    : 'bg-slate-900/50 border-slate-800 hover:border-cyan-500/30'
                }`}
              >
                <div className="text-cyan-400 mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-slate-300 mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                {idx === 1 && (
                  <div className="mt-6 p-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl border border-cyan-500/30">
                    <div className="flex items-center space-x-2 text-cyan-400 font-semibold">
                      <Star className="w-5 h-5 fill-current" />
                      <span>1 Week Free Demo Available</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Recent Projects</h2>
            <p className="text-xl text-slate-300">Delivering exceptional results for our clients</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="group p-6 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-all hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <div className="text-sm text-cyan-400 mb-2">{project.category}</div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">{project.name}</h3>
                <div className="text-slate-300">{project.result}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Client Success Stories</h2>
            <p className="text-xl text-slate-300">Hear what our clients have to say</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="p-8 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-cyan-500/30 transition-all">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-cyan-400 fill-current" />
                  ))}
                </div>
                <p className="text-slate-300 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-slate-400">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-3xl border border-cyan-500/30">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-slate-300 mb-8">
              Try our digital marketing services risk-free with a 1-week demo
            </p>
            <button className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-cyan-500/50 transition-all">
              Claim Your Free Demo Now
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">Let's Work Together</h2>
              <p className="text-slate-300 mb-8">
                Have a project in mind? We'd love to hear about it. Get in touch and let's turn your ideas into reality.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-slate-400">contact@aquasolutions.com</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <div className="font-semibold">Phone</div>
                    <div className="text-slate-400">+1 (555) 123-4567</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <div className="font-semibold">Location</div>
                    <div className="text-slate-400">Your City, Country</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800">
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500 transition-colors"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500 transition-colors"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500 transition-colors"
                />
                <button className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Aqua Solutions</span>
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="hover:text-cyan-400 transition-colors"><Facebook /></a>
              <a href="#" className="hover:text-cyan-400 transition-colors"><Twitter /></a>
              <a href="#" className="hover:text-cyan-400 transition-colors"><Linkedin /></a>
            </div>
            
            <div className="text-slate-400 text-sm">
              © 2025 Aqua Solutions. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}