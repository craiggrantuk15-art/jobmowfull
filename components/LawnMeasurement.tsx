import React, { useEffect, useRef, useState } from 'react';
import { Loader2, Trash2, Maximize2, MousePointer2, CheckCircle } from 'lucide-react';

interface LawnMeasurementProps {
    apiKey: string;
    center?: { lat: number; lng: number };
    onAreaMeasured: (area: number, lat?: number, lng?: number) => void;
}

declare global {
    interface Window {
        google: any;
        initMap: () => void;
    }
}

const LawnMeasurement: React.FC<LawnMeasurementProps> = ({ apiKey, center, onAreaMeasured }) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const [map, setMap] = useState<any>(null);
    const [drawingManager, setDrawingManager] = useState<any>(null);
    const [polygon, setPolygon] = useState<any>(null);
    const [area, setArea] = useState<number>(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!apiKey) {
            setError("Google Maps API Key is missing. Please contact support.");
            setIsLoading(false);
            return;
        }

        const loadGoogleMaps = () => {
            if (window.google && window.google.maps) {
                initMap();
                return;
            }

            const script = document.createElement('script');
            script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=drawing,geometry&callback=initMap`;
            script.async = true;
            script.defer = true;
            window.initMap = initMap;
            document.head.appendChild(script);

            script.onerror = () => {
                setError("Failed to load Google Maps. Please check your connection or API key.");
                setIsLoading(false);
            };
        };

        const initMap = () => {
            if (!mapRef.current) return;

            const defaultCenter = center || { lat: 51.5074, lng: -0.1278 }; // London default

            const newMap = new window.google.maps.Map(mapRef.current, {
                center: defaultCenter,
                zoom: 19,
                mapTypeId: 'satellite',
                tilt: 0,
                mapTypeControl: false,
                streetViewControl: false,
                fullscreenControl: true,
            });

            const newDrawingManager = new window.google.maps.drawing.DrawingManager({
                drawingMode: window.google.maps.drawing.OverlayType.POLYGON,
                drawingControl: true,
                drawingControlOptions: {
                    position: window.google.maps.ControlPosition.TOP_CENTER,
                    drawingModes: [window.google.maps.drawing.OverlayType.POLYGON],
                },
                polygonOptions: {
                    fillColor: '#16a34a',
                    fillOpacity: 0.4,
                    strokeWeight: 2,
                    strokeColor: '#16a34a',
                    clickable: true,
                    editable: true,
                    zIndex: 1,
                },
            });

            newDrawingManager.setMap(newMap);
            setMap(newMap);
            setDrawingManager(newDrawingManager);
            setIsLoading(false);

            window.google.maps.event.addListener(newDrawingManager, 'overlaycomplete', (event: any) => {
                if (event.type === window.google.maps.drawing.OverlayType.POLYGON) {
                    // Remove previous polygon if exists
                    if (polygon) {
                        polygon.setMap(null);
                    }

                    const newPolygon = event.overlay;
                    setPolygon(newPolygon);
                    newDrawingManager.setDrawingMode(null); // Switch to hand tool

                    calculateArea(newPolygon);

                    // Add listeners for editing
                    const path = newPolygon.getPath();
                    window.google.maps.event.addListener(path, 'set_at', () => calculateArea(newPolygon));
                    window.google.maps.event.addListener(path, 'insert_at', () => calculateArea(newPolygon));
                }
            });
        };

        loadGoogleMaps();

        return () => {
            // Cleanup if needed
            if (window.initMap) delete (window as any).initMap;
        };
    }, [apiKey]);

    // Update center if it changes
    useEffect(() => {
        if (map && center) {
            map.setCenter(center);
            map.setZoom(20);
        }
    }, [center, map]);

    const calculateArea = (poly: any) => {
        const areaInSqMeters = window.google.maps.geometry.spherical.computeArea(poly.getPath());
        const roundedArea = Math.round(areaInSqMeters);
        setArea(roundedArea);

        // Get center of the polygon to store as lead coordinates
        const bounds = new window.google.maps.LatLngBounds();
        poly.getPath().forEach((latLng: any) => bounds.extend(latLng));
        const polyCenter = bounds.getCenter();

        onAreaMeasured(roundedArea, polyCenter.lat(), polyCenter.lng());
    };

    const clearDrawing = () => {
        if (polygon) {
            polygon.setMap(null);
            setPolygon(null);
            setArea(0);
            onAreaMeasured(0);
            if (drawingManager) {
                drawingManager.setDrawingMode(window.google.maps.drawing.OverlayType.POLYGON);
            }
        }
    };

    if (error) {
        return (
            <div className="h-64 flex flex-col items-center justify-center bg-red-50 rounded-2xl border-2 border-red-100 p-6 text-center">
                <p className="text-red-600 font-bold mb-2">{error}</p>
                <p className="text-xs text-red-400 font-medium uppercase tracking-wide">Error initializing MowVision™</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-lawn-600 text-white flex items-center justify-center shadow-lg shadow-lawn-200">
                        <Maximize2 size={24} />
                    </div>
                    <div>
                        <h4 className="text-lg font-black text-slate-900 tracking-tight">MowVision™ Precision</h4>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Draw boundary around your lawn area</p>
                    </div>
                </div>

                {area > 0 && (
                    <div className="flex items-center gap-3 w-full md:w-auto animate-in zoom-in-95 duration-300">
                        <div className="flex-1 md:flex-none bg-slate-900 text-white px-6 py-3 rounded-2xl flex items-center justify-between md:justify-start gap-4 shadow-xl shadow-slate-200">
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">Total Area</p>
                                <p className="text-xl font-black">{area} m²</p>
                            </div>
                            <div className="h-8 w-px bg-slate-700 mx-2 hidden md:block" />
                            <CheckCircle size={20} className="text-lawn-400" />
                        </div>
                        <button
                            onClick={clearDrawing}
                            className="p-4 bg-white text-rose-500 rounded-2xl border-2 border-slate-100 hover:border-rose-100 hover:bg-rose-50 transition-all shadow-sm active:scale-95 group"
                            title="Clear & Redraw"
                            aria-label="Clear drawing and start over"
                        >
                            <Trash2 size={20} className="group-hover:scale-110 transition-transform" />
                        </button>
                    </div>
                )}
            </div>

            <div className="relative group">
                {isLoading && (
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/90 backdrop-blur-md rounded-[2.5rem]">
                        <div className="relative">
                            <div className="absolute inset-0 bg-lawn-400 rounded-full blur-2xl opacity-20 animate-pulse" />
                            <Loader2 className="animate-spin text-lawn-600 relative z-10" size={64} />
                        </div>
                        <p className="mt-6 text-slate-900 font-black uppercase tracking-[0.3em] text-xs">Calibrating Satellite Vision...</p>
                    </div>
                )}

                <div
                    ref={mapRef}
                    className="w-full h-[450px] rounded-[2.5rem] border-8 border-white shadow-2xl overflow-hidden cursor-crosshair transition-all duration-700 group-hover:shadow-lawn-100/50"
                />

                {!polygon && !isLoading && (
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 bg-slate-900/90 backdrop-blur-md px-8 py-4 rounded-full border border-slate-700 shadow-2xl flex items-center gap-4 animate-in slide-in-from-bottom-4 duration-500">
                        <div className="w-8 h-8 rounded-full bg-lawn-600 flex items-center justify-center text-white animate-pulse">
                            <MousePointer2 size={18} />
                        </div>
                        <span className="text-xs font-black text-white uppercase tracking-widest">Click boundaries to start measuring</span>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 flex items-start gap-4 transition-all hover:bg-white hover:shadow-xl hover:shadow-slate-100">
                    <div className="p-3 bg-white rounded-2xl text-slate-400 shadow-sm">
                        <Info size={20} />
                    </div>
                    <div className="space-y-1">
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Accuracy Tip</p>
                        <p className="text-xs text-slate-600 font-medium leading-relaxed">
                            Zoom in close and click each corner of your lawn. You can adjust points later by dragging.
                        </p>
                    </div>
                </div>
                <div className="p-6 bg-lawn-50/50 rounded-3xl border border-lawn-100 flex items-start gap-4 transition-all hover:bg-white hover:shadow-xl hover:shadow-lawn-100/30">
                    <div className="p-3 bg-white rounded-2xl text-lawn-600 shadow-sm border border-lawn-100">
                        <Zap size={20} />
                    </div>
                    <div className="space-y-1">
                        <p className="text-[10px] text-lawn-600 font-black uppercase tracking-widest">AI Guarantee</p>
                        <p className="text-xs text-lawn-800 font-medium leading-relaxed">
                            Precise measurements allow us to provide your absolute best fixed-price quote instantly.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LawnMeasurement;

const Info: React.FC<{ size: number, className?: string }> = ({ size, className }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
);

const Zap: React.FC<{ size: number, className?: string }> = ({ size, className }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
);
