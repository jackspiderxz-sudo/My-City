import React, {useEffect, useRef, useState} from 'react';
import QRCode from 'qrcode';
import {Download, QrCode} from 'lucide-react';
import type {Language} from '../data/dindigulData';

interface DemoQRCodeProps {
  language: Language;
}

export const DemoQRCode: React.FC<DemoQRCodeProps> = ({language}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [liveUrl, setLiveUrl] = useState('https://dindigul.nic.in/');
  const [qrReady, setQrReady] = useState(false);

  useEffect(() => {
    const currentUrl =
      typeof window !== 'undefined'
        ? window.location.href
        : 'https://dindigul.nic.in/';
    setLiveUrl(currentUrl);

    if (!canvasRef.current) return;

    QRCode.toCanvas(
      canvasRef.current,
      currentUrl,
      {
        width: 176,
        margin: 2,
        color: {
          dark: '#0A2540',
          light: '#FFFFFF',
        },
        errorCorrectionLevel: 'M',
      },
      (err) => {
        if (!err) {
          setQrReady(true);
        }
      },
    );
  }, []);

  const handleDownloadQR = () => {
    if (!canvasRef.current) return;
    try {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = 'dindigul-live-pwa-qr.png';
      link.click();
    } catch {
      // Ignore download errors in restricted environments
    }
  };

  return (
    <div className="rounded-2xl bg-[#0A2540] text-white border border-[#D4AF37]/60 p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row items-center gap-4">
        {/* Local Canvas QR Code Frame */}
        <div className="p-2.5 rounded-xl bg-white border-2 border-[#D4AF37] shadow-sm shrink-0">
          <canvas
            ref={canvasRef}
            width={176}
            height={176}
            aria-label={
              language === 'ta'
                ? 'திண்டுக்கல் மாவட்ட ஆப் நிறுவல் QR குறியீடு'
                : 'Dindigul District PWA Install QR Code'
            }
            className="w-[144px] h-[144px] sm:w-[152px] sm:h-[152px] block"
          />
        </div>

        {/* Executive Demo Instructions */}
        <div className="flex-1 min-w-0 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#F3D36B] tracking-wide">
            <QrCode className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {language === 'ta'
                ? 'அதிகாரிகள் நேரடி செயல்விளக்க QR'
                : 'EXECUTIVE LIVE DEMO QR CODE'}
            </span>
          </div>

          <h3 className="font-display text-sm sm:text-[15px] font-bold text-white mt-1">
            {language === 'ta'
              ? 'ஸ்கேன் செய்து மொபைலில் நிறுவவும்'
              : 'Scan to Install PWA on Your Phone'}
          </h3>

          <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
            {language === 'ta'
              ? 'மாவட்ட ஆட்சியரகம் மற்றும் NIC அதிகாரிகள் நேரடி செயல்விளக்கத்தின் போது தங்கள் மொபைலில் உடனே ஸ்கேன் செய்து ஆப்-ஐப் பரிசோதிக்கலாம்.'
              : 'Collectorate and NIC officials can scan directly from this screen during live demonstrations to launch and install the PWA instantly.'}
          </p>

          <div className="mt-2.5 px-2.5 py-1.5 rounded-lg bg-[#061526] border border-white/10 font-mono-tabular text-[10.5px] text-slate-300 truncate">
            {liveUrl}
          </div>

          {qrReady && (
            <button
              type="button"
              onClick={handleDownloadQR}
              className="mt-3 inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#E2BE48] text-[#0A2540] text-xs font-bold transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {language === 'ta' ? 'QR பதிவிறக்கம் (PNG)' : 'Download QR (PNG)'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
