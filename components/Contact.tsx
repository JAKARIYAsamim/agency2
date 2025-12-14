import React, { useState } from 'react';
import Reveal from './Reveal';
import Spline from '@splinetool/react-spline';

const InputGroup: React.FC<{ label: string; type?: string; placeholder?: string; }> = ({ label, type = "text", placeholder }) => (
  <div className="flex flex-col gap-2 group">
    <label className="font-mono text-xs uppercase tracking-widest text-gray-500 group-focus-within:text-brand-lime transition-colors">{label}</label>
    <input 
      type={type} 
      placeholder={placeholder}
      className="w-full bg-transparent border-b border-gray-800 py-4 text-xl md:text-2xl text-white placeholder-gray-800 focus:border-brand-lime focus:outline-none transition-all"
    />
  </div>
);

const BookingWidget: React.FC = () => {
    const [step, setStep] = useState<'date' | 'time' | 'details' | 'success'>('date');
    
    // Calendar State
    const [viewDate, setViewDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    
    const [details, setDetails] = useState({ name: '', email: '', topic: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const timeSlots = [
        "09:00 AM", "10:00 AM", "11:30 AM", 
        "01:00 PM", "02:30 PM", "04:00 PM", "05:30 PM"
    ];

    // Calendar Helpers
    const getDaysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    const getFirstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

    const changeMonth = (offset: number) => {
        const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1);
        setViewDate(newDate);
    };

    const handleDateSelect = (day: number) => {
        const date = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
        setSelectedDate(date);
        setStep('time');
    };

    const handleTimeSelect = (time: string) => {
        setSelectedTime(time);
        setStep('details');
    };

    const handleBooking = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        // Simulate API network request
        setTimeout(() => {
            setIsSubmitting(false);
            setStep('success');
        }, 1500);
    };

    const reset = () => {
        setStep('date');
        setSelectedDate(null);
        setSelectedTime(null);
        setDetails({ name: '', email: '', topic: '' });
        setViewDate(new Date());
    };

    const formatDate = (date: Date | null) => {
        if (!date) return '';
        return `${monthNames[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
    };

    return (
        <div className="bg-[#111]/80 backdrop-blur-md min-h-[600px] p-8 md:p-10 border border-white/10 relative overflow-hidden flex flex-col group transition-colors duration-500 hover:border-white/20">
            
            {/* Progress / Navigation Header */}
            <div className="flex items-center justify-between mb-8 relative z-10 h-8">
                 {step !== 'date' && step !== 'success' && (
                     <button 
                        onClick={() => setStep(step === 'details' ? 'time' : 'date')} 
                        className="text-gray-500 hover:text-brand-lime transition-colors text-xs font-mono uppercase tracking-widest flex items-center gap-2"
                     >
                         <span>← Back</span>
                     </button>
                 )}
                 {step === 'success' && <div />} 
                 
                 <div className="flex gap-2 ml-auto">
                     {['date', 'time', 'details', 'success'].map((s, i) => {
                         const stepIndex = ['date', 'time', 'details', 'success'].indexOf(step);
                         return (
                             <div key={s} className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                 stepIndex >= i ? 'bg-brand-lime scale-110' : 'bg-gray-800'
                             }`} />
                         );
                     })}
                 </div>
            </div>

            {/* Step Content */}
            <div className="flex-grow relative z-10 flex flex-col">
                
                {step === 'date' && (
                    <div className="animate-fade-in flex flex-col h-full">
                        <div className="mb-6 flex justify-between items-end">
                            <div>
                                <h3 className="text-3xl font-serif italic text-white mb-2">Pick a Date</h3>
                                <p className="text-gray-500 text-sm font-mono uppercase tracking-wide">
                                    {monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => changeMonth(-1)} className="w-8 h-8 flex items-center justify-center border border-white/20 hover:bg-white hover:text-black hover:border-white transition-all rounded-sm text-lg leading-none pb-1">
                                    ‹
                                </button>
                                <button onClick={() => changeMonth(1)} className="w-8 h-8 flex items-center justify-center border border-white/20 hover:bg-white hover:text-black hover:border-white transition-all rounded-sm text-lg leading-none pb-1">
                                    ›
                                </button>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-7 gap-2 mb-2">
                            {['S','M','T','W','T','F','S'].map(d => (
                                <span key={d} className="text-center text-[10px] text-gray-600 font-mono font-bold">{d}</span>
                            ))}
                        </div>
                        
                        <div className="grid grid-cols-7 gap-2">
                            {/* Empty cells for start of month */}
                            {Array.from({ length: getFirstDayOfMonth(viewDate) }).map((_, i) => <div key={`empty-${i}`} />)}
                            
                            {/* Days */}
                            {Array.from({ length: getDaysInMonth(viewDate) }, (_, i) => i + 1).map(day => {
                                const isSelected = selectedDate?.getDate() === day && selectedDate?.getMonth() === viewDate.getMonth() && selectedDate?.getFullYear() === viewDate.getFullYear();
                                const isToday = new Date().getDate() === day && new Date().getMonth() === viewDate.getMonth() && new Date().getFullYear() === viewDate.getFullYear();
                                
                                return (
                                    <button 
                                        key={day}
                                        onClick={() => handleDateSelect(day)}
                                        className={`aspect-square flex items-center justify-center text-sm rounded-sm transition-all duration-200 border relative
                                            ${isSelected
                                                ? 'bg-brand-lime border-brand-lime text-black font-bold' 
                                                : isToday 
                                                    ? 'border-brand-lime/50 text-white'
                                                    : 'border-transparent text-gray-300 hover:border-white/20 hover:bg-white/5'
                                            }`}
                                    >
                                        {day}
                                        {isToday && !isSelected && <div className="absolute bottom-1 w-1 h-1 bg-brand-lime rounded-full"></div>}
                                    </button>
                                );
                            })}
                        </div>
                        
                        <div className="mt-auto pt-6 flex items-center gap-2 text-[10px] text-gray-600 font-mono uppercase">
                             <div className="w-2 h-2 rounded-full bg-brand-lime"></div>
                             Selected
                             <div className="w-2 h-2 rounded-full border border-brand-lime/50 ml-4"></div>
                             Today
                        </div>
                    </div>
                )}

                {step === 'time' && (
                    <div className="animate-fade-in flex flex-col h-full">
                        <div className="mb-6">
                            <h3 className="text-3xl font-serif italic text-white mb-2">Pick a Time</h3>
                            <p className="text-gray-500 text-sm font-mono uppercase tracking-wide">
                                {formatDate(selectedDate)} (EST)
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 overflow-y-auto pr-2 custom-scrollbar">
                            {timeSlots.map(time => (
                                <button 
                                    key={time} 
                                    onClick={() => handleTimeSelect(time)}
                                    className="py-4 px-4 border border-white/10 bg-white/5 rounded-sm text-sm font-mono text-left hover:border-brand-lime hover:text-brand-lime hover:bg-brand-lime/5 transition-all group"
                                >
                                    <span className="group-hover:translate-x-1 transition-transform inline-block">{time}</span>
                                </button>
                            ))}
                        </div>
                        <p className="mt-auto pt-4 text-xs text-gray-600 text-center">
                            All times are in your local timezone.
                        </p>
                    </div>
                )}

                {step === 'details' && (
                    <form onSubmit={handleBooking} className="animate-fade-in flex flex-col h-full">
                        <div className="mb-6">
                            <h3 className="text-3xl font-serif italic text-white mb-2">Final Details</h3>
                            <p className="text-gray-500 text-sm font-mono uppercase tracking-wide">
                                {formatDate(selectedDate)} @ {selectedTime}
                            </p>
                        </div>
                        
                        <div className="flex flex-col gap-4 mb-6">
                            <div className="group">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500 mb-1 block group-focus-within:text-brand-lime">Full Name</label>
                                <input 
                                    required 
                                    value={details.name}
                                    onChange={e => setDetails({...details, name: e.target.value})}
                                    className="w-full bg-white/5 border-b border-white/20 py-3 text-white focus:border-brand-lime focus:bg-white/10 focus:outline-none transition-all"
                                    placeholder="Enter your name"
                                />
                            </div>
                            <div className="group">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500 mb-1 block group-focus-within:text-brand-lime">Email Address</label>
                                <input 
                                    required 
                                    type="email"
                                    value={details.email}
                                    onChange={e => setDetails({...details, email: e.target.value})}
                                    className="w-full bg-white/5 border-b border-white/20 py-3 text-white focus:border-brand-lime focus:bg-white/10 focus:outline-none transition-all"
                                    placeholder="name@company.com"
                                />
                            </div>
                            <div className="group">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500 mb-1 block group-focus-within:text-brand-lime">Meeting Topic</label>
                                <textarea 
                                    value={details.topic}
                                    onChange={e => setDetails({...details, topic: e.target.value})}
                                    className="w-full bg-white/5 border-b border-white/20 py-3 text-white focus:border-brand-lime focus:bg-white/10 focus:outline-none transition-all resize-none h-20"
                                    placeholder="What are we discussing?"
                                />
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="w-full py-4 bg-brand-lime text-black font-bold uppercase tracking-widest hover:bg-white transition-all mt-auto flex items-center justify-center gap-2"
                        >
                            {isSubmitting ? (
                                <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                <span>Confirm Booking</span>
                            )}
                        </button>
                    </form>
                )}

                {step === 'success' && (
                     <div className="animate-fade-in flex flex-col items-center justify-center h-full text-center">
                        <div className="w-20 h-20 rounded-full border border-brand-lime text-brand-lime flex items-center justify-center mb-6 animate-pop-in">
                             <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                 <path d="M20 6L9 17L4 12" />
                             </svg>
                        </div>
                        <h3 className="text-3xl font-serif italic text-white mb-4">You're on the list.</h3>
                        <p className="text-gray-400 mb-8 max-w-xs leading-relaxed">
                            A calendar invitation has been sent to <span className="text-white border-b border-gray-700">{details.email}</span>. We look forward to chatting.
                        </p>
                        <button onClick={reset} className="px-6 py-3 border border-white/20 hover:bg-white hover:text-black hover:border-white transition-colors text-xs font-mono uppercase tracking-widest">
                            Book Another Time
                        </button>
                     </div>
                )}

            </div>
            
            {/* Ambient Background Effects */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-brand-lime/5 blur-[60px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/5 blur-[60px] rounded-full pointer-events-none"></div>
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        </div>
    )
}

