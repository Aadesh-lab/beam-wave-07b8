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

const CompanyStory = () => (
  <section className="relative py-24 lg:py-32 bg-[#050506]">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Built for teams who want to move fast
          </h2>
          <div className="space-y-6 text-white/80 text-lg leading-relaxed">
            <p>
              Founded in 2020 by a team of former Google and Stripe engineers, SaaSify was born from a simple observation: teams were spending more time managing tools than doing actual work.
            </p>
            <p>
              We set out to build a platform that would unite all the essential tools teams need in one place, with a focus on speed, simplicity, and collaboration. No more context switching, no more data silos.
            </p>
            <p>
              Today, we're proud to serve over 10,000 teams worldwide, from startups to Fortune 500 companies, helping them ship products faster and collaborate more effectively.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-400 mb-2">10K+</div>
              <div className="text-white/60">Teams</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-400 mb-2">50M+</div>
              <div className="text-white/60">Tasks completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-400 mb-2">99.9%</div>
              <div className="text-white/60">Uptime</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&auto=format"
            alt="SaaSify team collaboration"
            className="rounded-2xl shadow-2xl"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Team';
            }}
          />
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-indigo-500/20 rounded-full filter blur-3xl opacity-50"></div>
        </div>
      </div>
    </div>
  </section>
);

const Team = () => {
  const team = [
    {
      name: "Sarah Chen",
      role: "CEO & Co-Founder",
      bio: "Former Google PM with 10+ years building scalable products. Passionate about making teams more productive.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=400&h=400&fit=crop&auto=format",
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO & Co-Founder",
      bio: "Ex-Stripe engineer who built payment infrastructure processing billions in transactions. Architecture enthusiast.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format",
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Jennifer Liu",
      role: "Head of Design",
      bio: "Award-winning designer previously at Apple. Believes great design should be invisible and intuitive.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&auto=format",
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "David Kim",
      role: "VP of Engineering",
      bio: "Scaled engineering teams from 5 to 500 at multiple startups. Passionate about developer productivity.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&auto=format",
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Emily Thompson",
      role: "Head of Customer Success",
      bio: "Built customer success programs at three unicorns. Believes customer happiness is the ultimate metric.",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&auto=format",
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Alex Johnson",
      role: "Head of Marketing",
      bio: "Growth expert who helped scale three companies to $100M+ ARR. Storyteller and data nerd.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&auto=format",
      linkedin: "#",
      twitter: "#"
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-gradient-to-br from-indigo-900/20 via-purple-900/10 to-transparent">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Meet our team</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            The passionate people behind SaaSify, dedicated to helping teams work better together.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="group bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-indigo-400 transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-16 h-16 rounded-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/64x64/1a1a2e/eaeaea?text=Avatar';
                  }}
                />
                <div>
                  <h3 className="text-white font-semibold text-lg">{member.name}</h3>
                  <p className="text-indigo-400 text-sm">{member.role}</p>
                </div>
              </div>
              <p className="text-white/60 mb-4">{member.bio}</p>
              <div className="flex gap-3">
                <a href={member.linkedin} className="text-white/60 hover:text-indigo-400 transition-colors">
                  <Icon name="Linkedin" className="w-5 h-5" />
                </a>
                <a href={member.twitter} className="text-white/60 hover:text-indigo-400 transition-colors">
                  <Icon name="Twitter" className="w-5 h-5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Values = () => {
  const values = [
    {
      icon: "Users",
      title: "Customer First",
      description: "Every decision we make starts with what's best for our customers. Their success is our success.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "Zap",
      title: "Move Fast",
      description: "Speed is a competitive advantage. We ship quickly, learn fast, and iterate constantly.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "Shield",
      title: "Build Trust",
      description: "Trust is earned through transparency, reliability, and doing the right thing—even when no one is watching.",
      image: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "Heart",
      title: "Care Deeply",
      description: "We pour our hearts into everything we do. Quality isn't just a standard—it's our culture.",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=600&fit=crop&auto=format"
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#050506]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our values</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            The principles that guide everything we do, from product decisions to how we treat each other.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {values.map((value, idx) => (
            <div key={idx} className="group bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-indigo-400 transition-all duration-300">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-500/30 transition-colors">
                  <Icon name={value.icon} className="w-8 h-8 text-indigo-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-white mb-3">{value.title}</h3>
                  <p className="text-white/60 mb-4">{value.description}</p>
                  <div className="overflow-hidden rounded-lg">
                    <img
                      src={value.image}
                      alt={value.title}
                      className="w-full h-48 object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Value';
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function About() {
  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header />
      <main>
        <CompanyStory />
        <Team />
        <Values />
      </main>
      <Footer />
    </div>
  );
}