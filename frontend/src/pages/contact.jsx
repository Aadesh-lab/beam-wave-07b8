import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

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

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      // TODO: connect API endpoint using src/config/api.js
      // const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.CONTACT}`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });
    }, 1500);
  };

  return (
    <section className="py-24 lg:py-32 bg-[#050506]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Get in touch</h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Have questions about our product or need help getting started? We'd love to hear from you.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-white font-medium mb-2">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-indigo-400 transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-white font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-indigo-400 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-white font-medium mb-2">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  >
                    <option value="" className="bg-[#050506]">Select a topic</option>
                    <option value="sales" className="bg-[#050506]">Sales inquiry</option>
                    <option value="support" className="bg-[#050506]">Technical support</option>
                    <option value="partnership" className="bg-[#050506]">Partnership</option>
                    <option value="other" className="bg-[#050506]">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-white font-medium mb-2">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-indigo-400 transition-colors resize-none"
                    placeholder="Tell us how we can help..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-all duration-300 font-semibold flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <Icon name="Loader" className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Icon name="Send" className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
                {submitStatus === 'success' && (
                  <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-xl text-green-400">
                    Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.
                  </div>
                )}
              </form>
            </div>
            <div className="space-y-8">
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                    <Icon name="Mail" className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Email Us</h3>
                    <p className="text-white/60 text-sm">Get a response within 24 hours</p>
                  </div>
                </div>
                <a href="mailto:hello@saasify.com" className="text-indigo-400 hover:text-indigo-300 transition-colors">
                  hello@saasify.com
                </a>
              </div>
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                    <Icon name="MessageCircle" className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Live Chat</h3>
                    <p className="text-white/60 text-sm">Available Monday-Friday, 9AM-6PM EST</p>
                  </div>
                </div>
                <button className="text-indigo-400 hover:text-indigo-300 transition-colors">
                  Start Chat →
                </button>
              </div>
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                    <Icon name="Phone" className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Phone Support</h3>
                    <p className="text-white/60 text-sm">For Enterprise customers</p>
                  </div>
                </div>
                <a href="tel:+1234567890" className="text-indigo-400 hover:text-indigo-300 transition-colors">
                  +1 (234) 567-8900
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SupportOptions = () => {
  const supportOptions = [
    {
      icon: "BookOpen",
      title: "Documentation",
      description: "Comprehensive guides and API reference",
      link: "/docs",
      linkText: "Browse Docs",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "Video",
      title: "Video Tutorials",
      description: "Step-by-step video guides and walkthroughs",
      link: "/tutorials",
      linkText: "Watch Videos",
      image: "https://images.unsplash.com/photo-1550907095-99331855a853?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "Users",
      title: "Community Forum",
      description: "Get help from other users and our team",
      link: "/community",
      linkText: "Join Community",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "LifeBuoy",
      title: "Status Page",
      description: "Real-time system status and incident updates",
      link: "/status",
      linkText: "Check Status",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&auto=format"
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-gradient-to-br from-indigo-900/20 via-purple-900/10 to-transparent">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">More ways to get help</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Explore our comprehensive support resources to find answers quickly.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {supportOptions.map((option, idx) => (
            <div key={idx} className="group bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-indigo-400 transition-all duration-300">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-500/30 transition-colors">
                  <Icon name={option.icon} className="w-8 h-8 text-indigo-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">{option.title}</h3>
                  <p className="text-white/60 mb-4">{option.description}</p>
                  <a href={option.link} className="text-indigo-400 hover:text-indigo-300 transition-colors font-medium">
                    {option.linkText} →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function Contact() {
  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header />
      <main>
        <ContactForm />
        <SupportOptions />
      </main>
      <Footer />
    </div>
  );
}