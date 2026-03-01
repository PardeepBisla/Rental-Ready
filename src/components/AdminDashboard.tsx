import React, { useState, useEffect } from 'react';
import { CheckCircle, IndianRupee, Calendar } from 'lucide-react';
import { Booking } from '../types';
import { formatCurrency } from '../utils/bookingUtils';

export const AdminDashboard: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await fetch('/api/bookings');
      const data = await response.json();
      setBookings(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: number, status: string) => {
    try {
      await fetch(`/api/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      fetchBookings();
    } catch (error) {
      console.error(error);
    }
  };

  const stats = {
    revenue: bookings.reduce((sum, b) => sum + b.totalPrice, 0),
    active: bookings.filter(b => b.status !== 'Completed').length,
    completed: bookings.filter(b => b.status === 'Completed').length,
  };

  if (loading) return <div className="p-20 text-center text-slate-500">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
          <div className="flex flex-col gap-1">
            <h1 className="text-[#111827] text-3xl font-bold tracking-tight">Operations Dashboard</h1>
            <p className="text-slate-500 text-sm">Gurgaon Service Management Portal</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="flex flex-col gap-2 rounded-lg p-6 bg-white border border-slate-100 shadow-sm">
            <div className="flex justify-between items-start">
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Total Revenue</p>
              <IndianRupee className="w-5 h-5 text-[#2563EB]" />
            </div>
            <p className="text-[#111827] text-2xl font-bold leading-tight">{formatCurrency(stats.revenue)}</p>
          </div>
          <div className="flex flex-col gap-2 rounded-lg p-6 bg-white border border-slate-100 shadow-sm">
            <div className="flex justify-between items-start">
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Active Bookings</p>
              <Calendar className="w-5 h-5 text-[#2563EB]" />
            </div>
            <p className="text-[#111827] text-2xl font-bold leading-tight">{stats.active}</p>
          </div>
          <div className="flex flex-col gap-2 rounded-lg p-6 bg-white border border-slate-100 shadow-sm">
            <div className="flex justify-between items-start">
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Completed</p>
              <CheckCircle className="w-5 h-5 text-[#2563EB]" />
            </div>
            <p className="text-[#111827] text-2xl font-bold leading-tight">{stats.completed}</p>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-lg border border-slate-100 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-slate-100">
                  <th className="px-6 py-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest">Customer</th>
                  <th className="px-6 py-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest">Property</th>
                  <th className="px-6 py-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest">Schedule</th>
                  <th className="px-6 py-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest">Status</th>
                  <th className="px-6 py-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-[#111827]">{booking.name}</span>
                        <span className="text-[10px] text-slate-400">{booking.phone}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-xs">{booking.propertyType}</td>
                    <td className="px-6 py-4 text-slate-600 text-xs">{booking.date}</td>
                    <td className="px-6 py-4">
                      <select 
                        value={booking.status}
                        onChange={(e) => updateStatus(booking.id, e.target.value)}
                        className={`text-[10px] font-bold rounded px-2 py-1 border-none focus:ring-0 cursor-pointer uppercase tracking-wider ${
                          booking.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' :
                          booking.status === 'Confirmed' ? 'bg-blue-50 text-blue-700' :
                          'bg-amber-50 text-amber-700'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-[#111827] text-right">{formatCurrency(booking.totalPrice)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
