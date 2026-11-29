import React, {useEffect} from 'react';
import {X, FileText} from 'lucide-react';

interface PermenakerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PermenakerModal: React.FC<PermenakerModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="permenaker-modal-title"
    >
      <div
        className="w-full max-w-lg rounded-xl bg-white shadow-xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-[#15416E] text-white">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5" />
            <h3 id="permenaker-modal-title" className="text-[16px] font-semibold">
              Dasar Hukum & Ketentuan BSU 2026
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela regulasi"
            className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-[14px] leading-relaxed text-[#2B3440]">
          <p className="font-semibold text-[#15416E]">
            Permenaker Nomor 10 Tahun 2022 yang diubah terakhir dengan Permenaker
            Nomor 16 Tahun 2026
          </p>
          <p>
            Peraturan Menteri Ketenagakerjaan ini mengatur kriteria penerima,
            sumber data kepesertaan dari BPJS Ketenagakerjaan (kategori Penerima
            Upah / PU), besaran bantuan sebesar Rp300.000,- per bulan selama 3
            bulan yang dibayarkan sekaligus (Rp900.000,-), serta mekanisme
            penyaluran dan pengembalian dana apabila penerima tidak memenuhi
            persyaratan.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-[13.5px] text-[#3B4754]">
            <li>Sumber data calon penerima berasal dari BPJS Ketenagakerjaan.</li>
            <li>
              Penyaluran dilakukan setelah proses pemadanan dan verifikasi data
              resmi.
            </li>
            <li>
              Penerima yang tidak memenuhi syarat wajib mengembalikan dana BSU
              ke Kas Negara.
            </li>
          </ul>
          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-[#15416E] hover:bg-[#103356] text-white font-medium px-5 py-2 text-[14px] transition-colors cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
