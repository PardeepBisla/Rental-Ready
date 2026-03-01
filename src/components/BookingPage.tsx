import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, Building2, Calendar, MapPin, PlusSquare, User, ShieldCheck, ArrowRight, Bug, Paintbrush, Wind, Armchair } from 'lucide-react';
import { Booking, PRICES, ADDONS } from '../types';
import { calculateTotal, formatCurrency } from '../utils/bookingUtils';

export const BookingPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    propertyType: '1 BHK' as Booking['propertyType'],
    moveType: 'Move-In' as Booking['moveType'],
    address: '',
    date: '',
    addons: [] as string[],
    name: '',
    phone: '',
    email: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const total = calculateTotal(formData.propertyType, formData.addons);

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else handleSubmit();
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, totalPrice: total }),
      });
      if (response.ok) {
        setIsConfirmed(true);
      }
    } catch (error) {
      console.error(error);
      alert('Failed to submit booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isConfirmed) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-6 text-center bg-[#F8FAFC]">
        <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <div className="size-16 bg-blue-50 text-[#2563EB] rounded flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-[#111827]">Booking Confirmed</h2>
          <p className="text-slate-600 mb-8">Thank you for choosing Rental Ready. Our operations team will contact you shortly to confirm the schedule.</p>
          <div className="bg-white p-8 rounded-lg border border-slate-100 text-left mb-8 shadow-sm">
            <h3 className="font-bold mb-4 text-[#111827]">Booking Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-slate-500"><span>Customer</span> <span className="font-bold text-[#111827]">{formData.name}</span></div>
              <div className="flex justify-between text-slate-500"><span>Property</span> <span className="font-bold text-[#111827]">{formData.propertyType}</span></div>
              <div className="flex justify-between text-slate-500"><span>Schedule</span> <span className="font-bold text-[#111827]">{formData.date}</span></div>
              <div className="flex justify-between border-t pt-3 mt-3 font-bold text-[#111827]"><span>Total Amount</span> <span>{formatCurrency(total)}</span></div>
            </div>
          </div>
          <button onClick={() => window.location.href = '/'} className="bg-[#2563EB] text-white px-10 py-3 rounded-md font-bold hover:bg-blue-700 transition-all">
            Return to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Progress */}
        <div className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm mb-8">
          <div className="flex flex-col gap-4">
            <div className="flex gap-6 justify-between items-end">
              <div>
                <p className="text-[#2563EB] text-[10px] font-bold uppercase tracking-widest">Service Booking</p>
                <p className="text-[#111827] text-2xl font-bold">
                  {step === 1 && 'Property Details'}
                  {step === 2 && 'Schedule & Location'}
                  {step === 3 && 'Service Add-ons'}
                  {step === 4 && 'Contact Details'}
                </p>
              </div>
              <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Step {step} of 4</p>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="h-full bg-[#2563EB] transition-all duration-500" style={{ width: `${step * 25}%` }}></div>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {step === 1 && (
              <section className="bg-white p-8 rounded-lg border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <Building2 className="w-5 h-5 text-[#2563EB]" />
                  <h3 className="text-[#111827] text-lg font-bold">Property Configuration</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  {Object.keys(PRICES).map((type) => (
                    <label key={type} className={`relative flex cursor-pointer items-center justify-center rounded-md border-2 p-4 transition-all ${formData.propertyType === type ? 'border-[#2563EB] bg-blue-50/30' : 'border-slate-50 hover:border-blue-100'}`}>
                      <input 
                        type="radio" 
                        className="sr-only" 
                        name="propertyType" 
                        checked={formData.propertyType === type}
                        onChange={() => setFormData({ ...formData, propertyType: type as Booking['propertyType'] })}
                      />
                      <div className="text-center">
                        <span className="block text-base font-bold text-[#111827]">{type}</span>
                        <span className="text-[10px] text-slate-400 uppercase tracking-tight">{type === '1 BHK' ? 'Studio / 1 BHK' : type === '2 BHK' ? 'Standard 2 BHK' : 'Large 3 BHK+'}</span>
                      </div>
                    </label>
                  ))}
                </div>
                <div className="flex items-center justify-between p-4 bg-[#F8FAFC] rounded-md border border-slate-100">
                  <div>
                    <p className="font-bold text-[#111827] text-sm">Service Requirement</p>
                    <p className="text-[10px] text-slate-400 uppercase">Select move type</p>
                  </div>
                  <div className="flex bg-white p-1 rounded border border-slate-200">
                    <button 
                      onClick={() => setFormData({ ...formData, moveType: 'Move-In' })}
                      className={`px-4 py-1.5 rounded text-xs font-bold transition-all ${formData.moveType === 'Move-In' ? 'bg-[#2563EB] text-white' : 'text-slate-400'}`}
                    >
                      Move-In
                    </button>
                    <button 
                      onClick={() => setFormData({ ...formData, moveType: 'Move-Out' })}
                      className={`px-4 py-1.5 rounded text-xs font-bold transition-all ${formData.moveType === 'Move-Out' ? 'bg-[#2563EB] text-white' : 'text-slate-400'}`}
                    >
                      Move-Out
                    </button>
                  </div>
                </div>
              </section>
            )}

            {step === 2 && (
              <section className="bg-white p-8 rounded-lg border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <Calendar className="w-5 h-5 text-[#2563EB]" />
                  <h3 className="text-[#111827] text-lg font-bold">Schedule & Location</h3>
                </div>
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Property Address</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <input 
                        className="w-full pl-10 pr-4 py-3 bg-[#F8FAFC] border border-slate-100 rounded-md focus:border-[#2563EB] outline-none text-sm" 
                        placeholder="Full address in Gurgaon" 
                        type="text"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Preferred Date</label>
                    <input 
                      className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-100 rounded-md focus:border-[#2563EB] outline-none text-sm text-slate-600" 
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>
                </div>
              </section>
            )}

            {step === 3 && (
              <section className="bg-white p-8 rounded-lg border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <PlusSquare className="w-5 h-5 text-[#2563EB]" />
                  <h3 className="text-[#111827] text-lg font-bold">Additional Services</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ADDONS.map((addon) => {
                    const Icon = { Bug, Paintbrush, Wind, Armchair }[addon.icon] || PlusSquare;
                    return (
                      <div key={addon.id} className="flex items-center gap-4 p-4 border border-slate-50 rounded-md hover:border-blue-100 transition-colors">
                        <div className="size-10 bg-blue-50 text-[#2563EB] rounded flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-xs text-[#111827]">{addon.name}</p>
                          <p className="text-[10px] text-slate-400 uppercase">+{formatCurrency(addon.price)}</p>
                        </div>
                        <input 
                          type="checkbox"
                          className="w-4 h-4 rounded text-[#2563EB] focus:ring-[#2563EB] border-slate-300"
                          checked={formData.addons.includes(addon.id)}
                          onChange={(e) => {
                            const newAddons = e.target.checked 
                              ? [...formData.addons, addon.id]
                              : formData.addons.filter(id => id !== addon.id);
                            setFormData({ ...formData, addons: newAddons });
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {step === 4 && (
              <section className="bg-white p-8 rounded-lg border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <User className="w-5 h-5 text-[#2563EB]" />
                  <h3 className="text-[#111827] text-lg font-bold">Contact Details</h3>
                </div>
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                    <input 
                      className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-100 rounded-md focus:border-[#2563EB] outline-none text-sm" 
                      placeholder="Enter your name" 
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phone Number</label>
                      <input 
                        className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-100 rounded-md focus:border-[#2563EB] outline-none text-sm" 
                        placeholder="+91" 
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                      <input 
                        className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-100 rounded-md focus:border-[#2563EB] outline-none text-sm" 
                        placeholder="email@example.com" 
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              </section>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Summary & Actions */}
        <div className="mt-8 flex flex-col md:flex-row gap-4">
          <div className="flex-1 bg-white p-6 rounded-lg border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Amount</p>
              <p className="text-2xl font-bold text-[#111827]">{formatCurrency(total)}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-emerald-600 flex items-center justify-end gap-1 uppercase tracking-wider">
                <ShieldCheck className="w-3 h-3" />
                Fixed Rate
              </p>
              <p className="text-[10px] text-slate-400 uppercase">All-inclusive pricing</p>
            </div>
          </div>
          <div className="flex gap-2">
            {step > 1 && (
              <button 
                onClick={handleBack}
                className="px-6 py-4 rounded-md font-bold text-slate-500 border border-slate-200 hover:bg-slate-50 transition-all text-sm"
              >
                Back
              </button>
            )}
            <button 
              onClick={handleNext}
              disabled={isSubmitting}
              className="bg-[#2563EB] hover:bg-blue-700 text-white px-10 py-4 rounded-md font-bold text-sm flex items-center justify-center gap-2 transition-all flex-1"
            >
              {isSubmitting ? 'Processing...' : step === 4 ? 'Confirm Booking' : 'Continue'}
              {!isSubmitting && <ArrowRight className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
