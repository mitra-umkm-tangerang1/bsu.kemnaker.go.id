import React from 'react';

interface EligibilitySectionProps {
  onOpenPermenaker: () => void;
}

const SYARAT_LIST = [
  'Warga Negara Indonesia yang dibuktikan dengan Nomor Induk Kependudukan.',
  'Peserta Aktif program jaminan sosial ketenagakerjaan BPJS Ketenagakerjaan kategori Peserta Penerima Upah (PU) sampai dengan bulan Agustus 2026',
  'Menerima Gaji/Upah paling banyak sebesar Rp3.500.000,00 (tiga juta lima ratus ribu rupiah) per bulan atau sebesar UMP/UMK',
  'Diprioritaskan bagi pekerja/buruh yang tidak sedang menerima Program Keluarga Harapan (PKH) pada periode sebelum penyaluran BSU dilakukan.',
  'Bukan merupakan Aparatur Sipil Negara, prajurit Tentara Nasional Indonesia, dan anggota Kepolisian Negara Republik Indonesia.',
];

export const EligibilitySection: React.FC<EligibilitySectionProps> = ({
  onOpenPermenaker,
}) => {
  return (
    <section id="syarat" className="w-full bg-[#F4F6F9] py-12 sm:py-16 scroll-mt-16">
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <h2 className="text-[25px] sm:text-[28px] font-normal text-[#15416E] mb-8">
          Syarat Penerima BSU 2026
        </h2>

        <ul className="list-disc pl-8 space-y-5 text-[15.5px] sm:text-[16px] leading-[1.8] text-[#2B3440] font-light text-justify marker:text-[#2B3440]">
          {SYARAT_LIST.map((item, idx) => (
            <li key={idx} className="pl-2">
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-8 pl-6 text-[14px] sm:text-[14.5px] leading-[1.8] text-[#2B3440] italic font-normal">
          Apabila di kemudian hari ditemukan bahwa penerima BSU ternyata tidak
          memenuhi persyaratan, maka yang bersangkutan wajib mengembalikan dana
          BSU yang diterima ke Kas Negara. Permenaker Nomor 10 Tahun 2022 yang
          diubah terakhir dengan{' '}
          <button
            type="button"
            onClick={onOpenPermenaker}
            className="text-[#0088CC] hover:text-[#006CA3] hover:underline italic font-normal cursor-pointer focus-visible:outline-2 focus-visible:outline-[#15416E] rounded-sm text-left"
          >
            Permenaker Nomor 16 Tahun 2026
          </button>
        </p>
      </div>
    </section>
  );
};
