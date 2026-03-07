import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, ShieldCheck, Users, UserCheck, Gavel, CalendarCheck, Sparkles, BadgeCheck } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col bg-[#F8FAFC]">
      {/* Hero Section */}
      <section className="px-6 md:px-20 py-12 md:py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-blue-50 text-[#2563EB] text-xs font-bold uppercase tracking-wider w-fit">
              Available in Gurgaon
            </div>
            <h1 className="text-[#111827] text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Professional Property Restoration for <span className="text-[#2563EB]">Modern Landlords.</span>
            </h1>
            <p className="text-slate-600 text-lg font-medium max-w-[540px] leading-relaxed">
              Complete move-out restoration: Deep cleaning, repairs, and painting bundled into one seamless service. Managed by professionals, not marketplaces.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => window.location.href = '/book'}
                className="flex min-w-[200px] cursor-pointer items-center justify-center rounded-md h-14 px-8 bg-[#2563EB] text-white text-base font-bold hover:bg-blue-700 transition-all"
              >
                <span>Book Service</span>
              </button>
              <button 
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex min-w-[200px] cursor-pointer items-center justify-center rounded-md h-14 px-8 bg-white border border-slate-200 text-[#111827] text-base font-bold hover:bg-slate-50 transition-all"
              >
                <span>View Pricing</span>
              </button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="w-full aspect-[4/3] rounded-lg overflow-hidden shadow-sm bg-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1000" 
                alt="Professional property restoration service" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-lg flex items-center gap-4 max-w-[240px] border border-slate-100">
              <div className="p-3 bg-blue-50 text-[#2563EB] rounded">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#111827]">Service Guarantee</p>
                <p className="text-xs text-slate-500">100% Deposit Protection</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-white py-20 px-6 md:px-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 text-[#111827]">The Professional Choice</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">We understand the Gurgaon premium housing market. Our operations team ensures every property meets corporate standards.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-lg bg-[#F8FAFC] border border-slate-100 hover:border-[#2563EB] transition-all group">
              <Users className="w-8 h-8 text-[#2563EB] mb-4" />
              <h3 className="text-lg font-bold mb-3 text-[#111827]">Managed Operations</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Not a marketplace. Our in-house certified teams handle everything from cleaning to plumbing.</p>
            </div>
            <div className="p-8 rounded-lg bg-[#F8FAFC] border border-slate-100 hover:border-[#2563EB] transition-all group">
              <UserCheck className="w-8 h-8 text-[#2563EB] mb-4" />
              <h3 className="text-lg font-bold mb-3 text-[#111827]">Reliable Quality</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Standardized checklists and quality audits for every project. We work until it meets the requirement.</p>
            </div>
            <div className="p-8 rounded-lg bg-[#F8FAFC] border border-slate-100 hover:border-[#2563EB] transition-all group">
              <Gavel className="w-8 h-8 text-[#2563EB] mb-4" />
              <h3 className="text-lg font-bold mb-3 text-[#111827]">Lease Compliance</h3>
              <p className="text-slate-600 text-sm leading-relaxed">We know exactly what premium landlords look for. We meet every lease requirement to protect your money.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 px-6 md:px-20 bg-[#F8FAFC]" id="how-it-works">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 text-[#111827]">How it Works</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">A streamlined process designed for busy professionals.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-slate-200 -translate-y-1/2 z-0"></div>
            {[
              { step: '01', title: 'Book Online', desc: 'Select your property type and add-ons. Get an instant fixed price and pick a date.', icon: CalendarCheck },
              { step: '02', title: 'Professional Reset', desc: 'Our team arrives with industrial equipment to deep clean and restore.', icon: Sparkles },
              { step: '03', title: 'Handover Ready', desc: 'Receive a detailed report. Your property is ready for the next tenant or inspection.', icon: BadgeCheck }
            ].map((item, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center gap-6 group">
                <div className="size-16 bg-white rounded flex items-center justify-center text-[#2563EB] shadow-sm border border-slate-100 group-hover:border-[#2563EB] transition-all">
                  <item.icon className="w-8 h-8" />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[#2563EB] font-bold text-xs tracking-widest uppercase">{item.step}</span>
                  <h3 className="text-lg font-bold text-[#111827]">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 md:px-20 max-w-7xl mx-auto bg-white" id="services">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold mb-4 text-[#111827]">Service Inclusions</h2>
            <p className="text-slate-500 text-sm">Premium care for every corner. We don't just clean; we restore.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Deep Cleaning', desc: 'Surgical-grade sanitation of all surfaces and appliances.', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400' },
            { title: 'Minor Repairs', desc: 'Fixing leaks, loose knobs, and wall fixtures to original condition.', img: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=400' },
            { title: 'Paint Touch-Ups', desc: 'Seamless scuff removal and wall healing with professional matching.', img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400' },
            { title: 'Pest Control', desc: 'Preventative treatment for landlord clearance.', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400' }
          ].map((s, i) => (
            <div key={i} className="flex flex-col gap-4 group">
              <div className="w-full aspect-video bg-slate-100 rounded overflow-hidden relative">
                <img 
                  src={s.img} 
                  alt={s.title}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="text-base font-bold text-[#111827]">{s.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-6 md:px-20 bg-[#F8FAFC]" id="pricing">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 text-[#111827]">Fixed Pricing</h2>
            <p className="text-slate-500">Transparent rates for Gurgaon's premium properties.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Essential Suite', type: '1 BHK / Studio', price: '₹7,999', features: ['Deep Cleaning', 'Minor Wall Fixes', 'Floor Polishing', 'Handover Report'] },
              { title: 'Standard Home', type: '2 BHK', price: '₹11,999', features: ['Full Kitchen Detox', 'Full Bathroom Restoration', 'Wall Touch-ups', 'Window & Balcony Scrub'], popular: true },
              { title: 'Premium Family', type: '3 BHK+', price: '₹16,999', features: ['Multi-Team Deployment', 'Unlimited Wall Touch-ups', 'Pest Control Included', 'Priority Support'] }
            ].map((p, i) => (
              <div key={i} className={`bg-white p-8 rounded-lg border ${p.popular ? 'border-[#2563EB] border-2 shadow-md' : 'border-slate-200'} flex flex-col gap-8 relative`}>
                {p.popular && <div className="absolute -top-3 left-6 bg-[#2563EB] text-white px-3 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Most Popular</div>}
                <div>
                  <h4 className="text-lg font-bold mb-1 text-[#111827]">{p.title}</h4>
                  <p className="text-slate-500 text-xs">Best for {p.type}</p>
                </div>
                <div className="text-3xl font-bold text-[#111827]">{p.price}<span className="text-xs font-medium text-slate-400 ml-1 uppercase">Fixed</span></div>
                <ul className="flex flex-col gap-3 text-sm">
                  {p.features.map((f, fi) => (
                    <li key={fi} className="flex items-center gap-2 text-slate-600">
                      <CheckCircle className="w-5 h-5 text-[#2563EB]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => window.location.href = '/book'}
                  className={`w-full py-3 rounded-md font-bold transition-all ${p.popular ? 'bg-[#2563EB] text-white hover:bg-blue-700' : 'border border-[#111827] text-[#111827] hover:bg-[#111827] hover:text-white'}`}
                >
                  Select Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
