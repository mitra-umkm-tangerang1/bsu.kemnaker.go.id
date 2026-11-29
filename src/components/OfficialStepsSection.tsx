import React from 'react';

interface OfficialStepsSectionProps {
  onOpenCekNik: () => void;
  onOpenPermenaker: () => void;
}

export const OfficialStepsSection: React.FC<OfficialStepsSectionProps> = ({
  onOpenCekNik,
  onOpenPermenaker,
}) => {
  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <section
      id="pengecekan-resmi"
      className="w-full bg-[#EBEEF3] py-14 sm:py-16 scroll-mt-16"
    >
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <div className="mb-10">
          <h2 className="inline-block pb-2 border-b-[2px] border-[#00A8E8] text-[24px] sm:text-[26px] font-normal text-[#1E2E42]">
            Langkah Pengecekan Resmi
          </h2>
        </div>

        <div className="space-y-8 pl-2">
          {/* Step 1 Card */}
          <div className="relative rounded-xl bg-[#F4F6F9] px-7 py-6 shadow-[0_6px_18px_rgba(15,23,42,0.08)] border border-white/80">
            <span
              aria-hidden="true"
              className="absolute -top-3.5 -left-3.5 w-11 h-11 rounded-full bg-[#224E78] text-white text-[17px] font-bold flex items-center justify-center shadow-sm tabular-nums"
            >
              1
            </span>
            <h3 className="pl-7 text-[18px] sm:text-[19px] font-bold text-[#1F2937]">
              Kunjungi website
            </h3>
            <div className="mt-2.5 pl-1">
              <button
                type="button"
                onClick={scrollToTop}
                className="text-[18px] sm:text-[19px] font-bold text-[#0088CC] hover:text-[#006CA3] hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-[#15416E] rounded-sm"
              >
                bsu.kemnaker.go.id
              </button>
            </div>
          </div>

          {/* Step 2 Card */}
          <div
            id="cek-nik"
            className="relative rounded-xl bg-[#F4F6F9] px-7 py-6 shadow-[0_6px_18px_rgba(15,23,42,0.08)] border border-white/80 scroll-mt-24"
          >
            <span
              aria-hidden="true"
              className="absolute -top-3.5 -left-3.5 w-11 h-11 rounded-full bg-[#224E78] text-white text-[17px] font-bold flex items-center justify-center shadow-sm tabular-nums"
            >
              2
            </span>
            <h3 className="pl-7 text-[18px] sm:text-[19px] font-bold text-[#1F2937]">
              Cek NIK Penerima
            </h3>
            <div className="mt-2.5 pl-1">
              <button
                type="button"
                onClick={onOpenCekNik}
                className="text-[18px] sm:text-[19px] font-bold text-[#0088CC] hover:text-[#006CA3] hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-[#15416E] rounded-sm"
              >
                Cek NIK
              </button>
            </div>
          </div>
        </div>

        {/* Dotted Blue Divider */}
        <hr className="my-11 border-0 border-t-2 border-dotted border-[#237AB6]" />

        {/* Data Source & Permenaker Box */}
        <div className="bg-[#DCE8EE] px-7 py-8 sm:px-9 sm:py-9 text-[15.5px] sm:text-[16px] leading-[1.9] text-[#2B3440] font-light">
          <p>
            Data calon penerima Bantuan Subsidi Gaji/Upah berasal dari BPJS
            Ketenagakerjaan. Lebih lanjut mengenai informasi kriteria, mekanisme
            dan tata cara BSU 2026 dapat dilihat pada{' '}
            <button
              type="button"
              onClick={onOpenPermenaker}
              className="text-[#0088CC] hover:text-[#006CA3] hover:underline italic font-normal cursor-pointer focus-visible:outline-2 focus-visible:outline-[#15416E] rounded-sm text-left"
            >
              Permenaker Nomor 16 Tahun 2026
            </button>
          </p>
        </div>
      </div>
    </section>
  );
};
