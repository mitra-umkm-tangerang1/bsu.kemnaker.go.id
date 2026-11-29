import React from 'react';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="beranda"
      className="relative w-full overflow-hidden bg-[#dfe3ec] min-h-[540px] sm:min-h-[600px] md:min-h-[640px] flex items-end"
    >
      {/* Hero Photograph */}
      <img
        src="/src/assets/images/hero_bsu_kemnaker_1795978893770.jpg"
        alt="Pejabat Kementerian Ketenagakerjaan Republik Indonesia berdialog bersama pekerja Indonesia"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-[center_18%]"
      />

      {/* Subtle Bottom Contrast Scrim for Subtitle Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/55 via-black/20 to-transparent pointer-events-none"
      />

      {/* Hero Overlay Copy */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-6 pb-16 sm:pb-20 pt-36">
        <h1 className="text-[38px] sm:text-[46px] md:text-[52px] font-extrabold uppercase tracking-[0.01em] leading-[1.08] text-[#112438] hero-title-shadow max-w-xl">
          BANTUAN SUBSIDI
          <br />
          UPAH 2026
        </h1>
        <p className="mt-4 text-[19px] sm:text-[21px] md:text-[22px] font-normal leading-[1.4] text-white hero-subtitle-shadow max-w-lg">
          Dukungan Pemerintah untuk Pekerja/Buruh Indonesia
        </p>
      </div>
    </section>
  );
};
