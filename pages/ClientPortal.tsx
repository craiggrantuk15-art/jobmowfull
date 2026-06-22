import React, { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { fetchPortalData, PortalData } from '../services/portalService';
import {
    Calendar,
    Clock,
    CheckCircle,
    AlertCircle,
    MapPin,
    Phone,
    Mail,
    ExternalLink,
    ChevronRight,
    ShieldCheck,
    Layout,
    Info,
    ArrowRight
} from 'lucide-react';

const ClientPortal: React.FC = () => {
    const { token } = useParams<{ token: string }>();
    const [data, setData] = useState<PortalData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadData = async () => {
            if (!token) {
                setError('Invalid portal link.');
                setLoading(false);
                return;
            }

            const portalData = await fetchPortalData(token);
            if (portalData) {
                setData(portalData);
            } else {
                setError('Portal link expired or invalid.');
            }
            setLoading(false);
        };

        loadData();
    }, [token]);

    const { quotes, upcomingVisits, history } = useMemo(() => {
        const jobs = data?.jobs || [];
        const result = {
            quotes: [] as typeof jobs,
            upcomingVisits: [] as typeof jobs,
            history: [] as typeof jobs,
        };

        // ⚡ BOLT OPTIMIZATION: Consolidate 3 O(N) filters into a single pass.
        for (const job of jobs) {
            if (job.status === 'Pending') {
                result.quotes.push(job);
            } else if (job.status === 'Scheduled') {
                result.upcomingVisits.push(job);
            } else if (job.status === 'Completed') {
                result.history.push(job);
            }
        }

        // ⚡ BOLT OPTIMIZATION: Move expensive sort out of render loop to avoid recalculating and mutating on every render.
        result.upcomingVisits.sort((a, b) => new Date(a.scheduled_date).getTime() - new Date(b.scheduled_date).getTime());

        return result;
    }, [data]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-white font-sans">
                <div className="w-16 h-16 border-4 border-lawn-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-slate-400 animate-pulse font-medium">Securing your connection...</p>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-white font-sans text-center">
                <div className="w-20 h-20 bg-rose-500/20 text-rose-500 rounded-2xl flex items-center justify-center mb-6 border border-rose-500/30 shadow-[0_0_20px_rgba(244,63,94,0.1)]">
                    <AlertCircle size={40} />
                </div>
                <h1 className="text-3xl font-bold mb-2">Access Denied</h1>
                <p className="text-slate-400 max-w-md mb-8">
                    {error || "We couldn't find the requested portal. Please contact your service provider for a new link."}
                </p>
                <a href="/" className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-bold hover:bg-white/10 transition-all flex items-center gap-2">
                    Back to Home <ChevronRight size={16} />
                </a>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-white font-sans pb-20">
            {/* Header / Branding */}
            <div className="relative overflow-hidden bg-gradient-to-b from-lawn-900/40 to-slate-950 pt-12 pb-24 px-6 md:px-12 border-b border-white/5">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(76,175,80,0.15),transparent_50%)]"></div>

                <div className="relative max-w-5xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-lawn-400">
                            <ShieldCheck size={12} /> Secure Client Portal
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                            Welcome back, <span className="text-lawn-400">{data.customer.name.split(' ')[0]}</span>
                        </h1>
                        <p className="text-slate-400 flex items-center gap-2 max-w-lg text-lg">
                            <MapPin size={18} className="text-lawn-500" /> {data.customer.address}
                        </p>
                    </div>

                    <div className="flex gap-4 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl">
                        <div className="text-center px-4 border-r border-white/10">
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Quotes</p>
                            <p className="text-2xl font-black text-white">{quotes.length}</p>
                        </div>
                        <div className="text-center px-4 border-r border-white/10">
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Upcoming</p>
                            <p className="text-2xl font-black text-white">{upcomingVisits.length}</p>
                        </div>
                        <div className="text-center px-4">
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">History</p>
                            <p className="text-2xl font-black text-white">{history.length}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 -mt-12 space-y-12">

                {/* Active Requests Section */}
                {quotes.length > 0 && (
                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold flex items-center gap-3">
                                <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg"><Info size={20} /></div>
                                Active Quote Requests
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {quotes.map((quote) => (
                                <div key={quote.id} className="group bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-lg font-bold group-hover:text-lawn-400 transition-colors uppercase tracking-tight">{quote.service_name || 'Lawn Maintenance'}</h3>
                                            <p className="text-sm text-slate-500">{quote.frequency}</p>
                                        </div>
                                        <div className="px-3 py-1 bg-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-blue-500/30">
                                            Awaiting Approval
                                        </div>
                                    </div>
                                    <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
                                        <div>
                                            <p className="text-xs text-slate-500 font-bold uppercase mb-1">Estimated Cost</p>
                                            <p className="text-2xl font-black">£{quote.price_quote}</p>
                                        </div>
                                        <button className="p-3 bg-white/5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                                            <ArrowRight size={20} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Upcoming Schedule */}
                <section className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold flex items-center gap-3 text-white">
                            <div className="p-2 bg-lawn-500/20 text-lawn-500 rounded-lg"><Calendar size={20} /></div>
                            Upcoming Visit Schedule
                        </h2>
                    </div>

                    {upcomingVisits.length === 0 ? (
                        <div className="bg-white/5 border border-white/5 p-12 rounded-3xl text-center">
                            <Calendar size={48} className="mx-auto text-slate-700 mb-4" />
                            <p className="text-slate-500 font-medium">No upcoming visits currently scheduled.</p>
                            <p className="text-xs text-slate-600 mt-2 uppercase font-bold tracking-widest">Contact us to book your next session</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {upcomingVisits.map(visit => (
                                <div key={visit.id} className="relative overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-white/[0.08] transition-all">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-lawn-500"></div>
                                    <div className="flex items-center gap-6">
                                        <div className="text-center min-w-[70px] py-2 bg-white/5 rounded-xl border border-white/5">
                                            <p className="text-[10px] font-black uppercase text-slate-500 tracking-tighter">
                                                {new Date(visit.scheduled_date).toLocaleString('en-GB', { month: 'short' })}
                                            </p>
                                            <p className="text-2xl font-black text-white leading-none">
                                                {new Date(visit.scheduled_date).getDate()}
                                            </p>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold uppercase tracking-tight mb-1">{visit.service_name || 'Regular Visit'}</h3>
                                            <div className="flex items-center gap-4 text-sm text-slate-400">
                                                <span className="flex items-center gap-1.5"><Clock size={14} className="text-lawn-500" /> Morning Arrival</span>
                                                <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-lawn-500" /> {visit.frequency}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6 md:text-right">
                                        <div>
                                            <p className="text-xs text-slate-500 font-bold uppercase mb-1">Status</p>
                                            <p className="text-sm font-black text-lawn-400">CONFIRMED</p>
                                        </div>
                                        <div className="hidden md:block">
                                            <p className="text-xs text-slate-500 font-bold uppercase mb-1">Total</p>
                                            <p className="text-sm font-black text-white">£{visit.price_quote}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Properties & Contact */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
                    <div className="md:col-span-3 space-y-6">
                        <h2 className="text-xl font-bold flex items-center gap-3">
                            <div className="p-2 bg-slate-500/20 text-slate-400 rounded-lg"><MapPin size={20} /></div>
                            Your Properties
                        </h2>
                        <div className="grid grid-cols-1 gap-3">
                            {data.properties.map(p => (
                                <div key={p.id} className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-center justify-between group">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-white/5 rounded-lg group-hover:bg-lawn-500/20 group-hover:text-lawn-500 transition-colors">
                                            <MapPin size={18} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm tracking-tight">{p.address}</p>
                                            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{p.postcode}</p>
                                        </div>
                                    </div>
                                    <ExternalLink size={16} className="text-slate-700" />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="md:col-span-2 space-y-6">
                        <h2 className="text-xl font-bold flex items-center gap-3">
                            <div className="p-2 bg-purple-500/20 text-purple-400 rounded-lg"><Phone size={20} /></div>
                            Need Help?
                        </h2>
                        <div className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/10 p-6 rounded-3xl space-y-6">
                            <p className="text-sm text-slate-400 leading-relaxed font-medium">
                                Have a question about your service or want to reschedule? Get in touch with our team directly.
                            </p>
                            <div className="space-y-3">
                                <a href={`tel:${data.customer.phone || '0000000000'}`} className="flex items-center gap-4 p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/5">
                                    <div className="p-2 bg-white/5 rounded-xl text-purple-400"><Phone size={18} /></div>
                                    <span className="text-sm font-bold uppercase leading-none tracking-tight">Call Team</span>
                                </a>
                                <a href={`mailto:${data.customer.email || 'hello@jobmow.co.uk'}`} className="flex items-center gap-4 p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/5">
                                    <div className="p-2 bg-white/5 rounded-xl text-blue-400"><Mail size={18} /></div>
                                    <span className="text-sm font-bold uppercase leading-none tracking-tight">Email Support</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* History Section */}
                {history.length > 0 && (
                    <section className="space-y-6 pt-12 border-t border-white/5">
                        <h2 className="text-xl font-bold text-slate-500 flex items-center gap-3 uppercase tracking-tighter">
                            Recently Completed
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {history.slice(0, 3).map(visit => (
                                <div key={visit.id} className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl flex items-center justify-between opacity-60">
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">
                                            {new Date(visit.completed_date || visit.scheduled_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                                        </p>
                                        <p className="font-bold text-sm text-slate-300">{visit.service_name || 'Lawn Mowing'}</p>
                                    </div>
                                    <CheckCircle size={18} className="text-lawn-700" />
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {/* Sticky Footnote */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-sm px-6">
                <div className="bg-slate-900/80 backdrop-blur-2xl border border-white/10 px-6 py-4 rounded-3xl shadow-2xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-lawn-500 rounded-lg flex items-center justify-center font-black text-slate-950">M</div>
                        <div>
                            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest leading-none">Powered by</p>
                            <p className="text-xs font-black text-white leading-none mt-0.5">JobMow OS</p>
                        </div>
                    </div>
                    <button className="text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-white transition-colors">
                        Privacy Policy
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ClientPortal;
