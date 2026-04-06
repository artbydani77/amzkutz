'use client'

import { useState } from 'react'
import { CheckCircle, Calendar, Clock, User, Scissors, ChevronDown } from 'lucide-react'

const services = [
  'Haircut — £12',
  'Skin Fade — £15',
  'Haircut + Beard — £20',
  'Beard Trim — £8',
  'Hot Towel Shave — £15',
  'Kids Cut (Under 12) — £10',
]

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
]

// Fake unavailable slots for realism
const unavailableSlots = ['10:00', '11:30', '13:00', '15:00', '16:30']

type Step = 1 | 2 | 3 | 'confirmed'

export default function Booking() {
  const [step, setStep] = useState<Step>(1)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const today = new Date().toISOString().split('T')[0]

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {}
    if (step === 1) {
      if (!form.name.trim()) newErrors.name = 'Please enter your name'
      if (!form.phone.trim()) newErrors.phone = 'Please enter your phone number'
      if (!form.service) newErrors.service = 'Please select a service'
    }
    if (step === 2) {
      if (!form.date) newErrors.date = 'Please choose a date'
      if (!form.time) newErrors.time = 'Please select a time slot'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const next = () => {
    if (!validate()) return
    if (step === 1) setStep(2)
    if (step === 2) setStep(3)
  }

  const confirm = () => {
    setStep('confirmed')
  }

  const reset = () => {
    setForm({ name: '', phone: '', service: '', date: '', time: '' })
    setStep(1)
    setErrors({})
  }

  return (
    <section id="booking" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Red decorative stripe */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#e50914]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — copy */}
          <div className="reveal">
            <div className="text-[#e50914] font-condensed text-sm tracking-[0.5em] uppercase mb-4">
              Reserve Your Seat
            </div>
            <h2 className="font-heading text-5xl md:text-6xl font-bold text-white uppercase mb-6 leading-none">
              Book Your<br />
              <span className="text-[#e50914]">Appointment</span>
            </h2>
            <div className="w-16 h-0.5 bg-[#e50914] mb-8" />
            <p className="text-[#b3b3b3] font-body leading-relaxed mb-8">
              Skip the wait. Book your slot in under 2 minutes and walk in knowing your barber is ready for you. We'll confirm via phone.
            </p>

            {/* Info pills */}
            <div className="space-y-3">
              {[
                { icon: Clock, text: 'Mon–Sat: 9:00am – 6:30pm' },
                { icon: Calendar, text: 'Sunday: 10:00am – 4:00pm' },
                { icon: User, text: 'Walk-ins also welcome' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-[#b3b3b3] font-body text-sm">
                  <div className="w-8 h-8 bg-[#111] border border-[#1a1a1a] flex items-center justify-center shrink-0">
                    <Icon size={14} className="text-[#e50914]" />
                  </div>
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="reveal reveal-delay-2">
            {step === 'confirmed' ? (
              <ConfirmationCard form={form} onReset={reset} />
            ) : (
              <div className="bg-[#111] border border-[#1a1a1a] p-8">
                {/* Progress */}
                <div className="flex items-center gap-2 mb-8">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center gap-2">
                      <div
                        className={`w-7 h-7 flex items-center justify-center text-xs font-heading font-bold transition-colors duration-300 ${
                          step >= s ? 'bg-[#e50914] text-white' : 'bg-[#1a1a1a] text-[#666]'
                        }`}
                      >
                        {s}
                      </div>
                      {s < 3 && (
                        <div className={`h-px flex-1 w-10 transition-colors duration-300 ${step > s ? 'bg-[#e50914]' : 'bg-[#1a1a1a]'}`} />
                      )}
                    </div>
                  ))}
                  <span className="text-[#666] font-condensed text-xs tracking-widest uppercase ml-auto">
                    Step {step} of 3
                  </span>
                </div>

                {/* Step 1 — Details */}
                {step === 1 && (
                  <Step1
                    form={form}
                    setForm={setForm}
                    errors={errors}
                    services={services}
                    onNext={next}
                  />
                )}

                {/* Step 2 — Date & Time */}
                {step === 2 && (
                  <Step2
                    form={form}
                    setForm={setForm}
                    errors={errors}
                    today={today}
                    timeSlots={timeSlots}
                    unavailableSlots={unavailableSlots}
                    onNext={next}
                    onBack={() => setStep(1)}
                  />
                )}

                {/* Step 3 — Confirm */}
                {step === 3 && (
                  <Step3
                    form={form}
                    onConfirm={confirm}
                    onBack={() => setStep(2)}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Step1({
  form, setForm, errors, services, onNext,
}: {
  form: any; setForm: any; errors: any; services: string[]; onNext: () => void
}) {
  return (
    <div className="space-y-5">
      <h3 className="font-heading text-xl font-bold text-white uppercase tracking-wide mb-6">
        Your Details
      </h3>
      <Field label="Full Name" error={errors.name}>
        <input
          type="text"
          placeholder="e.g. Marcus Thompson"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full bg-[#0a0a0a] border border-[#1a1a1a] focus:border-[#e50914] text-white font-body text-sm px-4 py-3 outline-none transition-colors duration-200 placeholder:text-[#444]"
        />
      </Field>
      <Field label="Phone Number" error={errors.phone}>
        <input
          type="tel"
          placeholder="e.g. 07700 900 123"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full bg-[#0a0a0a] border border-[#1a1a1a] focus:border-[#e50914] text-white font-body text-sm px-4 py-3 outline-none transition-colors duration-200 placeholder:text-[#444]"
        />
      </Field>
      <Field label="Service" error={errors.service}>
        <div className="relative">
          <select
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full bg-[#0a0a0a] border border-[#1a1a1a] focus:border-[#e50914] text-white font-body text-sm px-4 py-3 outline-none transition-colors duration-200 appearance-none cursor-pointer"
          >
            <option value="" disabled>Choose a service...</option>
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#666] pointer-events-none" />
        </div>
      </Field>
      <button
        onClick={onNext}
        className="w-full bg-[#e50914] hover:bg-[#b8070f] text-white font-heading font-semibold text-sm tracking-[0.2em] uppercase py-4 mt-4 transition-colors duration-200"
      >
        Next — Choose Time
      </button>
    </div>
  )
}

function Step2({
  form, setForm, errors, today, timeSlots, unavailableSlots, onNext, onBack,
}: {
  form: any; setForm: any; errors: any; today: string;
  timeSlots: string[]; unavailableSlots: string[]; onNext: () => void; onBack: () => void
}) {
  return (
    <div className="space-y-5">
      <h3 className="font-heading text-xl font-bold text-white uppercase tracking-wide mb-6">
        Pick Your Slot
      </h3>
      <Field label="Date" error={errors.date}>
        <input
          type="date"
          min={today}
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value, time: '' })}
          className="w-full bg-[#0a0a0a] border border-[#1a1a1a] focus:border-[#e50914] text-white font-body text-sm px-4 py-3 outline-none transition-colors duration-200"
        />
      </Field>

      {form.date && (
        <Field label="Available Times" error={errors.time}>
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 mt-1">
            {timeSlots.map((slot) => {
              const unavail = unavailableSlots.includes(slot)
              const selected = form.time === slot
              return (
                <button
                  key={slot}
                  disabled={unavail}
                  onClick={() => setForm({ ...form, time: slot })}
                  className={`py-2 text-xs font-condensed tracking-widest border transition-colors duration-200 ${
                    unavail
                      ? 'border-[#1a1a1a] text-[#333] cursor-not-allowed line-through'
                      : selected
                      ? 'bg-[#e50914] border-[#e50914] text-white'
                      : 'border-[#1a1a1a] text-[#b3b3b3] hover:border-[#e50914] hover:text-white'
                  }`}
                >
                  {slot}
                </button>
              )
            })}
          </div>
          <p className="text-[#444] text-xs font-condensed mt-2">Strikethrough = unavailable</p>
        </Field>
      )}

      <div className="flex gap-3 pt-2">
        <button
          onClick={onBack}
          className="flex-1 border border-[#333] hover:border-white text-[#b3b3b3] hover:text-white font-heading font-semibold text-sm tracking-[0.15em] uppercase py-3 transition-colors duration-200"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="flex-[2] bg-[#e50914] hover:bg-[#b8070f] text-white font-heading font-semibold text-sm tracking-[0.2em] uppercase py-3 transition-colors duration-200"
        >
          Review Booking
        </button>
      </div>
    </div>
  )
}

function Step3({ form, onConfirm, onBack }: { form: any; onConfirm: () => void; onBack: () => void }) {
  return (
    <div>
      <h3 className="font-heading text-xl font-bold text-white uppercase tracking-wide mb-6">
        Confirm Booking
      </h3>
      <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-6 space-y-4 mb-6">
        {[
          { label: 'Name', value: form.name },
          { label: 'Phone', value: form.phone },
          { label: 'Service', value: form.service },
          { label: 'Date', value: form.date },
          { label: 'Time', value: form.time },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between items-center border-b border-[#1a1a1a] pb-3 last:border-0 last:pb-0">
            <span className="text-[#666] font-condensed text-xs tracking-widest uppercase">{label}</span>
            <span className="text-white font-body text-sm">{value}</span>
          </div>
        ))}
      </div>
      <p className="text-[#666] text-xs font-condensed tracking-widest mb-6">
        We'll call you on {form.phone} to confirm your appointment.
      </p>
      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 border border-[#333] hover:border-white text-[#b3b3b3] hover:text-white font-heading font-semibold text-sm tracking-[0.15em] uppercase py-3 transition-colors duration-200"
        >
          Back
        </button>
        <button
          onClick={onConfirm}
          className="flex-[2] bg-[#e50914] hover:bg-[#b8070f] text-white font-heading font-semibold text-sm tracking-[0.2em] uppercase py-3 transition-colors duration-200"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  )
}

function ConfirmationCard({ form, onReset }: { form: any; onReset: () => void }) {
  return (
    <div className="bg-[#111] border border-[#e50914]/30 p-10 text-center">
      <div className="w-16 h-16 bg-[#e50914]/10 border border-[#e50914]/30 flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="text-[#e50914]" size={32} />
      </div>
      <h3 className="font-heading text-3xl font-bold text-white uppercase tracking-wide mb-2">
        You're Booked!
      </h3>
      <p className="text-[#b3b3b3] font-body text-sm mb-6">
        See you on <strong className="text-white">{form.date}</strong> at <strong className="text-white">{form.time}</strong>, {form.name.split(' ')[0]}.
      </p>
      <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-4 text-left mb-6">
        <div className="text-[#666] font-condensed text-xs tracking-widest uppercase mb-3">Booking Summary</div>
        <div className="text-white font-body text-sm">{form.service}</div>
        <div className="text-[#b3b3b3] font-body text-xs mt-1">18 Bilton Rd, Perivale, Greenford UB6 7DS</div>
      </div>
      <p className="text-[#666] text-xs font-condensed tracking-widest mb-6">
        We'll call <strong className="text-[#b3b3b3]">{form.phone}</strong> to confirm shortly.
      </p>
      <button
        onClick={onReset}
        className="text-[#e50914] font-condensed text-xs tracking-widest uppercase hover:underline"
      >
        Make another booking
      </button>
    </div>
  )
}

function Field({
  label, error, children,
}: {
  label: string; error?: string; children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-[#b3b3b3] font-condensed text-xs tracking-[0.3em] uppercase mb-2">
        {label}
      </label>
      {children}
      {error && (
        <p className="text-[#e50914] text-xs font-condensed mt-1">{error}</p>
      )}
    </div>
  )
}
