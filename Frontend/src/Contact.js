import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaHeadset, FaWhatsapp, FaLinkedin, FaFacebookF, FaInstagram, FaPaperPlane, FaCheckCircle, FaTimesCircle, FaSpinner, FaBolt, FaFileCsv, FaShieldAlt } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SOCIAL_LINKS, FACEBOOK_URL, INSTAGRAM_URL } from './config/socialLinks';
import { validateContactForm, buildContactMessage } from './utils/contactForm';
import { ChristmasSideStickers } from './User-Component/ChristmasSideStickers';

export default function Contact() {
    const navigate = useNavigate();
    const [status, setStatus] = useState('idle');
    const [message, setMessage] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validation = validateContactForm(formData);

        if (!validation.isValid) {
            setStatus('error');
            setMessage(validation.errors[0]);
            return;
        }

        setIsSubmitting(true);
        setStatus('idle');
        setMessage('');

        try {
            const apiBaseUrl = process.env.REACT_APP_API_URL || 'https://goyeorg-mije.onrender.com';
            const response = await fetch(`${apiBaseUrl}/api/contact/whatsapp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    loggedInEmail: localStorage.getItem("email") || "",
                    text: buildContactMessage(formData)
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data?.message || 'Unable to send your message right now.');
            }

            setStatus('success');
            setMessage('Your message has been sent successfully.');
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (error) {
            setStatus('error');
            setMessage(error.message || 'Unable to send your message right now.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-transparent pt-12 sm:pt-20 overflow-x-hidden relative">

            <style>{`
                @keyframes gyFloat { 0%,100% { transform: translateY(0) translateX(0); } 50% { transform: translateY(-24px) translateX(10px); } }
                @keyframes gyFloatSlow { 0%,100% { transform: translateY(0) translateX(0); } 50% { transform: translateY(20px) translateX(-14px); } }
                @keyframes gyGradientMove { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
                @keyframes gyPopIn { 0% { opacity: 0; transform: translateY(28px) scale(0.96); } 100% { opacity: 1; transform: translateY(0) scale(1); } }
                @keyframes gyShine { 0% { transform: translateX(-120%) skewX(-12deg); } 100% { transform: translateX(220%) skewX(-12deg); } }
                @keyframes gyRingPulse { 0% { transform: scale(0.7); opacity: 0.8; } 100% { transform: scale(2.1); opacity: 0; } }
                @keyframes gySnowDrift { 
                    0% { transform: translateY(-20px) translateX(0) rotate(0deg); opacity: 0; }
                    20% { opacity: 0.8; }
                    80% { opacity: 0.8; }
                    100% { transform: translateY(105vh) translateX(40px) rotate(360deg); opacity: 0; }
                }
                .gy-gradient-text { background-size: 200% auto; animation: gyGradientMove 6s ease-in-out infinite; }
                .gy-pop { opacity: 0; animation: gyPopIn 0.7s cubic-bezier(0.22,1,0.36,1) forwards; }
                .gy-shine-btn { position: relative; overflow: hidden; }
                .gy-shine-btn .gy-shine { position: absolute; top: 0; left: 0; width: 40%; height: 100%; background: linear-gradient(120deg, transparent, rgba(255,255,255,0.55), transparent); transform: translateX(-120%) skewX(-12deg); }
                .gy-shine-btn:hover .gy-shine { animation: gyShine 0.9s ease forwards; }
                .gy-tilt { transition: transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s ease; }
                .gy-tilt:hover { transform: translateY(-10px) scale(1.02); }
                .gy-ring { position: absolute; inset: 0; border-radius: 9999px; border: 2px solid #25D366; animation: gyRingPulse 2s ease-out infinite; }
                .gy-snow-flake {
                    position: fixed;
                    top: -30px;
                    pointer-events: none;
                    z-index: 5;
                    user-select: none;
                    animation-name: gySnowDrift;
                    animation-timing-function: linear;
                    animation-iteration-count: infinite;
                }
            `}</style>
            
            {/* Falling Snowflakes across Contact page */}
            {[
                { left: '7%', dur: '9s', delay: '0s', size: 'text-sm sm:text-base', opacity: 'opacity-40' },
                { left: '19%', dur: '12s', delay: '2s', size: 'text-xs sm:text-sm', opacity: 'opacity-30' },
                { left: '31%', dur: '8s', delay: '4s', size: 'text-base sm:text-lg', opacity: 'opacity-60' },
                { left: '46%', dur: '14s', delay: '1s', size: 'text-xs', opacity: 'opacity-25' },
                { left: '59%', dur: '10s', delay: '5s', size: 'text-sm sm:text-base', opacity: 'opacity-50' },
                { left: '71%', dur: '11s', delay: '3s', size: 'text-xs sm:text-sm', opacity: 'opacity-35' },
                { left: '83%', dur: '9s', delay: '6s', size: 'text-base sm:text-lg', opacity: 'opacity-55' },
                { left: '93%', dur: '13s', delay: '2s', size: 'text-xs', opacity: 'opacity-30' },
            ].map((snow, idx) => (
                <div
                    key={idx}
                    className={`gy-snow-flake text-white ${snow.size} ${snow.opacity}`}
                    style={{
                        left: snow.left,
                        animationDuration: snow.dur,
                        animationDelay: snow.delay
                    }}
                >
                    ❄
                </div>
            ))}

            {/* Animated Background Blobs */}
            <div className="absolute top-0 left-4 sm:left-20 w-40 h-40 sm:w-72 sm:h-72 bg-[#25D366] rounded-full mix-blend-screen filter blur-3xl opacity-[0.14]" style={{ animation: 'gyFloat 9s ease-in-out infinite' }}></div>
            <div className="absolute top-48 right-4 sm:right-20 w-48 h-48 sm:w-80 sm:h-80 bg-red-600 rounded-full mix-blend-screen filter blur-3xl opacity-[0.12]" style={{ animation: 'gyFloat 10s ease-in-out infinite', animationDelay: '1.5s' }}></div>
            <div className="absolute bottom-20 right-4 sm:right-20 w-48 h-48 sm:w-96 sm:h-96 bg-[#128C7E] rounded-full mix-blend-screen filter blur-3xl opacity-[0.16]" style={{ animation: 'gyFloatSlow 11s ease-in-out infinite', animationDelay: '2s' }}></div>

            {/* Cute Die-Cut Christmas Stickers Staggered Along Left & Right Side Space */}
            <ChristmasSideStickers variant="contact" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                
                {/* Hero Section */}
                <div className="text-center mb-10 sm:mb-16 animate-fade-in-up px-2">
                    <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold text-white mb-4 sm:mb-6 tracking-tight break-words relative inline-block">
                        Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25D366] via-rose-400 to-[#25D366] gy-gradient-text">Connect.</span>
                    </h1>
                    <p className="text-base sm:text-lg md:text-2xl text-white/60 max-w-3xl mx-auto font-medium">
                        We're here to help you scale your business. Reach out to us for support, sales, or just to say hello!
                    </p>
                </div>

                {/* Contact Info Cards (Santa's Cozy Winter Post Office) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 mb-12 sm:mb-20">
                    
                    {/* Email Card (Shape: Organic Diagonal Cut | Color: Pine Mint Frost) */}
                    <div className="gy-pop gy-tilt group relative bg-gradient-to-br from-[#0c3f2d]/95 via-[#072a1e]/90 to-[#031710]/95 border-2 border-emerald-500/40 rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-2xl rounded-bl-2xl p-6 sm:p-8 shadow-[0_20px_45px_rgba(0,0,0,0.5)] hover:shadow-[0_25px_50px_rgba(16,185,129,0.35)] hover:border-emerald-300 transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center overflow-hidden" style={{ animationDelay: '0ms' }}>
                        {/* Top Snow Cap */}
                        <div className="absolute -top-0.5 left-0 right-0 h-5 pointer-events-none z-20 overflow-hidden rounded-tl-[3.5rem]">
                            <svg viewBox="0 0 500 35" preserveAspectRatio="none" className="w-full h-full fill-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)] opacity-95">
                                <path d="M0,0 L500,0 L500,10 Q470,25 440,12 Q400,28 365,14 Q325,26 285,12 Q245,30 205,14 Q165,27 125,11 Q85,28 45,12 Q20,24 0,9 Z" />
                            </svg>
                        </div>
                        {/* Holly Berries */}
                        <div className="absolute top-2.5 right-4 z-20 flex items-center select-none pointer-events-none">
                            <span className="text-xs">🌿</span>
                            <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)] -ml-0.5"></span>
                            <span className="text-xs ml-1">✉️</span>
                        </div>

                        <div className="relative inline-block mb-4 sm:mb-6 mt-3">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 rounded-full flex items-center justify-center text-3xl sm:text-4xl shadow-lg backdrop-blur-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                                <FaEnvelope />
                            </div>
                            <span className="absolute -top-2 -right-1 text-base select-none animate-bounce" style={{ animationDuration: '3s' }}>
                                🎅
                            </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black text-white mb-2 group-hover:text-emerald-300 transition-colors">Email Us</h3>
                        <p className="text-white/60 mb-4 text-sm sm:text-base">Our friendly team is here to help.</p>
                        <p className="text-lg sm:text-xl font-bold text-[#25D366] break-words">support@goye.in</p>

                        <div className="absolute bottom-0 left-0 right-0 h-2.5 bg-gradient-to-t from-white/20 to-transparent pointer-events-none"></div>
                    </div>

                    {/* Phone Card (Shape: Arched Royal Dome | Color: Velvet Crimson Ruby) */}
                    <div className="gy-pop gy-tilt group relative bg-gradient-to-br from-[#4d0c15]/95 via-[#36070e]/90 to-[#1e0307]/95 border-2 border-rose-500/40 rounded-t-[3.5rem] rounded-b-2xl p-6 sm:p-8 shadow-[0_20px_45px_rgba(0,0,0,0.5)] hover:shadow-[0_25px_50px_rgba(244,63,94,0.35)] hover:border-rose-400 transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center overflow-hidden" style={{ animationDelay: '120ms' }}>
                        {/* Top Snow Cap */}
                        <div className="absolute -top-0.5 left-0 right-0 h-5 pointer-events-none z-20 overflow-hidden rounded-t-[3.5rem]">
                            <svg viewBox="0 0 500 35" preserveAspectRatio="none" className="w-full h-full fill-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)] opacity-95">
                                <path d="M0,0 L500,0 L500,10 Q470,25 440,12 Q400,28 365,14 Q325,26 285,12 Q245,30 205,14 Q165,27 125,11 Q85,28 45,12 Q20,24 0,9 Z" />
                            </svg>
                        </div>
                        {/* Holly Berries */}
                        <div className="absolute top-2.5 right-4 z-20 flex items-center select-none pointer-events-none">
                            <span className="text-xs">🌿</span>
                            <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)] -ml-0.5"></span>
                            <span className="text-xs ml-1">📞</span>
                        </div>

                        <div className="relative inline-block mb-4 sm:mb-6 mt-3">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-rose-500/20 text-rose-300 border border-rose-400/40 rounded-full flex items-center justify-center text-3xl sm:text-4xl shadow-lg backdrop-blur-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                                <FaPhoneAlt />
                            </div>
                            <span className="absolute -top-2 -right-1 text-base select-none animate-bounce" style={{ animationDuration: '3.2s' }}>
                                🎅
                            </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black text-white mb-2 group-hover:text-rose-300 transition-colors">Call Us</h3>
                        <p className="text-white/60 mb-4 text-sm sm:text-base">24×7 Customer Support</p>
                        <div className="flex flex-col gap-1">
                            <p className="text-lg sm:text-xl font-bold text-rose-300 break-words">+91 99430 42369</p>
                            <p className="text-lg sm:text-xl font-bold text-rose-300 break-words">+91 81480 42369</p>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 h-2.5 bg-gradient-to-t from-white/20 to-transparent pointer-events-none"></div>
                    </div>

                    {/* Support Card (Shape: Inverted Organic Diagonal Cut | Color: Midnight Sapphire / Starry Teal) */}
                    <div className="gy-pop gy-tilt group relative bg-gradient-to-br from-[#092938]/95 via-[#051a24]/90 to-[#020d12]/95 border-2 border-cyan-400/40 rounded-tr-[3.5rem] rounded-bl-[3.5rem] rounded-tl-2xl rounded-br-2xl p-6 sm:p-8 shadow-[0_20px_45px_rgba(0,0,0,0.5)] hover:shadow-[0_25px_50px_rgba(6,182,212,0.35)] hover:border-cyan-300 transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center overflow-hidden" style={{ animationDelay: '240ms' }}>
                        {/* Top Snow Cap */}
                        <div className="absolute -top-0.5 left-0 right-0 h-5 pointer-events-none z-20 overflow-hidden rounded-tr-[3.5rem]">
                            <svg viewBox="0 0 500 35" preserveAspectRatio="none" className="w-full h-full fill-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)] opacity-95">
                                <path d="M0,0 L500,0 L500,10 Q470,25 440,12 Q400,28 365,14 Q325,26 285,12 Q245,30 205,14 Q165,27 125,11 Q85,28 45,12 Q20,24 0,9 Z" />
                            </svg>
                        </div>
                        {/* Holly Berries */}
                        <div className="absolute top-2.5 right-4 z-20 flex items-center select-none pointer-events-none">
                            <span className="text-xs">🌿</span>
                            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)] -ml-0.5"></span>
                            <span className="text-xs ml-1">🎧</span>
                        </div>

                        <div className="relative inline-block mb-4 sm:mb-6 mt-3">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 rounded-full flex items-center justify-center text-3xl sm:text-4xl shadow-lg backdrop-blur-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                                <FaHeadset />
                            </div>
                            <span className="absolute -top-2 -right-1 text-base select-none animate-bounce" style={{ animationDuration: '2.8s' }}>
                                ⭐
                            </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black text-white mb-2 group-hover:text-cyan-300 transition-colors">Get Support</h3>
                        <p className="text-white/60 mb-4 text-sm sm:text-base">We're here whenever you need help.</p>
                        <p className="text-lg sm:text-xl font-bold text-cyan-400 break-words">24/7 Assistance</p>

                        <div className="absolute bottom-0 left-0 right-0 h-2.5 bg-gradient-to-t from-white/20 to-transparent pointer-events-none"></div>
                    </div>

                </div>

                {/* Premium Contact Form Section (Cozy Winter Post Office Form) */}
                <div className="gy-pop max-w-4xl mx-auto bg-white/[0.04] backdrop-blur-2xl rounded-[1.5rem] sm:rounded-[3rem] shadow-2xl p-5 sm:p-10 md:p-16 border border-emerald-500/30 relative overflow-hidden" style={{ animationDelay: '150ms' }}>
                    
                    {/* Top Snow Cap on Form Container */}
                    <div className="absolute -top-0.5 left-0 right-0 h-5 pointer-events-none z-20 overflow-hidden">
                        <svg viewBox="0 0 500 35" preserveAspectRatio="none" className="w-full h-full fill-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)] opacity-90">
                            <path d="M0,0 L500,0 L500,10 Q470,25 440,12 Q400,28 365,14 Q325,26 285,12 Q245,30 205,14 Q165,27 125,11 Q85,28 45,12 Q20,24 0,9 Z" />
                        </svg>
                    </div>

                    {/* Decorative element inside form */}
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#25D366] rounded-full mix-blend-screen filter blur-3xl opacity-[0.14]" style={{ animation: 'gyFloat 8s ease-in-out infinite' }}></div>
                    <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-rose-600 rounded-full mix-blend-screen filter blur-3xl opacity-[0.12]" style={{ animation: 'gyFloatSlow 9s ease-in-out infinite' }}></div>

                    <div className="text-center mb-8 sm:mb-12">
                        <div className="inline-flex items-center gap-1.5 text-xs text-emerald-300 font-bold uppercase tracking-wider mb-2">
                            <span>📮</span> Winter Helpdesk Mailbox
                        </div>
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3 sm:mb-4">Send us a Message</h2>
                        <p className="text-sm sm:text-base text-white/60">Fill out the form below and we'll get back to you shortly.</p>
                    </div>
                    
                    {status === 'success' ? (
                        <div className="flex flex-col items-center justify-center py-10 animate-fade-in-up text-center px-2">
                            <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-6 flex items-center justify-center">
                                <span className="gy-ring" style={{ animationDelay: '0s' }}></span>
                                <span className="gy-ring" style={{ animationDelay: '0.5s' }}></span>
                                <span className="gy-ring" style={{ animationDelay: '1s' }}></span>
                                <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-[#25D366]/10 text-[#25D366] rounded-full flex items-center justify-center text-4xl sm:text-5xl shadow-inner animate-bounce">
                                    <FaCheckCircle />
                                </div>
                            </div>
                            <h4 className="text-2xl sm:text-3xl font-bold text-white">Message Sent Successfully!</h4>
                            <p className="text-white/50 mt-3 text-base sm:text-lg">Thank you for reaching out. We'll be in touch soon.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8 relative z-10">
                            {message && (
                                <div className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm ${status === 'error' ? 'border-red-400/40 bg-red-500/10 text-red-200' : 'border-[#25D366]/30 bg-[#25D366]/10 text-[#d9ffe7]'}`}>
                                    {status === 'error' ? <FaTimesCircle className="mt-0.5" /> : <FaCheckCircle className="mt-0.5" />}
                                    <span>{message}</span>
                                </div>
                            )}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                                <div>
                                    <label className="block text-sm font-bold text-white/80 mb-2 sm:mb-3 ml-1 sm:ml-2">Full Name</label>
                                    <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" className="w-full px-4 py-3 sm:px-6 sm:py-4 rounded-2xl border-2 border-white/10 focus:outline-none focus:ring-4 focus:ring-[#25D366]/20 focus:border-[#25D366] transition-all duration-300 focus:scale-[1.01] bg-white/5 text-white placeholder-white/30 shadow-sm hover:shadow-md" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white/80 mb-2 sm:mb-3 ml-1 sm:ml-2">Email Address</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@company.com" className="w-full px-4 py-3 sm:px-6 sm:py-4 rounded-2xl border-2 border-white/10 focus:outline-none focus:ring-4 focus:ring-[#25D366]/20 focus:border-[#25D366] transition-all duration-300 focus:scale-[1.01] bg-white/5 text-white placeholder-white/30 shadow-sm hover:shadow-md" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-white/80 mb-2 sm:mb-3 ml-1 sm:ml-2">From WhatsApp Number</label>
                                    <input type="text" readOnly value={localStorage.getItem("phone") || "Not Logged In"} className="w-full px-4 py-3 sm:px-6 sm:py-4 rounded-2xl border-2 border-white/10 bg-white/5 text-white/60 cursor-not-allowed shadow-sm focus:outline-none" />
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-bold text-white/80 mb-2 sm:mb-3 ml-1 sm:ml-2">How can we help?</label>
                                <input type="text" name="subject" value={formData.subject} onChange={handleChange} required placeholder="Subject of your message" className="w-full px-4 py-3 sm:px-6 sm:py-4 rounded-2xl border-2 border-white/10 focus:outline-none focus:ring-4 focus:ring-[#25D366]/20 focus:border-[#25D366] transition-all duration-300 focus:scale-[1.01] bg-white/5 text-white placeholder-white/30 shadow-sm hover:shadow-md" />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-white/80 mb-2 sm:mb-3 ml-1 sm:ml-2">Your Message</label>
                                <textarea name="message" value={formData.message} onChange={handleChange} required rows="5" placeholder="Tell us more about your query..." className="w-full px-4 py-3 sm:px-6 sm:py-4 rounded-2xl border-2 border-white/10 focus:outline-none focus:ring-4 focus:ring-[#25D366]/20 focus:border-[#25D366] transition-all duration-300 focus:scale-[1.01] bg-white/5 text-white placeholder-white/30 shadow-sm hover:shadow-md resize-none"></textarea>
                            </div>

                            <div className="flex justify-center pt-2 sm:pt-4">
                                <button type="submit" disabled={isSubmitting} className="gy-shine-btn flex items-center justify-center gap-3 w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 text-white font-bold text-base sm:text-lg rounded-full shadow-[0_10px_20px_rgba(37,211,102,0.3)] hover:shadow-[0_20px_40px_rgba(37,211,102,0.4)] hover:-translate-y-2 transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-70" style={{ backgroundColor: "#25D366" }}>
                                    <span className="gy-shine"></span>
                                    {isSubmitting ? <FaSpinner className="animate-spin" /> : <FaPaperPlane />}
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </div>
                        </form>
                    )}

                    {/* Social Icons at the bottom */}
                    <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10 flex justify-center gap-4 sm:gap-6 flex-wrap">
                        <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className="w-11 h-11 sm:w-12 sm:h-12 bg-white/5 rounded-full flex items-center justify-center text-lg sm:text-xl text-white/50 hover:bg-[#25D366] hover:text-white transition-all duration-300 hover:-translate-y-2 hover:rotate-6 shadow-sm"><FaWhatsapp /></a>
                        <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Visit our LinkedIn profile" className="w-11 h-11 sm:w-12 sm:h-12 bg-white/5 rounded-full flex items-center justify-center text-lg sm:text-xl text-white/50 hover:bg-[#25D366] hover:text-white transition-all duration-300 hover:-translate-y-2 hover:rotate-6 shadow-sm"><FaLinkedin /></a>
                        <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" aria-label="Visit our X profile" className="w-11 h-11 sm:w-12 sm:h-12 bg-white/5 rounded-full flex items-center justify-center text-lg sm:text-xl text-white/50 hover:bg-[#25D366] hover:text-white transition-all duration-300 hover:-translate-y-2 hover:rotate-6 shadow-sm"><FaXTwitter /></a>
                        <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Visit our Facebook profile" className="w-11 h-11 sm:w-12 sm:h-12 bg-white/5 rounded-full flex items-center justify-center text-lg sm:text-xl text-white/50 hover:bg-[#25D366] hover:text-white transition-all duration-300 hover:-translate-y-2 hover:rotate-6 shadow-sm"><FaFacebookF /></a>
                        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Visit our Instagram profile" className="w-11 h-11 sm:w-12 sm:h-12 bg-white/5 rounded-full flex items-center justify-center text-lg sm:text-xl text-white/50 hover:bg-[#25D366] hover:text-white transition-all duration-300 hover:-translate-y-2 hover:rotate-6 shadow-sm"><FaInstagram /></a>
                    </div>

                </div>
            </div>

            {/* ================= FOOTER ================= */}
            <footer className="relative z-20 w-full bg-[#0B1110]/95 mt-16 sm:mt-20 border-t border-white/10 backdrop-blur-xl">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#25D366]/50 to-transparent"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 sm:gap-8 mb-10 sm:mb-14">

                        {/* Brand */}
                        <div className="sm:col-span-2 md:col-span-2">
                            <div className="flex items-center gap-2.5 mb-4">
                                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#25D366] to-[#128C7E] flex items-center justify-center shadow-[0_4px_14px_rgba(37,211,102,0.3)]">
                                    <FaWhatsapp className="text-white text-lg" />
                                </div>
                                <p className="gy-display text-white font-bold text-lg tracking-tight">Goye <span className="text-[#25D366]">Broadcast</span></p>
                            </div>
                            <p className="text-sm text-white/50 leading-relaxed max-w-sm mb-5">
                                Connect your WhatsApp and reach your entire audience with personalized bulk messages &mdash; no coding, no hassle.
                            </p>
                            <div className="flex items-center gap-2 text-xs font-semibold text-white/40">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse"></div>
                                Secure, encrypted sessions
                            </div>
                        </div>

                        {/* Navigate */}
                        <div>
                            <p className="text-white text-sm font-bold tracking-wide uppercase mb-4">Navigate</p>
                            <ul className="space-y-3">
                                <li><a href="/" className="text-sm text-white/50 hover:text-[#25D366] transition-colors">Home</a></li>
                                <li><a href="/about" className="text-sm text-white/50 hover:text-[#25D366] transition-colors">About</a></li>
                                <li><a href="/contact" className="text-sm text-white/50 hover:text-[#25D366] transition-colors">Contact</a></li>
                            </ul>
                        </div>

                        {/* Capabilities */}
                        <div>
                            <p className="text-white text-sm font-bold tracking-wide uppercase mb-4">Capabilities</p>
                            <ul className="space-y-3">
                                <li className="text-sm text-white/50 flex items-center gap-2"><FaBolt className="text-[#25D366] text-xs shrink-0" /> Bulk Sending</li>
                                <li className="text-sm text-white/50 flex items-center gap-2"><FaFileCsv className="text-[#25D366] text-xs shrink-0" /> Easy Import</li>
                                <li className="text-sm text-white/50 flex items-center gap-2"><FaShieldAlt className="text-[#25D366] text-xs shrink-0" /> Secure Sessions</li>
                            </ul>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <p className="text-xs text-white/35 text-center sm:text-left">&copy; {new Date().getFullYear()} Goye Broadcast. All rights reserved.</p>
                        <p className="text-xs text-white/25 text-center sm:text-right">WhatsApp is a trademark of Meta Platforms, Inc. Goye Broadcast is an independent tool and is not affiliated with WhatsApp.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}