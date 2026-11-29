import React, {useEffect, useRef, useState} from 'react';
import {X, Search, ShieldAlert} from 'lucide-react';

interface CekNikModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CekNikModal: React.FC<CekNikModalProps> = ({isOpen, onClose}) => {
  const [nik, setNik] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setShowVideo(false);
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseAll();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleCloseAll = () => {
    setShowVideo(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    onClose();
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nik.replace(/\D/g, '');
    if (cleaned.length !== 16) {
      setErrorMsg('NIK harus terdiri dari 16 digit angka sesuai KTP.');
      return;
    }
    setErrorMsg('');
    setShowVideo(true);

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.currentTime = 0;
      videoEl.muted = false;
      videoEl.volume = 1;
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          videoEl.muted = true;
          videoEl.play().catch(() => {});
        });
      }
    }
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4 ${
          showVideo ? 'hidden' : ''
        }`}
        onClick={handleCloseAll}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cek-nik-modal-title"
      >
        <div
          className="w-full max-w-md rounded-xl bg-white shadow-xl border border-slate-200 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-6 py-4 bg-[#15416E] text-white">
            <h3 id="cek-nik-modal-title" className="text-[17px] font-semibold">
              Cek NIK Penerima BSU 2026
            </h3>
            <button
              type="button"
              onClick={handleCloseAll}
              aria-label="Tutup jendela Cek NIK"
              className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-5">
            <p className="text-[14px] leading-relaxed text-[#3B4754]">
              Masukkan 16 digit Nomor Induk Kependudukan (NIK) untuk memeriksa
              status pengumuman verifikasi Bantuan Subsidi Upah (BSU) 2026.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="nik-input"
                  className="block text-[13px] font-semibold text-[#15416E] mb-1.5"
                >
                  Nomor Induk Kependudukan (NIK)
                </label>
                <input
                  id="nik-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={16}
                  value={nik}
                  onChange={(e) => {
                    setNik(e.target.value.replace(/\D/g, ''));
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Contoh: 3174012345670001"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-[15px] text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0088CC] focus:border-[#0088CC]"
                />
                {errorMsg && (
                  <p className="mt-1.5 text-[13px] text-red-600">{errorMsg}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#15416E] hover:bg-[#103356] text-white font-semibold py-2.5 px-4 text-[15px] transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
                Cek Status NIK
              </button>
            </form>

            <div className="flex items-start gap-2.5 rounded-lg bg-amber-50 border border-amber-200 px-3.5 py-3 text-[12.5px] leading-relaxed text-amber-900">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                Pastikan tidak memberikan data pribadi atau OTP melalui tautan
                tidak resmi di luar domain <strong>kemnaker.go.id</strong>.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Video Overlay (kept mounted for instant synchronous autoplay on submit) */}
      <div
        className={
          showVideo
            ? 'fixed inset-0 z-[60] bg-black flex flex-col items-center justify-center'
            : 'hidden'
        }
        role="dialog"
        aria-modal="true"
        aria-label="Tutorial pencairan BSU"
      >
        <div className="w-full flex items-center justify-between px-4 py-3 bg-black/80 text-white z-10">
          <span className="text-sm font-medium truncate">
            Tutorial pencairan BSU
          </span>
          <button
            type="button"
            onClick={handleCloseAll}
            aria-label="Tutup video"
            className="p-2 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 w-full flex items-center justify-center bg-black overflow-hidden">
          <video
            ref={videoRef}
            preload="auto"
            playsInline
            controls
            loop
            className="w-full h-full max-h-[calc(100vh-52px)] object-contain"
          >
            <source
              src="/assets/aistudio/Tutorial_pencairan_BSU_68c544d3"
              type="video/mp4"
            />
          </video>
        </div>
      </div>
    </>
  );
};
