import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, CheckCircle2, MessageCircle, PartyPopper } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const ReservationAndEvents: React.FC<{ whatsappNumber?: string }> = ({
  whatsappNumber = '916360938367',
}) => {
  const { t } = useLanguage();

  // Reservation state
  const [resName, setResName] = useState('');
  const [resPhone, setResPhone] = useState('');
  const [resDate, setResDate] = useState('');
  const [resTime, setResTime] = useState('19:30');
  const [resGuests, setResGuests] = useState('2');
  const [resNotes, setResNotes] = useState('');
  const [resLoading, setResLoading] = useState(false);
  const [resError, setResError] = useState('');
  const [resResult, setResResult] = useState<{ ref_code: string; whatsappUrl: string } | null>(null);

  // Event enquiry state
  const [evName, setEvName] = useState('');
  const [evPhone, setEvPhone] = useState('');
  const [evDate, setEvDate] = useState('');
  const [evGuests, setEvGuests] = useState('15');
  const [evMsg, setEvMsg] = useState('');
  const [evLoading, setEvLoading] = useState(false);
  const [evError, setEvError] = useState('');
  const [evSuccess, setEvSuccess] = useState(false);

  const handleReserveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResError('');
    setResLoading(true);
    try {
      const resp = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: resName,
          customer_phone: resPhone,
          reservation_date: resDate,
          reservation_time: resTime,
          guests: Number(resGuests),
          special_requests: resNotes,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to submit reservation');

      const msg = [
        `*Clever Cafe – Table Reservation Request*`,
        `Ref: ${data.ref_code}`,
        `Name: ${resName}`,
        `Phone: ${resPhone}`,
        `Date: ${resDate}`,
        `Time: ${resTime}`,
        `Guests: ${resGuests}`,
        ...(resNotes ? [`Requests: ${resNotes}`] : []),
        ``,
        `_Status: Pending cafe confirmation._`,
      ].join('\n');

      setResResult({
        ref_code: data.ref_code,
        whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`,
      });
      setResName('');
      setResPhone('');
      setResNotes('');
    } catch (err) {
      setResError(err instanceof Error ? err.message : 'Error submitting reservation');
    } finally {
      setResLoading(false);
    }
  };

  const handleEventSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEvError('');
    setEvLoading(true);
    try {
      const resp = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enquiry_type: 'event',
          customer_name: evName,
          customer_phone: evPhone,
          event_date: evDate,
          guests: Number(evGuests),
          message: evMsg,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Failed to submit enquiry');
      setEvSuccess(true);
      setEvName('');
      setEvPhone('');
      setEvMsg('');
    } catch (err) {
      setEvError(err instanceof Error ? err.message : 'Error submitting enquiry');
    } finally {
      setEvLoading(false);
    }
  };

  return (
    <section id="reserve" className="py-20 sm:py-24 bg-[#0F1612] bg-grain border-t border-[#F7FAF6]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
        {/* Table Reservation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-[#F5F8F3] border border-[#143320]/12 p-6 sm:p-8 shadow-sm text-[#14261A]"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-[#2E9E4B]/15 text-[#2E9E4B] flex items-center justify-center">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14261A]">
              {t('reserveTitle')}
            </h2>
          </div>
          <p className="text-sm text-[#14261A]/70 mb-6">{t('reserveSubtitle')}</p>

          {resResult ? (
            <div className="rounded-2xl bg-[#241E1A] border border-[#F4C400]/30 p-6 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-[#F4C400] mx-auto" />
              <div className="font-display text-xl font-bold">{t('reserveSuccessTitle')}</div>
              <div>
                <div className="text-xs uppercase tracking-widest text-[#F7FAF6]/60">{t('refNumber')}</div>
                <div className="text-2xl font-bold text-[#2E9E4B] mt-0.5">{resResult.ref_code}</div>
              </div>
              <p className="text-xs text-amber-200/90 bg-amber-950/40 border border-amber-500/30 rounded-xl p-3">
                {t('reservePendingNotice')}
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href={resResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t('reserveWhatsAppBtn')}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setResResult(null)}
                  className="px-4 py-2.5 rounded-full bg-[#F7FAF6]/10 text-xs font-medium cursor-pointer"
                >
                  New Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleReserveSubmit} className="space-y-4">
              {resError && (
                <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200">
                  {resError}
                </div>
              )}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#14261A]/75 mb-1.5">{t('customerName')} *</label>
                  <input
                    type="text"
                    required
                    value={resName}
                    onChange={(e) => setResName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#143320]/15 text-[#14261A] text-sm focus:outline-none focus:border-[#2E9E4B]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#14261A]/75 mb-1.5">{t('customerPhone')} *</label>
                  <input
                    type="tel"
                    required
                    value={resPhone}
                    onChange={(e) => setResPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#143320]/15 text-[#14261A] text-sm focus:outline-none focus:border-[#2E9E4B]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-[#14261A]/75 mb-1.5">{t('reserveDate')} *</label>
                  <input
                    type="date"
                    required
                    value={resDate}
                    onChange={(e) => setResDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#143320]/15 text-[#14261A] text-sm focus:outline-none focus:border-[#2E9E4B]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#14261A]/75 mb-1.5">{t('reserveTime')} *</label>
                  <input
                    type="time"
                    required
                    value={resTime}
                    onChange={(e) => setResTime(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#143320]/15 text-[#14261A] text-sm focus:outline-none focus:border-[#2E9E4B]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#14261A]/75 mb-1.5">{t('reserveGuests')} *</label>
                  <input
                    type="number"
                    min={1}
                    max={40}
                    required
                    value={resGuests}
                    onChange={(e) => setResGuests(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#143320]/15 text-[#14261A] text-sm focus:outline-none focus:border-[#2E9E4B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#14261A]/75 mb-1.5">{t('reserveRequests')}</label>
                <input
                  type="text"
                  value={resNotes}
                  onChange={(e) => setResNotes(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#143320]/15 text-[#14261A] text-sm focus:outline-none focus:border-[#2E9E4B]"
                />
              </div>

              <button
                type="submit"
                disabled={resLoading}
                className="w-full py-3.5 rounded-full bg-[#2E9E4B] hover:bg-[#24823C] disabled:opacity-50 text-white font-semibold transition-colors cursor-pointer"
              >
                {resLoading ? '...' : t('reserveSubmit')}
              </button>
            </form>
          )}
        </motion.div>

        {/* Event Bookings */}
        <motion.div
          id="events"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-[#111A14] border border-[#F7FAF6]/12 p-6 sm:p-8 shadow-2xl"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-[#F4C400]/15 text-[#F4C400] flex items-center justify-center">
              <PartyPopper className="w-5 h-5" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F7FAF6]">
              {t('eventsTitle')}
            </h2>
          </div>
          <p className="text-sm text-[#F7FAF6]/70 mb-6">{t('eventsSubtitle')}</p>

          {evSuccess ? (
            <div className="rounded-2xl bg-[#241E1A] border border-emerald-500/30 p-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <p className="text-sm text-[#F7FAF6]">{t('eventSuccess')}</p>
              <button
                type="button"
                onClick={() => setEvSuccess(false)}
                className="px-4 py-2 rounded-full bg-[#F7FAF6]/10 text-xs font-medium cursor-pointer"
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleEventSubmit} className="space-y-4">
              {evError && (
                <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200">
                  {evError}
                </div>
              )}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#14261A]/75 mb-1.5">{t('customerName')} *</label>
                  <input
                    type="text"
                    required
                    value={evName}
                    onChange={(e) => setEvName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#143320]/15 text-[#14261A] text-sm focus:outline-none focus:border-[#F4C400]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#14261A]/75 mb-1.5">{t('customerPhone')} *</label>
                  <input
                    type="tel"
                    required
                    value={evPhone}
                    onChange={(e) => setEvPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#143320]/15 text-[#14261A] text-sm focus:outline-none focus:border-[#F4C400]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#14261A]/75 mb-1.5">{t('eventDate')}</label>
                  <input
                    type="date"
                    value={evDate}
                    onChange={(e) => setEvDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#143320]/15 text-[#14261A] text-sm focus:outline-none focus:border-[#F4C400]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#14261A]/75 mb-1.5">{t('eventGuests')}</label>
                  <input
                    type="number"
                    min={2}
                    max={100}
                    value={evGuests}
                    onChange={(e) => setEvGuests(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#143320]/15 text-[#14261A] text-sm focus:outline-none focus:border-[#F4C400]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#14261A]/75 mb-1.5">{t('eventMessage')}</label>
                <textarea
                  rows={2}
                  value={evMsg}
                  onChange={(e) => setEvMsg(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#143320]/15 text-[#14261A] text-sm focus:outline-none focus:border-[#F4C400]"
                />
              </div>

              <button
                type="submit"
                disabled={evLoading}
                className="w-full py-3.5 rounded-full bg-[#F4C400] hover:bg-[#c39640] disabled:opacity-50 text-[#0F1612] font-bold transition-colors cursor-pointer"
              >
                {evLoading ? '...' : t('eventSubmit')}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
