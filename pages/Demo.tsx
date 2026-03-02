
import React, { useState } from 'react';
import Booking from './Booking';
import {
    Smartphone,
    Monitor,
    Tablet,
    Sparkles,
    Zap,
    ShieldCheck,
    ArrowRight,
    MousePointer2,
    Layers,
    Map
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Demo: React.FC = () => {
    const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

    const getDeviceStyles = () => {
        switch (viewMode) {
            case 'mobile': return 'max-w-[375px] h-[667px] border-[12px] border-slate-900 rounded-[3rem]';
            case 'tablet': return 'max-w-[768px] h-[1024px] border-[16px] border-slate-900 rounded-[3rem]';
            default: return 'w-full h-full border-t-[32px] border-x-[8px] border-b-[8px] border-slate-800 rounded-t-3xl';
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            {/* ── HEADER ── */}
            <header className="bg-white border-b border-slate-200 py-6 px-4 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <div className="p-1.5 bg-lawn-100 rounded-lg text-lawn-600">
                                <Sparkles size={18} />
                            </div>
                            <h1 className="text-xl font-black text-slate-900 tracking-tight">Interactive <span className="text-lawn-600">Quote Demo</span></h1>
                        </div>
                        <p className="text-sm text-slate-500 font-medium">Experience exactly what your customers see when they book through JobMow.</p>
                    </div>

                    <div className="flex items-center gap-4 bg-slate-100 p-1 rounded-2xl border border-slate-200 shadow-inner">
                        <button
                            onClick={() => setViewMode('desktop')}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black transition-all ${viewMode === 'desktop' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <Monitor size={16} /> Desktop
                        </button>
                        <button
                            onClick={() => setViewMode('tablet')}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black transition-all ${viewMode === 'tablet' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <Tablet size={16} /> Tablet
                        </button>
                        <button
                            onClick={() => setViewMode('mobile')}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black transition-all ${viewMode === 'mobile' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <Smartphone size={16} /> Mobile
                        </button>
                    </div>

                    <div className="hidden lg:flex items-center gap-4">
                        <Link to="/login?isLogin=false" className="bg-slate-900 text-white px-6 py-3 rounded-xl font-black text-sm hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-slate-200">
                            Get This For Your Website
                        </Link>
                    </div>
                </div>
            </header>

            <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 grid lg:grid-cols-12 gap-12 items-start">
                {/* ── LEFT: INTERACTIVE SANDBOX ── */}
                <div className="lg:col-span-8 flex flex-col items-center">
                    {/* Device Mockup Wrapper */}
                    <div className="w-full relative">
                        {/* Highlights/Callouts (Only for Desktop view) */}
                        {viewMode === 'desktop' && (
                            <>
                                <div className="absolute -top-6 -left-6 z-20 bg-white p-4 rounded-2xl shadow-2xl border border-lawn-100 max-w-[200px] animate-bounce-subtle">
                                    <div className="flex items-center gap-2 text-lawn-600 mb-2">
                                        <Layers size={16} font-black />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Multi-Step Flow</span>
                                    </div>
                                    <p className="text-[10px] text-slate-500 leading-relaxed font-medium">Engineered for conversion. Reduces choice paralysis and increases booking rates by 40%.</p>
                                </div>

                                <div className="absolute top-1/4 -right-10 z-20 bg-white p-4 rounded-2xl shadow-2xl border border-emerald-100 max-w-[200px] animate-pulse">
                                    <div className="flex items-center gap-2 text-emerald-600 mb-2">
                                        <Map size={16} font-black />
                                        <span className="text-[10px] font-black uppercase tracking-widest">MowVision™</span>
                                    </div>
                                    <p className="text-[10px] text-slate-500 leading-relaxed font-medium">Uses satellite data to automatically measure lawns and provide instant precision quotes.</p>
                                </div>
                            </>
                        )}

                        {/* The Actual Device Frame */}
                        <div className={`mx-auto bg-white overflow-y-auto shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] transition-all duration-700 scrollbar-hide ${getDeviceStyles()}`}>
                            {/* Simulator Browser Top (for Desktop) */}
                            {viewMode === 'desktop' && (
                                <div className="bg-slate-100 border-b border-slate-200 px-4 py-3 flex items-center gap-4">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                        <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                                        <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                                    </div>
                                    <div className="flex-1 bg-white rounded-lg px-3 py-1 text-[10px] text-slate-400 font-medium truncate border border-slate-200 flex items-center gap-2">
                                        <ShieldCheck size={12} className="text-emerald-500" />
                                        https://perfectionist-lawn-care.uk/book-now
                                    </div>
                                </div>
                            )}

                            {/* THE CONTENT (The Booking System) */}
                            <div className="w-full h-full">
                                <Booking demoMode={true} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── RIGHT: FEATURE LIST & INFO ── */}
                <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-8">
                    <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm space-y-8">
                        <div>
                            <h2 className="text-xs font-black text-lawn-600 uppercase tracking-[0.3em] mb-4">Core Engine</h2>
                            <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">Everything you see is <span className="text-transparent bg-clip-text bg-gradient-to-r from-lawn-600 to-emerald-500">fully customizable.</span></h3>
                        </div>

                        <div className="space-y-6">
                            {[
                                {
                                    title: "Postcode Verification",
                                    desc: "Street-level address lookup for the UK market.",
                                    icon: <Zap className="text-amber-500" />
                                },
                                {
                                    title: "Complex Surcharges",
                                    desc: "Adjust prices for overgrown grass, pet waste, or bad access.",
                                    icon: <Layers className="text-lawn-600" />
                                },
                                {
                                    title: "Copilot AI Assistant",
                                    desc: "Intelligent AI to draft emails and query job histories instantly.",
                                    icon: <Sparkles className="text-purple-600" />
                                },
                                {
                                    title: "24/7 Client Portal",
                                    desc: "Give customers a seamless self-serve experience for quotes and invoices.",
                                    icon: <ShieldCheck className="text-emerald-600" />
                                }
                            ].map((f, i) => (
                                <div key={i} className="flex gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 group-hover:bg-slate-100 transition-colors">
                                        {React.cloneElement(f.icon, { size: 20 })}
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-slate-900 mb-1">{f.title}</h4>
                                        <p className="text-xs text-slate-500 leading-relaxed font-medium">{f.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-4">
                            <Link
                                to="/login?isLogin=false"
                                className="w-full bg-lawn-600 text-white rounded-2xl py-4 px-6 font-black text-center flex items-center justify-center gap-3 hover:bg-lawn-700 transition-all hover:shadow-xl hover:shadow-lawn-200 group"
                            >
                                Start Your 14-Day Free Trial <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <p className="text-[10px] text-slate-400 text-center mt-4 font-bold uppercase tracking-widest">No credit card required</p>
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-lawn-500 rounded-full blur-[60px] opacity-20 -translate-y-16 translate-x-16 group-hover:opacity-30 transition-opacity"></div>
                        <div className="relative z-10 flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                                <MousePointer2 size={24} className="text-lawn-400" />
                            </div>
                            <div>
                                <h4 className="font-bold mb-2">Try it out!</h4>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                    Interact with the simulator to the left. Try searching for a UK postcode or measuring a lawn (if enabled in settings).
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* ── FOOTER STATS ── */}
            <footer className="bg-white border-t border-slate-200 py-12 px-4 mt-12">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                        { label: "Completion Rate", val: "94%" },
                        { label: "Avg. Quote Time", val: "48s" },
                        { label: "Mobile Optimized", val: "100%" },
                        { label: "Active Widgets", val: "2,500+" }
                    ].map((s, i) => (
                        <div key={i} className="text-center">
                            <div className="text-3xl font-black text-slate-900 mb-1">{s.val}</div>
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{s.label}</div>
                        </div>
                    ))}
                </div>
            </footer>
        </div>
    );
};

export default Demo;
