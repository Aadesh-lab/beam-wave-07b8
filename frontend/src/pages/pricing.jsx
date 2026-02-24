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

const PricingHeader = ({ billing, setBilling }) => (
  <section className="py-24 lg:py-32 bg-[#050506]">
    <div className="container mx-auto px-4 md:px-6 text-center">
      <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
        Simple, transparent pricing
      </h1>
      <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
        Choose the perfect plan for your team. Upgrade or downgrade anytime.
      </p>
      <div className="inline-flex items-center gap-4 bg-white/5 backdrop-blur-lg rounded-full p-2 border border-white/10">
        <button
          onClick={() => setBilling('monthly')}
          className={`px-6 py-2 rounded-full transition-all duration-300 ${billing === 'monthly' ? 'bg-indigo-600 text-white' : 'text-white/60 hover:text-white'}`}
        >
          Monthly
        </button>
        <button
          onClick={() => setBilling('annual')}
          className={`px-6 py-2 rounded-full transition-all duration-300 ${billing === 'annual' ? 'bg-indigo-600 text-white' : 'text-white/60 hover:text-white'}`}
        >
          Annual
          <span className="ml-2 text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">Save 20%</span>
        </button>
      </div>
    </div>
  </section>
);

const PricingTiers = ({ billing }) => {
  const plans = [
    {
      name: 'Free',
      price: billing === 'monthly' ? 0 : 0,
      period: billing === 'monthly' ? 'month' : 'year',
      description: 'Perfect for individuals and small projects',
      features: ['Up to 3 projects', 'Basic analytics', 'Community support', '1GB storage'],
      popular: false,
      cta: 'Get Started Free'
    },
    {
      name: 'Pro',
      price: billing === 'monthly' ? 29 : Math.round(29 * 12 * 0.8),
      period: billing === 'monthly' ? 'month' : 'year',
      description: 'Best for growing teams and businesses',
      features: ['Unlimited projects', 'Advanced analytics', 'Priority support', '100GB storage', 'Team collaboration', 'API access'],
      popular: true,
      cta: 'Start Pro Trial'
    },
    {
      name: 'Enterprise',
      price: billing === 'monthly' ? 99 : Math.round(99 * 12 * 0.8),
      period: billing === 'monthly' ? 'month' : 'year',
      description: 'For large organizations with advanced needs',
      features: ['Everything in Pro', 'Custom integrations', 'Dedicated success manager', 'Unlimited storage', 'SSO & SAML', 'Advanced security', 'Custom contracts'],
      popular: false,
      cta: 'Contact Sales'
    }
  ];

  return (
    <section className="py-24 bg-[#050506]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative bg-white/5 backdrop-blur-lg rounded-2xl p-8 border ${plan.popular ? 'border-indigo-400 scale-105' : 'border-white/10'} transition-all duration-300 hover:border-indigo-400`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-indigo-600 text-white text-sm font-semibold px-4 py-2 rounded-full">Most Popular</span>
                </div>
              )}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-white/60 mb-6">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl font-bold text-white">${plan.price}</span>
                  <span className="text-white/60">/{plan.period}</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-white/80">
                    <Icon name="Check" className="w-5 h-5 text-green-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={plan.name === 'Enterprise' ? '/contact' : '/signup'}
                className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${plan.popular ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-white/10 text-white hover:bg-white/20'}`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureComparison = () => {
  const features = [
    { name: 'Projects', free: '3', pro: 'Unlimited', enterprise: 'Unlimited' },
    { name: 'Storage', free: '1GB', pro: '100GB', enterprise: 'Unlimited' },
    { name: 'Team Members', free: '1', pro: 'Up to 10', enterprise: 'Unlimited' },
    { name: 'Analytics', free: 'Basic', pro: 'Advanced', enterprise: 'Advanced +' },
    { name: 'API Access', free: '—', pro: '✓', enterprise: '✓' },
    { name: 'Priority Support', free: '—', pro: '✓', enterprise: '✓' },
    { name: 'SSO & SAML', free: '—', pro: '—', enterprise: '✓' },
    { name: 'Dedicated Manager', free: '—', pro: '—', enterprise: '✓' },
    { name: 'Custom Contracts', free: '—', pro: '—', enterprise: '✓' }
  ];

  return (
    <section className="py-24 bg-[#050506]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Feature comparison</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">See what's included in each plan at a glance.</p>
        </div>
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left p-6 text-white font-semibold">Feature</th>
                  <th className="text-center p-6 text-white font-semibold">Free</th>
                  <th className="text-center p-6 text-white font-semibold">Pro</th>
                  <th className="text-center p-6 text-white font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature, idx) => (
                  <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-6 text-white font-medium">{feature.name}</td>
                    <td className="p-6 text-center text-white/60">{feature.free}</td>
                    <td className="p-6 text-center text-white">{feature.pro}</td>
                    <td className="p-6 text-center text-white">{feature.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Can I change plans anytime?',
      answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately and billing is prorated.'
    },
    {
      question: 'Is there a free trial for paid plans?',
      answer: 'Absolutely! We offer a 14-day free trial for both Pro and Enterprise plans. No credit card required.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and wire transfers for Enterprise customers.'
    },
    {
      question: 'Do you offer discounts for nonprofits?',
      answer: 'Yes! We offer 50% off all paid plans for eligible nonprofit organizations.'
    },
    {
      question: 'What happens to my data if I cancel?',
      answer: 'You can export all your data at any time. After cancellation, your data is retained for 30 days.'
    },
    {
      question: 'Is my data secure?',
      answer: 'We use bank-level encryption and comply with SOC 2 Type II, GDPR, and CCPA standards.'
    },
    {
      question: 'Do you offer on-premise deployment?',
      answer: 'Enterprise customers can choose between cloud-hosted or on-premise deployment options.'
    },
    {
      question: 'What kind of support is included?',
      answer: 'Free plans include community support. Pro plans get email support within 24 hours. Enterprise includes priority support with a dedicated success manager.'
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#050506]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Frequently asked questions</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">Everything you need to know about our pricing.</p>
        </div>
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, idx) => (
            <div key={idx} className="mb-4 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
              >
                <span className="text-white font-semibold">{faq.question}</span>
                <Icon name={openIndex === idx ? 'ChevronUp' : 'ChevronDown'} className="w-5 h-5 text-white/60" />
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-6">
                  <p className="text-white/80">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function Pricing() {
  const [billing, setBilling] = useState('monthly');

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header />
      <main>
        <PricingHeader billing={billing} setBilling={setBilling} />
        <PricingTiers billing={billing} />
        <FeatureComparison />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}