const Contact: React.FC = () => {
    return (
        <section id="contact" className="bg-[#050505] text-white py-24 md:py-32 px-4 md:px-8 relative z-20 border-t border-white/10 overflow-hidden">
             
             {/* Spline Background Scene */}
             {/* pointer-events-none added to prevent scroll hijacking */}
             <div className="absolute inset-0 z-0 pointer-events-none">
                {/* We use a div to contain the spline to ensure it sits correctly in the background stack */}
                {/* Increased opacity to 100% and added scale for zoom effect */}
                <div className="w-full h-full opacity-100 scale-125 origin-center transform">
                    <Spline scene="https://prod.spline.design/hRpvan7uFoRCGfcT/scene.splinecode" />
                </div>
                {/* Reduced gradient opacity (via 40%) to make the spline more visible */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"></div>
             </div>

             <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 relative z-10">
                
                {/* Left: Form */}
                <Reveal>
                    <div className="flex flex-col gap-12 backdrop-blur-sm p-4 rounded-xl">
                        <div>
                            <div className="inline-block px-3 py-1 border border-brand-lime text-brand-lime rounded-full mb-6 bg-black/50 backdrop-blur-md">
                                <span className="font-mono text-xs uppercase tracking-widest">Inquiries</span>
                            </div>
                            <h2 className="text-6xl md:text-8xl font-medium tracking-tight leading-none mb-6 drop-shadow-2xl">
                                Start the<br/>Conversation.
                            </h2>
                        </div>

                        <form className="flex flex-col gap-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <InputGroup label="Name" placeholder="John Doe" />
                                <InputGroup label="Email" placeholder="john@company.com" type="email" />
                            </div>
                            <InputGroup label="Company" placeholder="Brand Inc." />
                            
                            <div className="flex flex-col gap-4 mt-4">
                                <label className="font-mono text-xs uppercase tracking-widest text-gray-500">Project Budget (USD)</label>
                                <div className="flex flex-wrap gap-3">
                                    {['< 20k', '20k-50k', '50k-100k', '> 100k'].map(b => (
                                        <label key={b} className="cursor-pointer group">
                                            <input type="radio" name="budget" className="peer sr-only" />
                                            <span className="px-6 py-3 border border-white/20 text-gray-400 inline-block hover:border-white/50 peer-checked:bg-white peer-checked:text-black peer-checked:border-white transition-all bg-black/40 backdrop-blur-sm">
                                                {b}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 mt-4 group">
                                <label className="font-mono text-xs uppercase tracking-widest text-gray-500 group-focus-within:text-brand-lime transition-colors">Message</label>
                                <textarea rows={4} className="w-full bg-transparent border-b border-gray-800 py-4 text-xl text-white placeholder-gray-800 focus:border-brand-lime focus:outline-none resize-none transition-all" placeholder="Tell us about the project..."></textarea>
                            </div>

                            <button className="self-start px-12 py-5 bg-white text-black font-bold uppercase tracking-widest hover:bg-brand-lime transition-colors mt-8 relative overflow-hidden group">
                                <span className="relative z-10">Send Proposal</span>
                                <div className="absolute inset-0 bg-brand-lime transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div>
                            </button>
                        </form>
                    </div>
                </Reveal>

                {/* Right: Sticky Booking */}
                <Reveal delay={200}>
                    <div className="lg:sticky lg:top-32 h-fit flex flex-col gap-12">
                        {/* Decorative Text */}
                        <div className="hidden lg:block pl-8 border-l border-white/10">
                            <p className="font-serif italic text-3xl text-gray-400 leading-snug drop-shadow-md">
                                "The best time to plant a tree was 20 years ago. The second best time is <span className="text-white">now</span>."
                            </p>
                        </div>

                        <BookingWidget />

                        {/* Contact Details */}
                        <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8 bg-black/20 backdrop-blur-sm p-4 rounded-b-xl">
                            <div>
                                <span className="font-mono text-xs text-gray-500 uppercase block mb-2">General</span>
                                <a href="mailto:hello@pixelpop.agency" className="text-lg hover:text-brand-lime transition-colors">hello@pixelpop.agency</a>
                            </div>
                            <div>
                                <span className="font-mono text-xs text-gray-500 uppercase block mb-2">Careers</span>
                                <a href="mailto:work@pixelpop.agency" className="text-lg hover:text-brand-lime transition-colors">work@pixelpop.agency</a>
                            </div>
                        </div>
                    </div>
                </Reveal>

             </div>
        </section>
    )
}

export default Contact;