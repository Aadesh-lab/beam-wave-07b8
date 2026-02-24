import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#050506]/90 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-white text-2xl font-bold tracking-tight">SaaSify</Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-white/80 hover:text-white transition-colors">Home</Link>
          <Link to="/pricing" className="text-white/80 hover:text-white transition-colors">Pricing</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-white/80 hover:text-white transition-colors">Login</Link>
          <Link to="/pricing" className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors">Get Started</Link>
        </div>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-[#050506] border-t border-white/10">
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-4">SaaSify</h3>
          <p className="text-white/60">Empowering teams with modern tools.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Product</h4>
          <ul className="space-y-2 text-white/60">
            <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
            <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-white/60">
            <li><a href="#" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-white/60">
            <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-8 pt-8 border-t border-white/10 text-center text-white/40 text-sm">
        © 2024 SaaSify. All rights reserved.
      </div>
    </div>
  </footer>
);

const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-white/10 hover:border-indigo-400 transition-all duration-300 group">
    <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-6 group-hover:bg-indigo-500/30 transition-colors">
      <Icon name={icon} className="w-6 h-6 text-indigo-400" />
    </div>
    <h3 className="text-white text-xl font-semibold mb-3">{title}</h3>
    <p className="text-white/60">{description}</p>
  </div>
);

const TestimonialCard = ({ quote, author, role, company, avatar }) => (
  <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-white/10">
    <div className="flex items-center gap-4 mb-6">
      <img
        src={avatar}
        alt={author}
        className="w-12 h-12 rounded-full object-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = 'https://placehold.co/48x48/1a1a2e/eaeaea?text=Avatar';
        }}
      />
      <div>
        <h4 className="text-white font-semibold">{author}</h4>
        <p className="text-white/60 text-sm">{role} at {company}</p>
      </div>
    </div>
    <p className="text-white/80 italic">"{quote}"</p>
  </div>
);

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 bg-[#050506] z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-purple-900/20 to-transparent"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full filter blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl opacity-50 animate-pulse delay-1000"></div>
    </div>
    <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 leading-tight">
        Build Smarter.
        <br />
        <span className="text-indigo-400">Ship Faster.</span>
      </h1>
      <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-10">
        The all-in-one platform that accelerates your workflow, unites your team, and scales with your ambition.
      </p>
      <Link
        to="/pricing"
        className="inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-indigo-500/50"
      >
        <span className="text-lg font-semibold">Explore Pricing</span>
        <Icon name="ArrowRight" className="w-5 h-5" />
      </Link>
    </div>
  </section>
);

const Features = () => {
  const features = [
    {
      icon: "Zap",
      title: "Lightning Fast",
      description: "Optimized performance that keeps your team moving at the speed of thought."
    },
    {
      icon: "Users",
      title: "Team Collaboration",
      description: "Seamless real-time collaboration tools designed for modern distributed teams."
    },
    {
      icon: "Shield",
      title: "Enterprise Security",
      description: "Bank-level encryption and compliance standards to protect your data."
    },
    {
      icon: "BarChart3",
      title: "Advanced Analytics",
      description: "Actionable insights and reporting to drive data-informed decisions."
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#050506]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Everything you need to succeed
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Powerful features that adapt to your workflow and grow with your business.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, idx) => (
            <FeatureCard key={idx} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      quote: "SaaSify transformed how our team collaborates. We shipped 3x faster within the first month.",
      author: "Sarah Chen",
      role: "VP of Engineering",
      company: "TechFlow",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=96&h=96&fit=crop&auto=format"
    },
    {
      quote: "The analytics dashboard gives us insights we never had before. Game changer for our ROI.",
      author: "Marcus Rodriguez",
      role: "Head of Product",
      company: "GrowthLabs",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&auto=format"
    },
    {
      quote: "Security was our top concern. SaaSify exceeded every compliance requirement we had.",
      author: "Jennifer Liu",
      role: "CTO",
      company: "SecureNet",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=96&h=96&fit=crop&auto=format"
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#050506]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Loved by teams worldwide
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            See how companies are accelerating their growth with SaaSify.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, idx) => (
            <TestimonialCard key={idx} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => (
  <section className="py-24 lg:py-32 bg-gradient-to-br from-indigo-900/40 to-purple-900/20">
    <div className="container mx-auto px-4 md:px-6 text-center">
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
        Ready to supercharge your workflow?
      </h2>
      <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
        Join thousands of teams already using SaaSify to build, collaborate, and scale faster.
      </p>
      <Link
        to="/pricing"
        className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#050506] rounded-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold text-lg"
      >
        View Pricing Plans
        <Icon name="ArrowRight" className="w-5 h-5" />
      </Link>
    </div>
  </section>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header />
      <main>
        <Hero />
        <Features />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}