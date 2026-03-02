import React, { useState } from 'react';
import { LawnSize, Frequency, PropertyType, QuoteRequest, QuoteResponse, JobStatus, Job } from '../types';
import { EXTRAS_OPTIONS } from '../constants';
import { calculateManualQuote } from '../services/quoteService';
import { useJobs } from '../context/JobContext';
import { Loader2, CheckCircle, ArrowRight, MapPin, Home, Building2, Warehouse, TreePine, Info, ChevronRight, PoundSterling, Clock, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useServices } from '../context/ServiceContext';
import PostcodeLookup from '../components/PostcodeLookup';
import { generateUUID } from '../utils';
import LawnMeasurement from '../components/LawnMeasurement';

interface BookingFormData {
  serviceId: string;
  serviceName: string;
  address: string;
  propertyType: PropertyType;
  lawnSize: LawnSize;
  frequency: Frequency;
  extras: string[];
  name: string;
  email: string;
  phone: string;
  postcode: string;
  lawnArea?: number;
  latitude?: number;
  longitude?: number;
}

interface BookingProps {
  demoMode?: boolean;
}

const Booking: React.FC<BookingProps> = ({ demoMode = false }) => {
  const navigate = useNavigate();
  const { addJob, settings, loading: contextLoading, isFeatureEnabled } = useJobs();
  const { services } = useServices();
  const [step, setStep] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [isLoading, setIsLoading] = useState(false);
  const [quote, setQuote] = useState<QuoteResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<BookingFormData>({
    serviceId: '',
    serviceName: '',
    address: '',
    propertyType: PropertyType.DETACHED,
    lawnSize: LawnSize.MEDIUM,
    frequency: Frequency.FORTNIGHTLY,
    extras: [],
    name: '',
    email: '',
    phone: '',
    postcode: '',
    lawnArea: undefined,
    latitude: undefined,
    longitude: undefined
  });

  const handleExtraToggle = (extra: string) => {
    setFormData(prev => ({
      ...prev,
      extras: prev.extras.includes(extra)
        ? prev.extras.filter(e => e !== extra)
        : [...prev.extras, extra]
    }));
  };

  const handleGetQuote = async () => {
    if (!formData.address) return;
    setIsLoading(true);
    setStep(3); // Move to analysis/quote step immediately to show loader
    setError(null);

    const request: QuoteRequest = {
      service_id: formData.serviceId,
      service_name: formData.serviceName,
      address: formData.address,
      property_type: formData.propertyType,
      lawn_size: formData.lawnSize,
      frequency: formData.frequency,
      extras: formData.extras,
      lawn_area: formData.lawnArea,
      latitude: formData.latitude,
      longitude: formData.longitude
    };

    try {
      // Simulate real analysis for premium feel
      await new Promise(resolve => setTimeout(resolve, 2000));

      const result = calculateManualQuote(request, settings);

      if (result) {
        setQuote(result);
      } else {
        setError("Our system couldn't generate a quote for this address. Please try again or contact us directly.");
      }
    } catch (err) {
      console.error("Booking: Error in handleGetQuote", err);
      setError("An unexpected error occurred while generating your quote.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirm = async () => {
    if (!quote) return;
    setIsLoading(true);

    try {
      const jobId = generateUUID();
      const customerId = generateUUID();

      const newJob: Job = {
        id: jobId,
        organization_id: '', // Handled by JobContext fallback
        service_id: formData.serviceId,
        service_name: formData.serviceName,
        customer_id: customerId,
        customer_name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        property_type: formData.propertyType,
        postcode: formData.postcode,
        frequency: formData.frequency,
        lawn_size: formData.lawnSize,
        lawn_area: formData.lawnArea,
        latitude: formData.latitude,
        longitude: formData.longitude,
        price_quote: quote.estimatedPrice || 0,
        duration_minutes: quote.estimatedDurationMinutes || 45,
        status: JobStatus.PENDING,
        lead_source: 'Website',
        notes: `Extras: ${formData.extras.join(', ')}`
      };

      console.log("Confirming booking with payload:", newJob);
      await addJob(newJob);
      setStep(4);
    } catch (error: any) {
      console.error('Confirmation failed in handleConfirm:', error);
      const message = error?.message || 'Something went wrong while saving your booking. Please try again.';
      setError(message);
      alert(`Booking Failed: ${message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const getPropertyIcon = (type: PropertyType) => {
    switch (type) {
      case PropertyType.DETACHED: return <Home size={20} />;
      case PropertyType.SEMI_DETACHED: return <Building2 size={20} />;
      case PropertyType.TERRACED: return <Warehouse size={20} />;
      case PropertyType.COMMERCIAL: return <TreePine size={20} />;
      default: return <Home size={20} />;
    }
  };

  return (
    <div className={demoMode ? "w-full pb-10" : "max-w-4xl mx-auto pb-20 px-4"}>
      {!demoMode && (
        <div className="mb-10 text-center animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lawn-50 text-lawn-700 text-xs font-bold mb-4 border border-lawn-100">
            <TreePine size={14} /> Professional Lawn Care
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Your Perfect Lawn. <span className="text-lawn-600">Simplified.</span></h1>
          <p className="text-lg text-slate-500 max-w-lg mx-auto leading-relaxed">Get an instant, professional quote for your property in under 60 seconds.</p>
        </div>
      )}

      <div className={demoMode ? "bg-white relative" : "bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 border border-slate-100 overflow-hidden relative"}>
        {/* Progress Stepper */}
        <div className={`flex bg-slate-50/50 border-b border-slate-100 px-4 md:px-8 py-3 md:py-6 overflow-x-auto ${demoMode ? 'scrollbar-hide' : ''} no-scrollbar`}>
          {[0, 1, 2, 3].map((s) => (
            <div key={s} className="flex-1 flex items-center gap-2 md:gap-3 min-w-[60px] md:min-w-[80px]">
              <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center text-[10px] md:text-xs font-black shrink-0 transition-all duration-500 ${step >= s
                ? 'bg-lawn-600 text-white shadow-lg shadow-lawn-200 scale-110'
                : 'bg-slate-200 text-slate-500'
                }`}>
                {step > s ? <CheckCircle size={14} className="md:w-4 md:h-4" /> : s + 1}
              </div>
              <div className={`h-1 md:h-1.5 flex-1 rounded-full mr-2 md:mr-4 transition-all duration-700 ${step > s ? 'bg-lawn-600' : 'bg-slate-200'
                }`} />
            </div>
          ))}
        </div>

        <div className={`p-5 sm:p-8 ${demoMode ? 'md:p-10' : 'md:p-14'}`}>
          {step === 0 && (
            <div className="space-y-8 md:space-y-10 animate-in fade-in duration-500">
              <div className="space-y-1 md:space-y-2">
                <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">Select your service</h3>
                <p className="text-sm md:text-base text-slate-500">What help does your lawn need today?</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {services.filter(s => s.active).map(service => (
                  <button
                    key={service.id}
                    onClick={() => {
                      setFormData(prev => ({ ...prev, serviceId: service.id, serviceName: service.name }));
                      setStep(1);
                    }}
                    className={`group relative p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border-2 text-left transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${formData.serviceId === service.id
                      ? 'bg-lawn-50 border-lawn-600 ring-4 ring-lawn-100'
                      : 'bg-white border-slate-100 hover:border-lawn-200 hover:shadow-lawn-100/20'
                      }`}
                  >
                    <div className={`w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 transition-all duration-500 group-hover:rotate-6 ${formData.serviceId === service.id ? 'bg-lawn-600 text-white shadow-lg shadow-lawn-200' : 'bg-slate-50 text-slate-400 group-hover:bg-lawn-100 group-hover:text-lawn-600'}`}>
                      <TreePine size={24} className="md:w-8 md:h-8" />
                    </div>
                    <div className="space-y-1 md:space-y-2">
                      <h4 className="font-black text-slate-900 text-lg md:text-xl tracking-tight flex items-center justify-between">
                        {service.name}
                        {formData.serviceId === service.id && <CheckCircle size={18} className="text-lawn-600 animate-in zoom-in md:w-5 md:h-5" />}
                      </h4>
                      <p className="text-xs md:text-sm text-slate-500 leading-relaxed group-hover:text-slate-600 transition-colors">
                        {service.description || "Professional lawn care solutions tailored for your property's unique needs."}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center text-xs font-black uppercase tracking-widest text-lawn-600 opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                      Select Service <ArrowRight size={14} className="ml-2" />
                    </div>

                    {formData.serviceId === service.id && (
                      <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-lawn-600 animate-ping" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-10 animate-in slide-in-from-right-8 duration-500">
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Where is the property?</h3>
                <p className="text-slate-500">Search by postcode or enter address manually below.</p>
              </div>

              <div className="space-y-8 bg-slate-50/50 p-6 md:p-8 rounded-[2rem] border border-slate-100">
                <PostcodeLookup
                  onAddressSelected={(address, postcode, lat, lng) => {
                    setFormData(prev => ({ ...prev, address, postcode, latitude: lat, longitude: lng }));
                  }}
                />

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Verified Address</label>
                  <textarea
                    rows={2}
                    placeholder="Enter property address..."
                    className="w-full px-6 py-5 text-lg border-2 border-slate-200/60 rounded-2xl focus:ring-4 focus:ring-lawn-100 focus:border-lawn-500 outline-none transition-all shadow-sm resize-none bg-white font-medium"
                    value={formData.address}
                    onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-4 md:space-y-5">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Property style affects complexity</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                  {Object.values(PropertyType).map((type) => (
                    <button
                      key={type}
                      onClick={() => setFormData(prev => ({ ...prev, propertyType: type }))}
                      className={`flex flex-col items-center gap-3 md:gap-4 p-4 md:p-6 rounded-2xl md:rounded-3xl border-2 transition-all group ${formData.propertyType === type
                        ? 'bg-lawn-50 border-lawn-600 text-lawn-700 shadow-lg scale-105'
                        : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
                        }`}
                    >
                      <div className={`p-2 md:p-3 rounded-xl md:rounded-2xl transition-all duration-300 ${formData.propertyType === type ? 'bg-lawn-600 text-white shadow-md shadow-lawn-200' : 'bg-slate-50 text-slate-400 group-hover:bg-slate-100 group-hover:text-slate-600'}`}>
                        {getPropertyIcon(type)}
                      </div>
                      <span className="text-[10px] md:text-xs font-black whitespace-nowrap uppercase tracking-wider">{type}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 flex gap-4">
                <button onClick={() => setStep(0)} className="px-8 py-5 text-slate-500 font-bold hover:bg-slate-50 rounded-2xl transition-all">Back</button>
                <button
                  onClick={() => setStep(2)}
                  disabled={!formData.address}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-5 px-8 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95 disabled:opacity-30"
                >
                  Continue to Details <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-10 animate-in slide-in-from-right-8 duration-500">
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Tailor your service</h3>
                <p className="text-slate-500">Select size and frequency for the best pricing.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                    {formData.serviceName?.toLowerCase().includes('mow') ? 'Estimated Lawn Size' : 'Estimated Area Size'}
                  </label>
                  {(demoMode || (settings.enableLawnMeasurement && isFeatureEnabled('lawn_measurement'))) ? (
                    <div className="space-y-4">
                      <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-black text-emerald-700 uppercase tracking-widest">MowVision™ Active</p>
                          <p className="text-[10px] text-emerald-600 font-medium">Measure your lawn for precise pricing.</p>
                        </div>
                        {formData.lawnArea ? (
                          <div className="flex items-center gap-2 px-3 py-1 bg-white rounded-lg border border-emerald-200">
                            <span className="text-sm font-black text-slate-900">{formData.lawnArea} {settings.areaUnit}</span>
                            <CheckCircle size={14} className="text-emerald-500" />
                          </div>
                        ) : (
                          <span className="text-[10px] font-black text-emerald-400 uppercase animate-pulse">Waiting for measurement...</span>
                        )}
                      </div>

                      <div className="h-[300px] md:h-[400px] w-full rounded-2xl md:rounded-3xl overflow-hidden border-4 border-white shadow-2xl relative">
                        <LawnMeasurement
                          apiKey={settings.googleMapsApiKey}
                          initialLat={formData.latitude}
                          initialLng={formData.longitude}
                          onAreaMeasured={(area, lat, lng) => {
                            setFormData(prev => ({
                              ...prev,
                              lawnArea: area,
                              latitude: lat,
                              longitude: lng
                            }));
                          }}
                        />
                      </div>
                    </div>
                  ) : (
                    <select
                      className="w-full px-6 py-4 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-lawn-100 focus:border-lawn-500 outline-none bg-white font-bold text-slate-700 shadow-sm appearance-none cursor-pointer"
                      value={formData.lawnSize}
                      onChange={(e) => setFormData(prev => ({ ...prev, lawnSize: e.target.value as LawnSize }))}
                    >
                      {Object.values(LawnSize).map((size) => (
                        <option key={size} value={size}>{size}</option>
                      ))}
                    </select>
                  )}
                </div>
                <div className="space-y-4">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Visit Frequency</label>
                  <select
                    className="w-full px-6 py-4 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-lawn-100 focus:border-lawn-500 outline-none bg-white font-bold text-slate-700 shadow-sm appearance-none cursor-pointer"
                    value={formData.frequency}
                    onChange={(e) => setFormData(prev => ({ ...prev, frequency: e.target.value as Frequency }))}
                  >
                    {Object.values(Frequency).map((freq) => (
                      <option key={freq} value={freq}>{freq}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-5">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Pro Enhancements</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {EXTRAS_OPTIONS.map((extra) => (
                    <button
                      key={extra}
                      onClick={() => handleExtraToggle(extra)}
                      className={`text-sm py-5 px-6 rounded-2xl border-2 transition-all flex items-center justify-between group ${formData.extras.includes(extra)
                        ? 'bg-lawn-50 border-lawn-600 text-lawn-700 font-black shadow-md'
                        : 'bg-white border-slate-100 text-slate-600 hover:border-slate-300'
                        }`}
                    >
                      <span>{extra}</span>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${formData.extras.includes(extra) ? 'bg-lawn-600 text-white scale-110' : 'bg-slate-100 text-slate-300 group-hover:bg-slate-200'}`}>
                        {formData.extras.includes(extra) ? <CheckCircle size={16} /> : <div className="w-2 h-2 rounded-full bg-white opacity-0" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-6">
                <button onClick={() => setStep(1)} className="px-8 py-5 text-slate-500 font-bold hover:bg-slate-50 rounded-2xl transition-all">Back</button>
                <button
                  onClick={handleGetQuote}
                  disabled={isLoading}
                  className="flex-1 bg-lawn-600 hover:bg-lawn-700 text-white font-black py-5 px-8 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-lawn-200 active:scale-95 disabled:opacity-50"
                >
                  {isLoading ? <Loader2 className="animate-spin" size={24} /> : (
                    isFeatureEnabled('ai_quoting')
                      ? <>Generate Smart Quote <ArrowRight size={24} /></>
                      : <>Generate Instant Quote <ArrowRight size={20} /></>
                  )}
                </button>
              </div>
            </div>
          )}

          {step === 3 && isLoading && (
            <div className="py-20 text-center animate-in fade-in zoom-in-95 duration-500">
              <div className="relative inline-flex mb-12">
                <div className="absolute inset-0 bg-lawn-500 rounded-full animate-ping opacity-20 duration-1000"></div>
                <div className="relative z-10 w-32 h-32 bg-lawn-600 text-white rounded-[3rem] flex items-center justify-center shadow-2xl shadow-lawn-200">
                  <Loader2 size={48} className="animate-spin" />
                </div>
              </div>
              <h2 className="text-3xl font-black text-slate-900 mb-3 tracking-tight">Analyzing Your Property</h2>
              <p className="text-slate-500 mb-10 max-w-sm mx-auto leading-relaxed">
                Our MowVision™ engine is calculating your precision quote based on satellite data and service complexity...
              </p>
              <div className="flex justify-center gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-lawn-200 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          )}

          {step === 3 && !isLoading && !quote && error && (
            <div className="p-12 text-center animate-in fade-in zoom-in-95 duration-500">
              <div className="w-24 h-24 bg-red-50 text-red-600 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 animate-bounce transition-all">
                <Info size={48} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 mb-3 tracking-tight">Quote Unavailable</h2>
              <p className="text-slate-500 mb-10 max-w-sm mx-auto leading-relaxed">{error}</p>
              <button
                onClick={() => setStep(2)}
                className="px-10 py-5 bg-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3 mx-auto shadow-xl"
              >
                Return to Details
              </button>
            </div>
          )}

          {step === 3 && !isLoading && quote && !error && (
            <div className="space-y-12 animate-in fade-in zoom-in-95 duration-700">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[3rem] p-1.5 shadow-2xl overflow-hidden group">
                <div className="bg-white/95 backdrop-blur-md rounded-[2.8rem] p-8 md:p-14 relative overflow-hidden">
                  <div className="absolute -top-24 -right-24 w-64 h-64 bg-lawn-50 rounded-full blur-3xl opacity-50 transition-all group-hover:scale-125 duration-1000"></div>

                  <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12 relative z-10">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-lawn-600 text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border border-lawn-400 shadow-md shadow-lawn-200">
                          Verified Pricing
                        </span>
                        {isFeatureEnabled('ai_quoting') && (
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest ml-2">Optimized by Gemini AI</span>
                        )}
                      </div>
                      <h3 className="text-[10px] md:text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Estimated Investment</h3>
                      <div className="flex items-baseline gap-1 md:gap-2">
                        <div className="text-5xl sm:text-7xl md:text-8xl font-black text-slate-900 tracking-tighter flex items-start">
                          <span className="text-2xl sm:text-4xl mt-2 md:mt-3 mr-1 font-bold text-lawn-600 leading-none">{settings.currency}</span>
                          {(quote.estimatedPrice || 0).toFixed(2)}
                        </div>
                        <div className="text-sm md:text-xl font-bold text-slate-400 mb-2 md:mb-3">/ visit</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 md:flex-col md:items-end">
                      <div className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100 shadow-sm">
                        <Clock size={20} className="text-lawn-600" />
                        <div>
                          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Duration</div>
                          <div className="text-base font-black text-slate-800 leading-none">{quote.estimatedDurationMinutes || 45} mins</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100 shadow-sm">
                        <Calendar size={20} className="text-lawn-600" />
                        <div>
                          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Frequency</div>
                          <div className="text-base font-black text-slate-800 leading-none">{formData.frequency}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-12 items-start relative z-10">
                    <div className="space-y-8">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <Info size={16} className="text-lawn-600" />
                          <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1 flex-1">Pro Analysis</h4>
                        </div>
                        <p className="text-slate-600 leading-relaxed italic text-xl font-medium">
                          "{quote.explanation}"
                        </p>
                      </div>

                      {quote.surchargesApplied && quote.surchargesApplied.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Price Adjustments</h4>
                          <div className="flex flex-wrap gap-2">
                            {quote.surchargesApplied.map((s, idx) => (
                              <span key={idx} className="bg-amber-50 text-amber-700 text-[10px] font-black px-3 py-1.5 rounded-lg border border-amber-100 uppercase tracking-wider">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="bg-slate-50/50 rounded-3xl md:rounded-[2.5rem] p-6 sm:p-8 md:p-10 border-2 border-slate-100/50 shadow-inner">
                      <h4 className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest mb-6 md:mb-8 text-center">Cost Breakdown</h4>
                      <div className="space-y-4 md:space-y-6">
                        <div className="flex justify-between items-center text-slate-600 text-sm md:text-base">
                          <span className="font-bold">Base Service Rate</span>
                          <span className="font-black text-slate-900">{settings.currency}{(quote.priceBreakdown?.base || 0).toFixed(2)}</span>
                        </div>
                        {(quote.priceBreakdown?.extras || 0) > 0 && (
                          <div className="flex justify-between items-center text-slate-600 text-sm md:text-base">
                            <span className="font-bold">Add-ons & Extras</span>
                            <span className="font-black text-slate-900">+{settings.currency}{quote.priceBreakdown.extras.toFixed(2)}</span>
                          </div>
                        )}
                        {(quote.priceBreakdown?.surcharges || 0) > 0 && (
                          <div className="flex justify-between items-center text-amber-600 text-sm md:text-base">
                            <span className="font-bold">Applied Surcharges</span>
                            <span className="font-black">+{settings.currency}{quote.priceBreakdown.surcharges.toFixed(2)}</span>
                          </div>
                        )}
                        {(quote.priceBreakdown?.discount || 0) > 0 && (
                          <div className="flex justify-between items-center text-emerald-600 text-sm md:text-base">
                            <span className="font-bold">{formData.frequency} Discount</span>
                            <span className="font-black">-{settings.currency}{quote.priceBreakdown.discount.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="pt-4 md:pt-6 border-t border-slate-200 flex justify-between items-center">
                          <span className="text-lg md:text-xl font-black text-slate-900">Final Rate</span>
                          <span className="text-2xl md:text-3xl font-black text-slate-900">
                            {settings.currency}{(quote.estimatedPrice || 0).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6 md:space-y-10 bg-slate-50/80 p-6 sm:p-10 md:p-14 rounded-[2rem] md:rounded-[3rem] border border-slate-200/50">
                <div className="space-y-1 md:space-y-2 text-center md:text-left">
                  <h3 className="text-xl md:text-3xl font-black text-slate-900 tracking-tight">Reserve your visit</h3>
                  <p className="text-sm md:text-base text-slate-500">Enter your details and we'll confirm your slot today.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                  <div className="space-y-2 md:space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Full Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="e.g. John Smith"
                        className="w-full px-5 md:px-6 py-4 md:py-5 border-2 border-slate-200/60 rounded-xl md:rounded-[1.5rem] focus:ring-4 focus:ring-lawn-100 focus:border-lawn-500 outline-none font-bold text-slate-700 transition-all bg-white shadow-sm"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="space-y-2 md:space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Email Address</label>
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full px-5 md:px-6 py-4 md:py-5 border-2 border-slate-200/60 rounded-xl md:rounded-[1.5rem] focus:ring-4 focus:ring-lawn-100 focus:border-lawn-500 outline-none font-bold text-slate-700 transition-all bg-white shadow-sm"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-2 md:space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">UK Mobile Number</label>
                  <div className="relative">
                    <input
                      type="tel"
                      placeholder="07XXX XXXXXX"
                      className="w-full px-5 md:px-6 py-4 md:py-5 border-2 border-slate-200/60 rounded-xl md:rounded-[1.5rem] focus:ring-4 focus:ring-lawn-100 focus:border-lawn-500 outline-none font-bold text-slate-700 transition-all bg-white shadow-sm"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 md:gap-5 pt-2 md:pt-4">
                  <button
                    onClick={() => setStep(2)}
                    className="order-2 sm:order-1 px-8 py-4 md:py-5 text-slate-500 font-black hover:bg-slate-200/50 rounded-xl md:rounded-2xl transition-all uppercase tracking-widest text-[10px] md:text-xs"
                  >
                    Edit Details
                  </button>
                  <button
                    onClick={handleConfirm}
                    disabled={isLoading || contextLoading || !formData.name || !formData.email || !formData.phone}
                    className="order-1 sm:order-2 flex-1 bg-slate-900 hover:bg-slate-800 text-white font-black py-5 md:py-6 px-8 md:px-10 rounded-xl md:rounded-[1.5rem] transition-all flex items-center justify-center gap-3 md:gap-4 shadow-2xl shadow-slate-300 active:scale-95 disabled:opacity-30 disabled:pointer-events-none group text-sm md:text-base"
                  >
                    {isLoading || contextLoading ? (
                      <>
                        <Loader2 size={24} className="animate-spin" />
                        {contextLoading ? 'Syncing...' : 'Submitting...'}
                      </>
                    ) : (
                      <>
                        Book Now <ArrowRight size={20} className="md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
                <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest pt-2 md:pt-4">No payment required until work is completed</p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center py-20 md:py-32 animate-in zoom-in-95 duration-700">
              <div className="relative inline-flex mb-12">
                <div className="absolute inset-0 bg-lawn-500 rounded-full animate-ping opacity-20 duration-1000"></div>
                <div className="relative z-10 w-28 h-28 md:w-32 md:h-32 bg-lawn-100 text-lawn-600 rounded-[3rem] flex items-center justify-center shadow-2xl shadow-lawn-200">
                  <CheckCircle size={64} />
                </div>
              </div>

              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Booking Requested!</h2>
              <p className="text-xl text-slate-500 mb-12 max-w-lg mx-auto leading-relaxed">
                Excellent choice, <strong>{formData.name}</strong>. We've sent your detailed quote breakdown to <strong>{formData.email}</strong>. Our team will verify the slot and text you at <strong>{formData.phone}</strong> shortly.
              </p>

              <button
                onClick={() => {
                  setStep(0);
                  setQuote(null);
                  setError(null);
                  setIsLoading(false);
                  setFormData({
                    serviceId: '',
                    serviceName: '',
                    address: '',
                    propertyType: PropertyType.DETACHED,
                    lawnSize: LawnSize.MEDIUM,
                    frequency: Frequency.FORTNIGHTLY,
                    extras: [],
                    name: '',
                    email: '',
                    phone: '',
                    postcode: ''
                  });
                  window.scrollTo(0, 0);
                }}
                className="inline-flex items-center justify-center gap-4 px-10 py-6 bg-slate-900 text-white font-black rounded-3xl hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-slate-300"
              >
                Return to Homepage <ArrowRight size={24} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Booking;