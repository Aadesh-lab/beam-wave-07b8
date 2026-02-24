import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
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

const FeatureHero = () => (
  <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 bg-[#050506] z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-purple-900/20 to-transparent"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full filter blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl opacity-50 animate-pulse delay-1000"></div>
    </div>
    <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 leading-tight">
        Powerful features
        <br />
        <span className="text-indigo-400">for modern teams</span>
      </h1>
      <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-10">
        Discover the comprehensive toolkit designed to accelerate your workflow and unlock your team's full potential.
      </p>
      <Link
        to="/pricing"
        className="inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-indigo-500/50"
      >
        <span className="text-lg font-semibold">Explore Plans</span>
        <Icon name="ArrowRight" className="w-5 h-5" />
      </Link>
    </div>
  </section>
);

const FeatureGrid = () => {
  const features = [
    {
      icon: "Zap",
      title: "Lightning Fast Performance",
      description: "Optimized for speed with global CDN, edge computing, and intelligent caching. Experience sub-second load times anywhere in the world.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "Users",
      title: "Real-Time Collaboration",
      description: "Work together seamlessly with live cursors, instant updates, and conflict-free editing. Never lose work with automatic versioning.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "Shield",
      title: "Enterprise Security",
      description: "SOC 2 Type II compliant with end-to-end encryption, SSO support, and granular permissions. Your data is protected at every level.",
      image: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "BarChart3",
      title: "Advanced Analytics",
      description: "Gain deep insights with customizable dashboards, real-time metrics, and predictive analytics powered by machine learning.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "Workflow",
      title: "Workflow Automation",
      description: "Automate repetitive tasks with visual workflows, custom triggers, and 100+ pre-built integrations. Save hours every week.",
      image: "https://images.unsplash.com/photo-1455165814004-1126a7199f9b?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "Code",
      title: "Developer-Friendly API",
      description: "RESTful API with comprehensive documentation, SDKs in 10+ languages, and webhooks for real-time event handling.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "Smartphone",
      title: "Mobile-First Design",
      description: "Native mobile apps for iOS and Android with offline capabilities, push notifications, and biometric authentication.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "Globe",
      title: "Global Scale",
      description: "Multi-region deployment, automatic failover, and 99.9% uptime SLA. Scale from startup to enterprise seamlessly.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop&auto=format"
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
            Powerful features that work together to accelerate your productivity and growth.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="group bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-indigo-400 transition-all duration-300">
              <div className="mb-6 overflow-hidden rounded-xl">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Feature';
                  }}
                />
              </div>
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-4 group-hover:bg-indigo-500/30 transition-colors">
                <Icon name={feature.icon} className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-white/60">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const IntegrationShowcase = () => {
  const integrations = [
    { name: 'Slack', category: 'Communication', icon: 'MessageCircle' },
    { name: 'GitHub', category: 'Development', icon: 'GitBranch' },
    { name: 'Google Workspace', category: 'Productivity', icon: 'Mail' },
    { name: 'Salesforce', category: 'CRM', icon: 'Users' },
    { name: 'Jira', category: 'Project Management', icon: 'Bug' },
    { name: 'Figma', category: 'Design', icon: 'PenTool' },
    { name: 'Stripe', category: 'Payments', icon: 'CreditCard' },
    { name: 'Zapier', category: 'Automation', icon: 'Zap' },
    { name: 'Notion', category: 'Documentation', icon: 'FileText' },
    { name: 'Trello', category: 'Kanban', icon: 'Columns' },
    { name: 'AWS', category: 'Cloud', icon: 'Cloud' },
    { name: 'Tableau', category: 'Analytics', icon: 'BarChart3' }
  ];

  return (
    <section className="py-24 lg:py-32 bg-gradient-to-br from-indigo-900/20 via-purple-900/10 to-transparent">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Integrate with your favorite tools
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Connect with 100+ popular apps and services to streamline your workflow.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {integrations.map((integration, idx) => (
            <div key={idx} className="group bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-indigo-400 transition-all duration-300 text-center">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-500/30 transition-colors">
                <Icon name={integration.icon} className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-white font-semibold mb-1">{integration.name}</h3>
              <p className="text-white/60 text-sm">{integration.category}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/pricing"
            className="inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-indigo-500/50"
          >
            <span className="text-lg font-semibold">View All Integrations</span>
            <Icon name="ArrowRight" className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default function Features() {
  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header />
      <main>
        <FeatureHero />
        <FeatureGrid />
        <IntegrationShowcase />
      </main>
      <Footer />
    </div>
  );
}