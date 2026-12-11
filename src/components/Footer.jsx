import { useState } from 'react';
import { Phone, Mail, MapPin, ArrowUpRight, CheckCircle2, Facebook, Instagram } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export default function Footer({ setPage }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const go = (id) => {
    setPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSub = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#181a15] text-[#c7c2b8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="mb-4">
            <img src={SITE_INFO.logo} alt="The Architouch" className="h-11 w-auto object-contain" />
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-[#a8a399]">
            You will be invited to a complimentary Architect design consultation with one of our best-of-class interior designers, exploring your needs, budget, and timescale.
          </p>
          <div className="flex items-center gap-3 mt-5">
            <a
              href={SITE_INFO.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white hover:border-[#e9c888] hover:text-[#e9c888] transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={SITE_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white hover:border-[#e9c888] hover:text-[#e9c888] transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-xl font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {[
              ['home', 'Home'],
              ['about', 'Who We Are'],
              ['projects', 'What We Done'],
              ['services', 'What We Do'],
              ['other-works', 'Other Works'],
              ['contact', 'Contact Us'],
            ].map(([id, label]) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => go(id)}
                  className="hover:text-[#e9c888] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#e9c888]" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl font-semibold text-white mb-4">Contact Details</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#e9c888] shrink-0 mt-0.5" />
              <span>{SITE_INFO.addresses[0]}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-[#e9c888] shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                {SITE_INFO.phones.map((p) => (
                  <a key={p.raw} href={p.href} className="hover:text-white transition-colors">
                    {p.label}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#e9c888] shrink-0" />
              <a href={`mailto:${SITE_INFO.email}`} className="hover:text-white transition-colors">
                {SITE_INFO.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl font-semibold text-white mb-4">Get Latest Updates</h4>
          <p className="text-xs sm:text-sm mb-4 text-[#a8a399]">
            Subscribe to our newsletter for recent interior transformations and design inspirations.
          </p>
          {subscribed ? (
            <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Thank you for subscribing to The Architouch updates.
            </div>
          ) : (
            <form onSubmit={handleSub} className="space-y-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full px-4 py-2.5 bg-white/5 border border-white/15 text-sm text-white placeholder-[#8c887f] focus:outline-none focus:border-[#e9c888]"
              />
              <button
                type="submit"
                className="w-full px-4 py-2.5 bg-[#e9c888] text-[#181a15] text-xs font-bold uppercase tracking-wider hover:bg-[#f2d8a3] transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 sm:px-6 text-center text-xs text-[#8c887f]">
        Copyright © 2026 — <span className="text-[#e9c888] font-semibold">THE ARCHITOUCH</span> — All Rights Reserved.
      </div>
    </footer>
  );
}
