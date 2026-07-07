import React, { useState, useEffect } from 'react';
import { Job, JobStatus, CommunicationType, JobCost, JobCostType } from '../types';
import { useJobs } from '../context/JobContext';
import { generateETAMessage } from '../services/geminiService';
import { X, MapPin, Calendar, Clock, DollarSign, FileText, CheckCircle, PoundSterling, Tag, Camera, Image as ImageIcon, MessageCircle, Loader2, Copy, Smartphone, Timer, Play, Square, CloudRain, Plus, Trash2, Receipt, TrendingUp, TrendingDown, Percent, Info } from 'lucide-react';

interface JobDetailModalProps {
  job: Job;
  onClose: () => void;
}

const JobDetailModal: React.FC<JobDetailModalProps> = ({ job: initialJob, onClose }) => {
  const { jobs, updateJobStatus, updateJob, addCommunication, toggleJobTimer, settings, jobCosts, addJobCost, updateJobCost, deleteJobCost } = useJobs();

  const job = jobs.find(j => j.id === initialJob.id) || initialJob;

  const [notes, setNotes] = useState(job.notes || '');
  const [isGeneratingETA, setIsGeneratingETA] = useState(false);
  const [generatedETA, setGeneratedETA] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);

  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const currentJobCosts = jobCosts.filter(c => c.job_id === job.id);

  const [isAddingCost, setIsAddingCost] = useState(false);
  const [newCostType, setNewCostType] = useState<JobCostType>(JobCostType.MATERIAL);
  const [newCostDescription, setNewCostDescription] = useState('');
  const [newCostQty, setNewCostQty] = useState(1);
  const [newCostUnitCost, setNewCostUnitCost] = useState(0);
  const [newCostAmount, setNewCostAmount] = useState(0);
  const [newCostHours, setNewCostHours] = useState(0);
  const [newCostRate, setNewCostRate] = useState(settings.baseHourlyRate || 35);

  const totalCosts = currentJobCosts.reduce((acc, c) => acc + (c.amount || 0), 0);
  const netProfit = (job.price_quote || 0) - totalCosts;
  const margin = job.price_quote > 0 ? (netProfit / job.price_quote) * 100 : 0;

  useEffect(() => {
    const baseSeconds = Math.floor((job.actual_duration_minutes || 0) * 60);
    setElapsedSeconds(baseSeconds);

    let interval: any;
    if (job.is_timer_running && job.timer_start_time) {
      const startTime = new Date(job.timer_start_time).getTime();
      const update = () => {
        const now = Date.now();
        const sessionSeconds = Math.floor((now - startTime) / 1000);
        setElapsedSeconds(baseSeconds + sessionSeconds);
      };
      update();
      interval = setInterval(update, 1000);
    } else {
      setElapsedSeconds(baseSeconds);
    }

    return () => clearInterval(interval);
  }, [job.is_timer_running, job.timer_start_time, job.actual_duration_minutes]);

  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = Math.floor(totalSeconds % 60);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleAddCost = () => {
    if (!newCostDescription) return;

    let amount = 0;
    if (newCostType === JobCostType.MATERIAL) {
      amount = newCostQty * newCostUnitCost;
    } else if (newCostType === JobCostType.LABOUR) {
      amount = newCostHours * newCostRate;
    } else {
      amount = newCostAmount;
    }

    addJobCost({
      job_id: job.id,
      type: newCostType,
      description: newCostDescription,
      amount,
      quantity: newCostType === JobCostType.MATERIAL ? newCostQty : undefined,
      unit_cost: newCostType === JobCostType.MATERIAL ? newCostUnitCost : undefined,
      hours: newCostType === JobCostType.LABOUR ? newCostHours : undefined,
      rate: newCostType === JobCostType.LABOUR ? newCostRate : undefined
    });

    setIsAddingCost(false);
    setNewCostDescription('');
    setNewCostQty(1);
    setNewCostUnitCost(0);
    setNewCostAmount(0);
    setNewCostHours(0);
  };

  const handleMarkComplete = () => {
    if (job.is_timer_running) toggleJobTimer(job.id);
    updateJobStatus(job.id, JobStatus.COMPLETED);
    onClose();
  };

  const handleNotesBlur = () => {
    if (notes !== job.notes) updateJob(job.id, { notes });
  };

  const handleZoneChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateJob(job.id, { zone: e.target.value });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        const currentPhotos = job.photos || [];
        updateJob(job.id, { photos: [...currentPhotos, base64] });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateETA = async () => {
    if (!job.phone) return;
    setIsGeneratingETA(true);
    const message = await generateETAMessage(job);
    setGeneratedETA(message);
    setIsGeneratingETA(false);
  };

  const handleCopyETA = () => {
    if (generatedETA) {
      navigator.clipboard.writeText(generatedETA);
      setCopySuccess(true);
      addCommunication({
        customer_id: job.customer_id || '',
        job_id: job.id,
        type: CommunicationType.SMS,
        subject: 'ETA Notification Sent',
        body: generatedETA,
        organization_id: job.organization_id,
        sent_at: new Date().toISOString()
      });
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl max-w-lg w-full shadow-2xl overflow-hidden relative animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        <div className="relative px-6 py-5 border-b border-slate-100 bg-slate-50/50 flex-shrink-0">
          <button onClick={onClose} className="absolute top-5 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors z-10" title="Close" aria-label="Close">
            <X size={20} />
          </button>
          <div className="flex items-center gap-3 mb-1 pr-8">
            <h2 className="text-xl font-bold text-slate-900 truncate">{job.customer_name}</h2>
            <span className={`flex-shrink-0 px-2.5 py-0.5 rounded-full text-xs font-medium border ${job.status === JobStatus.PENDING ? 'bg-blue-50 text-blue-700 border-blue-200' :
              job.status === JobStatus.SCHEDULED ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                job.status === JobStatus.COMPLETED ? 'bg-slate-100 text-slate-600 border-slate-200' :
                  'bg-red-50 text-red-700 border-red-200'
              }`}>
              {job.status}
            </span>
            {job.is_rain_delayed && (
              <span className="flex-shrink-0 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200 flex items-center gap-1">
                <CloudRain size={10} /> Rain Delayed
              </span>
            )}
          </div>
          <div className="flex items-center justify-between pr-8">
            <p className="text-slate-500 text-sm flex items-center gap-1.5">
              <MapPin size={14} /> {job.address}
            </p>
            {job.latitude && job.longitude && (
              <a
                href={`https://www.google.com/maps?q=${job.latitude},${job.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[10px] text-blue-600 hover:text-blue-700 font-bold uppercase tracking-widest bg-blue-50 px-2 py-1 rounded-lg border border-blue-100"
              >
                <MapPin size={12} /> Sat-Link
              </a>
            )}
          </div>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <PoundSterling size={16} /> <span className="text-xs font-medium uppercase tracking-wide">Quote</span>
                </div>
                <p className="text-lg font-bold text-slate-900">{settings.currency}{job.price_quote}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-2">
                <span className="text-xs text-slate-500">{job.frequency} • {job.lawn_size}</span>
                {job.lawn_area && (
                  <span className="text-[10px] font-black bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded uppercase tracking-tighter">
                    {job.lawn_area} {settings.areaUnit}
                  </span>
                )}
              </div>
            </div>

            <div className={`p-4 rounded-lg border flex flex-col justify-between ${job.is_timer_running ? 'bg-indigo-50 border-indigo-200 shadow-sm' : 'bg-slate-50 border-slate-100'}`}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2 text-slate-500">
                  <Timer size={16} className={job.is_timer_running ? "animate-pulse text-indigo-600" : ""} />
                  <span className="text-xs font-medium uppercase tracking-wide">Job Timer</span>
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className={`text-2xl font-mono font-bold ${job.is_timer_running ? 'text-indigo-700' : 'text-slate-900'}`}>
                  {formatTime(elapsedSeconds)}
                </span>
                <span className="text-[10px] text-slate-400">/ {job.duration_minutes}m est.</span>
              </div>
              <button
                onClick={() => toggleJobTimer(job.id)}
                disabled={job.status === JobStatus.COMPLETED || job.status === JobStatus.CANCELLED}
                className={`w-full py-1.5 rounded-md text-xs font-bold flex items-center justify-center gap-1.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${job.is_timer_running
                  ? 'bg-white border border-red-200 text-red-600 hover:bg-red-50'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
                  }`}
              >
                {job.is_timer_running ? <><Square size={12} fill="currentColor" /> Stop</> : <><Play size={12} fill="currentColor" /> Start</>}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Service Area</h4>
              <select
                value={job.zone || ''}
                onChange={handleZoneChange}
                className="w-full text-sm p-2 border border-slate-200 rounded-lg bg-white outline-none focus:ring-2 focus:ring-lawn-200"
              >
                <option value="">No Area Assigned</option>
                {settings.zones.map(z => <option key={z} value={z}>{z}</option>)}
              </select>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Contact</h4>
              <p className="text-sm font-medium text-slate-700 truncate">{job.phone || 'No phone number'}</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-slate-900 mb-2 flex items-center gap-2">
              <FileText size={16} className="text-slate-400" /> Notes & Instructions
            </h3>
            <textarea
              className="w-full bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-slate-800 leading-relaxed focus:ring-2 focus:ring-amber-400 outline-none resize-none"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={handleNotesBlur}
              placeholder="Add job details here..."
            />
          </div>

          {/* Job Costing Section */}
          <div className="border-t border-slate-100 pt-6 mt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Receipt size={16} className="text-slate-400" /> Job Costing & Profitability
              </h3>
              <button
                onClick={() => setIsAddingCost(!isAddingCost)}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 bg-indigo-50 px-2 py-1 rounded-md transition-colors"
                type="button"
              >
                {isAddingCost ? <X size={14} /> : <Plus size={14} />}
                {isAddingCost ? 'Cancel' : 'Add Cost'}
              </button>
            </div>

            {/* Profitability Summary Card */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Total Costs</p>
                <p className="text-sm font-bold text-slate-900">{settings.currency}{totalCosts.toFixed(2)}</p>
              </div>
              <div className={`p-3 rounded-xl border ${netProfit >= 0 ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'}`}>
                <p className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${netProfit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>Net Profit</p>
                <div className="flex items-center gap-1.5">
                  <p className={`text-sm font-bold ${netProfit >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                    {settings.currency}{netProfit.toFixed(2)}
                  </p>
                  {netProfit >= 0 ? <TrendingUp size={12} className="text-emerald-500" /> : <TrendingDown size={12} className="text-red-500" />}
                </div>
              </div>
              <div className={`p-3 rounded-xl border ${margin >= 30 ? 'bg-indigo-50 border-indigo-100' : margin >= 15 ? 'bg-amber-50 border-amber-100' : 'bg-red-50 border-red-100'}`}>
                <p className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${margin >= 30 ? 'text-indigo-600' : margin >= 15 ? 'text-amber-600' : 'text-red-600'}`}>Margin</p>
                <div className="flex items-center gap-1">
                  <p className={`text-sm font-bold ${margin >= 30 ? 'text-indigo-700' : margin >= 15 ? 'text-amber-700' : 'text-red-700'}`}>
                    {margin.toFixed(0)}%
                  </p>
                  <Percent size={10} className={margin >= 30 ? 'text-indigo-400' : margin >= 15 ? 'text-amber-400' : 'text-red-400'} />
                </div>
              </div>
            </div>

            {/* Add Cost Form */}
            {isAddingCost && (
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6 animate-in slide-in-from-top-2 duration-200">
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Type</label>
                    <select
                      value={newCostType}
                      onChange={(e) => setNewCostType(e.target.value as JobCostType)}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white outline-none"
                    >
                      {Object.values(JobCostType).map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Description</label>
                    <input
                      type="text"
                      placeholder="e.g. Grass Seed"
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-100"
                      value={newCostDescription}
                      onChange={(e) => setNewCostDescription(e.target.value)}
                    />
                  </div>
                </div>

                {newCostType === JobCostType.MATERIAL && (
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Quantity</label>
                      <input
                        type="number"
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg outline-none"
                        value={newCostQty}
                        onChange={(e) => setNewCostQty(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Unit Cost ({settings.currency})</label>
                      <input
                        type="number"
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg outline-none"
                        value={newCostUnitCost}
                        onChange={(e) => setNewCostUnitCost(Number(e.target.value))}
                      />
                    </div>
                  </div>
                )}

                {newCostType === JobCostType.LABOUR && (
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Hours</label>
                      <input
                        type="number"
                        step="0.5"
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg outline-none"
                        value={newCostHours}
                        onChange={(e) => setNewCostHours(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Rate ({settings.currency}/hr)</label>
                      <input
                        type="number"
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg outline-none"
                        value={newCostRate}
                        onChange={(e) => setNewCostRate(Number(e.target.value))}
                      />
                    </div>
                  </div>
                )}

                {newCostType === JobCostType.EXPENSE && (
                  <div className="mb-4">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Amount ({settings.currency})</label>
                    <input
                      type="number"
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg outline-none"
                      value={newCostAmount}
                      onChange={(e) => setNewCostAmount(Number(e.target.value))}
                    />
                  </div>
                )}

                <button
                  onClick={handleAddCost}
                  className="w-full py-2 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition-colors shadow-sm"
                  type="button"
                >
                  Add Cost Item
                </button>
              </div>
            )}

            {/* Costs List */}
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {currentJobCosts.length === 0 ? (
                <div className="text-center py-8 border border-dashed border-slate-200 rounded-xl">
                  <p className="text-xs text-slate-400 italic">No costs added yet.</p>
                </div>
              ) : (
                currentJobCosts.map(cost => (
                  <div key={cost.id} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-lg group hover:border-slate-200 transition-all">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${cost.type === JobCostType.MATERIAL ? 'bg-amber-50 text-amber-600' :
                        cost.type === JobCostType.LABOUR ? 'bg-blue-50 text-blue-600' :
                          'bg-purple-50 text-purple-600'
                        }`}>
                        {cost.type === JobCostType.MATERIAL ? <Tag size={14} /> :
                          cost.type === JobCostType.LABOUR ? <Clock size={14} /> :
                            <Receipt size={14} />}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">{cost.description}</p>
                        <p className="text-[10px] text-slate-500">
                          {cost.type === JobCostType.MATERIAL && `${cost.quantity} x ${settings.currency}${cost.unit_cost}`}
                          {cost.type === JobCostType.LABOUR && `${cost.hours} hrs @ ${settings.currency}${cost.rate}/hr`}
                          {cost.type === JobCostType.EXPENSE && 'General Expense'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-xs font-bold text-slate-900">{settings.currency}{cost.amount.toFixed(2)}</p>
                      <button
                        onClick={() => {
                          if (window.confirm('Are you sure you want to delete this cost?')) {
                            deleteJobCost(cost.id);
                          }
                        }}
                        className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                        type="button"
                        title="Delete cost"
                        aria-label="Delete cost"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="p-4 border-t border-slate-100 bg-slate-50 flex gap-3 flex-shrink-0">
            <button onClick={onClose} className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium rounded-lg transition-colors flex-1">
              Close
            </button>
            {job.status === JobStatus.SCHEDULED && (
              <button onClick={handleMarkComplete} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 flex-1 shadow-sm">
                <CheckCircle size={18} /> Complete Job
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailModal;