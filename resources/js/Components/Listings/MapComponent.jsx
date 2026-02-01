import React, { useEffect } from 'react';
import { Navigation } from 'lucide-react';

const MapComponent = React.memo(({ lat, lng, userLocation }) => {
    const mapContainerRef = React.useRef(null);
    const mapInstanceRef = React.useRef(null);

    useEffect(() => {
        if (!lat || !lng || typeof window === 'undefined') return;

        if (!document.getElementById('leaflet-css')) {
            const link = document.createElement('link');
            link.id = 'leaflet-css';
            link.rel = 'stylesheet';
            link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
            document.head.appendChild(link);
        }

        const initMap = () => {
            // Prevent multiple initializations on the same container
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
            }

            const L = window.L;
            if (!L || !mapContainerRef.current) return;

            const map = L.map(mapContainerRef.current, {
                zoomControl: false,
                attributionControl: false,
                scrollWheelZoom: false,
                dragging: !L.Browser.mobile,
                touchZoom: L.Browser.mobile
            }).setView([lat, lng], 14);

            L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
                maxZoom: 20
            }).addTo(map);

            const orangeIcon = L.divIcon({
                className: 'custom-div-icon',
                html: `
                    <div class="flex flex-col items-center -translate-y-9 transition-transform hover:scale-110 duration-300">
                        <div class="bg-slate-900 text-white text-[9px] px-3 py-1.5 rounded-xl mb-1.5 shadow-2xl font-black uppercase tracking-widest border border-slate-700 whitespace-nowrap">
                            İş Konumu
                        </div>
                        <div class="relative">
                            <div class="absolute inset-0 bg-orange-500 blur-xl opacity-40 scale-150 animate-pulse"></div>
                            <div class="relative w-10 h-10 bg-white p-1.5 rounded-full shadow-2xl border-2 border-orange-600 flex items-center justify-center">
                                <div class="w-full h-full bg-orange-600 rounded-full flex items-center justify-center text-white">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                </div>
                            </div>
                        </div>
                    </div>
                `,
                iconSize: [40, 60],
                iconAnchor: [20, 60]
            });

            L.marker([lat, lng], { icon: orangeIcon }).addTo(map);

            if (userLocation?.lat && userLocation?.lng) {
                const userIcon = L.divIcon({
                    className: 'user-icon',
                    html: `
                        <div class="relative flex items-center justify-center">
                            <div class="absolute w-12 h-12 bg-blue-500/20 rounded-full animate-ping"></div>
                            <div class="w-5 h-5 bg-blue-600 border-[3px] border-white rounded-full shadow-2xl"></div>
                        </div>
                    `,
                    iconSize: [20, 20],
                    iconAnchor: [10, 10]
                });

                L.marker([userLocation.lat, userLocation.lng], { icon: userIcon }).addTo(map);

                const route = L.polyline([[userLocation.lat, userLocation.lng], [lat, lng]], {
                    color: '#f97316',
                    weight: 3,
                    opacity: 0.4,
                    dashArray: '8, 12',
                    lineCap: 'round'
                }).addTo(map);

                map.fitBounds(route.getBounds(), { padding: [50, 50] });
            }

            mapInstanceRef.current = map;
        };

        if (window.L) {
            initMap();
        } else {
            const script = document.createElement('script');
            script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
            script.onload = initMap;
            document.head.appendChild(script);
        }

        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
                mapInstanceRef.current = null;
            }
        };
    }, [lat, lng, userLocation?.lat, userLocation?.lng]);

    return (
        <div className="w-full h-full relative group cursor-grab active:cursor-grabbing">
            <div ref={mapContainerRef} className="w-full h-full grayscale-[15%] group-hover:grayscale-0 transition-all duration-1000" />
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_120px_rgba(0,0,0,0.03)]" />
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-100 shadow-sm text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Navigation size={12} className="text-orange-600" /> Canlı Harita
            </div>
        </div>
    );
}, (prev, next) => prev.lat === next.lat && prev.lng === next.lng && prev.userLocation?.lat === next.userLocation?.lat);

export default MapComponent;
