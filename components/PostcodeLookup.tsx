import React, { useState } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { getAddressesFromPostcode, AddressSuggestion } from '../services/addressService';
import { useJobs } from '../context/JobContext';

interface PostcodeLookupProps {
    onAddressSelected: (address: string, postcode: string, latitude?: number, longitude?: number) => void;
    initialPostcode?: string;
}

const PostcodeLookup: React.FC<PostcodeLookupProps> = ({ onAddressSelected, initialPostcode = '' }) => {
    const { settings } = useJobs();
    const [postcode, setPostcode] = useState(initialPostcode);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showManual, setShowManual] = useState(false);
    const [results, setResults] = useState<AddressSuggestion[]>([]);

    const handleSearch = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();

        if (!postcode.trim()) {
            setError('Please enter a postcode');
            return;
        }

        setIsLoading(true);
        setError(null);
        setResults([]);

        try {
            const data = await getAddressesFromPostcode(postcode, settings.postcodeApiUrl);

            if (data.length === 0) {
                setError('No addresses found or invalid postcode. Please enter manually.');
            } else {
                setResults(data);
                if (data.length === 1 && !data[0].line1) {
                    // This is the fallback/free result, auto-select it
                    const result = data[0];
                    onAddressSelected(result.formatted, result.postcode, result.latitude, result.longitude);
                }
            }
        } catch (err) {
            setError('Error searching for postcode. Please try again or enter manually.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSelectAddress = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const index = parseInt(e.target.value);
        if (isNaN(index)) return;

        const result = results[index];
        onAddressSelected(result.formatted, result.postcode, result.latitude, result.longitude);
        setResults([]); // Clear results after selection
    };

    const toggleManual = () => {
        setShowManual(!showManual);
        setError(null);
        setResults([]);
    };

    return (
        <div className="space-y-4">
            {!showManual && (
                <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Properties in your area</label>
                        <div className="flex gap-2">
                            <div className="relative flex-1 group">
                                <MapPin size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-lawn-600 transition-colors" />
                                <input
                                    type="text"
                                    value={postcode}
                                    onChange={(e) => setPostcode(e.target.value.toUpperCase())}
                                    placeholder="Enter Postcode (e.g. SW1A 1AA)"
                                    className="w-full pl-12 pr-4 py-4 border-2 border-slate-200/60 rounded-2xl focus:ring-4 focus:ring-lawn-100 focus:border-lawn-500 outline-none uppercase placeholder:normal-case transition-all bg-white font-bold text-slate-700"
                                    onKeyDown={(e) => e.key === 'Enter' && handleSearch(e)}
                                />
                            </div>
                            <button
                                type="button"
                                onClick={() => handleSearch()}
                                disabled={isLoading || !postcode}
                                className="px-5 md:px-8 py-4 bg-slate-900 text-white rounded-2xl font-black hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-2 active:scale-95 shadow-lg shadow-slate-200 text-sm md:text-base"
                            >
                                {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />}
                                <span className="hidden sm:inline">Find</span>
                            </button>
                        </div>
                        {error && (
                            <div className="flex items-center gap-2 text-rose-500 font-bold text-xs mt-2 ml-1 animate-in slide-in-from-left-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                                {error}
                            </div>
                        )}
                    </div>

                    {results.length > 0 && results[0].line1 && (
                        <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-300">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Select your address</label>
                            <div className="relative">
                                <select
                                    onChange={handleSelectAddress}
                                    className="w-full px-6 py-4 border-2 border-slate-200/60 rounded-2xl outline-none focus:ring-4 focus:ring-lawn-100 focus:border-lawn-500 transition-all bg-white text-base font-bold text-slate-700 appearance-none shadow-sm cursor-pointer"
                                    defaultValue=""
                                >
                                    <option value="" disabled>Search results for {postcode}...</option>
                                    {results.map((res, i) => (
                                        <option key={i} value={i}>{res.formatted}</option>
                                    ))}
                                </select>
                                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                    <Search size={18} />
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="flex items-center justify-between px-1">
                        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
                            <div className={`w-1.5 h-1.5 rounded-full ${import.meta.env.VITE_IDEAL_POSTCODES_API_KEY ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                            Address Engine: {import.meta.env.VITE_IDEAL_POSTCODES_API_KEY ? 'Premium' : 'Standard'}
                        </div>
                        <button
                            type="button"
                            onClick={toggleManual}
                            className="text-[10px] text-lawn-600 hover:text-lawn-700 font-black uppercase tracking-widest underline underline-offset-4 decoration-2"
                        >
                            Enter Manually
                        </button>
                    </div>
                </div>
            )}

            {showManual && (
                <div className="flex justify-end px-1 animate-in fade-in duration-300">
                    <button
                        type="button"
                        onClick={toggleManual}
                        className="text-[10px] text-slate-400 hover:text-slate-600 font-black uppercase tracking-widest underline underline-offset-4 decoration-2"
                    >
                        Back to Postcode Search
                    </button>
                </div>
            )}
        </div>
    );
};

export default PostcodeLookup;
