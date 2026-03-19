import React, { useState, useEffect, useRef } from 'react';
import { 
  Wifi, 
  Download, 
  Printer, 
  RotateCcw, 
  Moon, 
  Sun, 
  Shield, 
  Smartphone, 
  Copy,
  Check,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
  LayoutGrid,
  CircleDashed,
  Square
} from 'lucide-react';
import QRCodeStyling from 'qr-code-styling';
import { generateWifiUri } from './utils/wifi';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion, AnimatePresence } from 'framer-motion';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const WIFI_ICON_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%236366f1' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 13a10 10 0 0 1 14 0'/%3E%3Cpath d='M8.5 16.5a5 5 0 0 1 7 0'/%3E%3Cpath d='M2 8.82a15 15 0 0 1 20 0'/%3E%3Cline x1='12' x2='12.01' y1='20' y2='20'/%3E%3C/svg%3E";

export default function App() {
  const [ssid, setSsid] = useState('');
  const [password, setPassword] = useState('');
  const [encryption, setEncryption] = useState('WPA');
  const [hidden, setHidden] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [qrStyle, setQrStyle] = useState('rounded');
  const [isCopied, setIsCopied] = useState(false);
  const [isMockView, setIsMockView] = useState(false);
  
  const qrRef = useRef(null);
  const qrCodeInstance = useRef(null);

  // Initialize QR Code Styling instance persistent across renders
  useEffect(() => {
    if (!qrCodeInstance.current) {
      qrCodeInstance.current = new QRCodeStyling({
        width: 280,
        height: 280,
        type: 'svg',
        image: WIFI_ICON_SVG,
        dotsOptions: {
          type: 'rounded',
          gradient: {
            type: 'linear',
            rotation: 45,
            colorStops: [
              { offset: 0, color: '#6366f1' },
              { offset: 1, color: '#ec4899' }
            ]
          }
        },
        backgroundOptions: {
          color: 'transparent',
        },
        imageOptions: {
          crossOrigin: 'anonymous',
          margin: 8,
          imageSize: 0.4
        },
        cornersSquareOptions: {
            type: 'extra-rounded',
            color: '#6366f1'
        },
        cornersDotOptions: {
            type: 'dot',
            color: '#4f46e5'
        },
        qrOptions: {
          errorCorrectionLevel: 'H'
        }
      });
    }
  }, []);

  // Re-append and update whenever components re-render or inputs change
  useEffect(() => {
    if (qrRef.current && qrCodeInstance.current) {
      const wifiUri = generateWifiUri({ ssid, password, encryption, hidden });
      const dotsType = qrStyle === 'dots' ? 'dots' : (qrStyle === 'classy' ? 'classy' : 'rounded');
      const cornersType = qrStyle === 'dots' ? 'dot' : 'extra-rounded';

      // Re-append handles cases where the parent container re-mounted
      qrRef.current.innerHTML = '';
      qrCodeInstance.current.append(qrRef.current);

      qrCodeInstance.current.update({
        data: wifiUri || 'WIFI:S:GuestPass;T:nopass;;',
        dotsOptions: {
          type: dotsType,
        },
        cornersSquareOptions: {
          type: cornersType,
        }
      });
    }
    // We want to trigger this whenever the ref becomes available OR inputs change
  }, [ssid, password, encryption, hidden, qrStyle, isDarkMode]);

  // Handle Theme Toggle
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleDownload = () => {
    if (qrCodeInstance.current) {
      qrCodeInstance.current.download({ name: `GuestPass-${ssid || 'wifi'}`, extension: 'png' });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setSsid('');
    setPassword('');
    setEncryption('WPA');
    setHidden(false);
    setQrStyle('rounded');
  };

  const copyToClipboard = () => {
    const text = `WiFi Network: ${ssid}\nPassword: ${password}\nSecurity: ${encryption}`;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-primary/30 bg-background text-foreground transition-all duration-700 overflow-x-hidden">
      {/* Dynamic Background Pattern */}
      <div className="fixed inset-0 -z-10 pointer-events-none opacity-40 dark:opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)]"></div>
      </div>

      {/* Decorative Animated Blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div animate={{ x: [0, 40, 0], y: [0, 20, 0], scale: [1, 1.1, 1] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[-15%] left-[-10%] w-[60%] h-[60%] bg-primary/20 blur-[130px] rounded-full" />
        <motion.div animate={{ x: [0, -30, 0], y: [0, 40, 0], scale: [1, 1.05, 1] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }} className="absolute bottom-[-15%] right-[-10%] w-[60%] h-[60%] bg-secondary/20 blur-[130px] rounded-full" />
      </div>

      <header className="container mx-auto px-6 py-10 flex justify-between items-center relative z-10">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-2xl shadow-primary/20">
            <Wifi size={28} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tighter leading-none mb-1">GuestPass</h1>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground opacity-60">Scan. Connect. Done.</p>
          </div>
        </motion.div>
        
        <div className="flex items-center gap-4">
           <button onClick={() => setIsMockView(!isMockView)} className="w-12 h-12 flex items-center justify-center rounded-2xl bg-muted/50 hover:bg-muted transition-all duration-300 border border-border group" title="Toggle Preview Mode">
            {isMockView ? <Minimize2 size={20} className="group-hover:scale-110 transition-transform" /> : <Maximize2 size={20} className="group-hover:scale-110 transition-transform" />}
          </button>
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="w-12 h-12 flex items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all duration-300" aria-label="Toggle Theme">
            {isDarkMode ? <Sun size={22} /> : <Moon size={22} />}
          </button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8 relative z-10">
        <div className={cn("grid grid-cols-1 lg:grid-cols-2 gap-16 items-start transition-all duration-700", isMockView ? "max-w-4xl mx-auto lg:grid-cols-1" : "")}>
          <AnimatePresence mode="wait">
            {!isMockView && (
              <motion.section key="form" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="glass rounded-[3rem] p-12 space-y-10">
                <div className="space-y-3">
                  <h2 className="text-4xl font-black tracking-tight">WiFi Setup</h2>
                  <p className="text-muted-foreground font-semibold leading-relaxed">No typing, just scanning. Generate your premium guest card in seconds.</p>
                </div>

                <div className="space-y-8">
                  <div className="space-y-3">
                    <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Network Name (SSID)</label>
                    <input type="text" value={ssid} onChange={(e) => setSsid(e.target.value)} placeholder="e.g. My Home WiFi" className="w-full px-6 py-5 rounded-2xl bg-background/50 border border-border focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all font-bold text-lg" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Security</label>
                      <select value={encryption} onChange={(e) => setEncryption(e.target.value)} className="w-full px-6 py-5 rounded-2xl bg-background/50 border border-border focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none appearance-none cursor-pointer font-bold text-lg">
                        <option value="WPA">WPA/WPA2</option>
                        <option value="WEP">WEP</option>
                        <option value="nopass">Open Network</option>
                      </select>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">QR Style</label>
                      <div className="grid grid-cols-3 gap-3">
                        {[{ id: 'rounded', icon: CircleDashed }, { id: 'dots', icon: LayoutGrid }, { id: 'classy', icon: Square }].map((style) => (
                          <button key={style.id} onClick={() => setQrStyle(style.id)} className={cn("flex flex-col items-center justify-center gap-2 p-3 rounded-2xl border-2 transition-all duration-300", qrStyle === style.id ? "bg-primary/10 border-primary text-primary shadow-lg shadow-primary/5" : "bg-background/50 border-border text-muted-foreground hover:bg-muted")}>
                            <style.icon size={18} strokeWidth={2.5} />
                            <span className="text-[9px] font-black uppercase tracking-wider">{style.id}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {encryption !== 'nopass' && (
                    <div className="space-y-3 relative">
                      <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground ml-1">Password</label>
                      <div className="relative">
                        <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-6 py-5 pr-16 rounded-2xl bg-background/50 border border-border focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all font-mono font-bold tracking-[0.4em] text-lg" />
                        <button onClick={() => setShowPassword(!showPassword)} className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-2">{showPassword ? <EyeOff size={22} /> : <Eye size={22} />}</button>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-4 ml-1">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" checked={hidden} onChange={(e) => setHidden(e.target.checked)} className="sr-only peer" />
                      <div className="w-12 h-7 bg-muted rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary shadow-inner"></div>
                    </label>
                    <span className="text-sm font-black text-muted-foreground">Hidden Network</span>
                  </div>
                </div>

                <div className="pt-10 border-t border-border flex justify-between items-center opacity-60">
                   <button onClick={handleReset} className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-destructive transition-colors group">
                    <RotateCcw size={16} className="group-hover:-rotate-90 transition-transform" />
                    Reset Data
                  </button>
                  <p className="text-[9px] font-black uppercase tracking-widest">End-to-End Encryption</p>
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          <section className={cn("flex flex-col gap-10", isMockView && "items-center")}>
            <div className={cn("relative group transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]", isMockView ? "scale-110 mt-16 rotate-1 shadow-[0_60px_120px_-20px_rgba(0,0,0,0.6)]" : "hover:scale-[1.01]")}>
              <div id="printable-card" className="bg-card rounded-[4rem] p-12 flex flex-col items-center gap-10 border border-border shadow-2xl relative overflow-hidden print:shadow-none print:border-2 print:border-black m-0 min-w-[380px]">
                <div className="absolute top-0 inset-x-0 h-3 bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%] animate-gradient"></div>
                
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} key={ssid + qrStyle + isDarkMode} className="p-8 bg-white dark:bg-zinc-950 rounded-[3rem] shadow-2xl relative transition-all duration-500 overflow-hidden">
                  <div ref={qrRef} className="flex items-center justify-center w-[280px] h-[280px] pointer-events-none" />
                  {/* Center Logo Icon Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <div className="w-16 h-16 bg-white dark:bg-zinc-950 rounded-full flex items-center justify-center shadow-xl border-4 border-white dark:border-zinc-950">
                        <Wifi size={24} className="text-primary" strokeWidth={3} />
                     </div>
                  </div>
                </motion.div>

                <div className="text-center space-y-6">
                  <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 text-primary border border-primary/20">
                    <Wifi size={16} strokeWidth={3} />
                    <span className="font-black text-[11px] uppercase tracking-[0.3em]">Guest Access</span>
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-4xl font-black tracking-tighter break-all px-4">{ssid || 'Network Name'}</h2>
                    <p className="text-sm font-bold text-muted-foreground opacity-50 tracking-wide uppercase">Scan this code to join</p>
                  </div>
                  {password && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-4 px-8 py-4 rounded-3xl bg-muted/60 border border-border font-mono font-black tracking-[0.2em] text-lg uppercase shadow-sm"><Shield size={20} className="text-primary opacity-60" />{password}</motion.div>}
                </div>
              </div>

              {isMockView && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-4 text-muted-foreground whitespace-nowrap opacity-40">
                   <div className="w-20 h-[1px] bg-border"></div>
                   <span className="text-[10px] font-black uppercase tracking-[0.5em]">Saif Studios • 2026</span>
                   <div className="w-20 h-[1px] bg-border"></div>
                </motion.div>
              )}
            </div>

            <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-5 w-full", isMockView && "max-w-md mx-auto mt-20")}>
              <button onClick={handleDownload} disabled={!ssid} className="flex items-center justify-center gap-3 px-10 py-6 rounded-[2rem] bg-foreground text-background font-black text-lg hover:scale-[1.03] active:scale-[0.97] transition-all disabled:opacity-30 shadow-xl shadow-foreground/10 group"><Download size={22} className="group-hover:-translate-y-1 transition-transform" />GET PNG</button>
              <button onClick={handlePrint} disabled={!ssid} className="flex items-center justify-center gap-3 px-10 py-6 rounded-[2rem] bg-background border-2 border-border font-black text-lg hover:bg-muted transition-all disabled:opacity-30"><Printer size={22} />PRINT CARD</button>
            </div>

            <motion.div whileHover={{ scale: 1.02 }} className={cn("glass rounded-[2.5rem] p-8 flex items-center justify-between gap-6 print:hidden shadow-xl", isMockView && "max-w-md mx-auto w-full")}>
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-inner"><Smartphone size={24} /></div>
                <div>
                  <p className="text-lg font-black tracking-tight">Copy Details</p>
                  <p className="text-xs font-bold text-muted-foreground opacity-60">Perfect for text sharing</p>
                </div>
              </div>
              <button onClick={copyToClipboard} disabled={!ssid} className={cn("min-w-32 py-4 rounded-2xl transition-all duration-500 font-black text-sm uppercase tracking-widest", isCopied ? "bg-green-500 text-white shadow-xl shadow-green-500/30 scale-105" : "bg-muted border border-border hover:border-primary/30 hover:bg-background")}>{isCopied ? "Success ✓" : "Copy All"}</button>
            </motion.div>
          </section>
        </div>
      </main>

      <footer className="container mx-auto px-6 py-16 border-t border-border mt-20 relative z-10 text-center md:text-left">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="space-y-2"><p className="text-[11px] font-black uppercase tracking-[0.5em] opacity-30">Designed by Saif</p><p className="text-[10px] font-bold text-muted-foreground opacity-60">© 2026 GuestPass • Your Privacy, Our Priority</p></div>
          <div className="flex items-center gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground"><a href="#" className="hover:text-primary transition-all">Privacy</a><a href="#" className="hover:text-primary transition-all">GitHub</a><a href="#" className="hover:text-primary transition-all">Terms</a></div>
        </div>
      </footer>

      <style>{`
        @keyframes gradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        .animate-gradient { animation: gradient 6s linear infinite; }
        @media print {
          body { background: white !important; color: black !important; padding: 0 !important; }
          .glass { background: white !important; border: none !important; box-shadow: none !important; }
          header, footer, section:first-child, .print:hidden, .fixed { display: none !important; }
          #printable-card { border: 2px solid #000 !important; width: 4.5in !important; margin: 2rem auto !important; transform: none !important; position: relative !important; top: 0 !important; left: 0 !important; }
        }
      `}</style>
    </div>
  );
}
