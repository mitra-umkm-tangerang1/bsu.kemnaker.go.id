import React, {useState} from 'react';
import {Plus, Minus} from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question:
      'Bagaimana cara mengetahui apakah terdaftar sebagai penerima BSU 2026?',
    answer:
      'Pekerja/buruh dapat memantau informasi resmi melalui laman bsu.kemnaker.go.id serta melakukan pengecekan menggunakan Nomor Induk Kependudukan (NIK) pada fitur Cek NIK Penerima setelah mekanisme pengecekan status penerima BSU 2026 diumumkan secara resmi oleh Kementerian Ketenagakerjaan.',
  },
  {
    question: 'Bagaimana cara mendaftar sebagai penerima BSU 2026?',
    answer:
      'Penyaluran BSU 2026 tidak melalui pendaftaran mandiri oleh pekerja. Data calon penerima Bantuan Subsidi Gaji/Upah bersumber dari data kepesertaan aktif BPJS Ketenagakerjaan kategori Peserta Penerima Upah (PU) sampai dengan bulan Agustus 2026 yang memenuhi persyaratan sesuai ketentuan Permenaker Nomor 16 Tahun 2026.',
  },
  {
    question:
      'Mengapa BSU belum cair meskipun nomor rekening sudah didaftarkan perusahaan ke BPJS Ketenagakerjaan?',
    answer:
      'Dana BSU disalurkan secara bertahap setelah melalui proses verifikasi dan validasi data oleh BPJS Ketenagakerjaan serta pemadanan data oleh Kementerian Ketenagakerjaan. Pastikan rekening bank yang terdaftar berstatus aktif, menggunakan nama yang sesuai dengan NIK/KTP, dan pekerja memenuhi seluruh kriteria penerima BSU 2026.',
  },
  {
    question: 'Apakah BSU saya bisa cair setelah saya terkena PHK?',
    answer:
      'Pekerja/buruh yang tetap tercatat sebagai peserta aktif BPJS Ketenagakerjaan kategori Penerima Upah (PU) sampai dengan batas waktu yang ditetapkan (Agustus 2026) dan memenuhi persyaratan gaji/upah serta ketentuan lainnya tetap berpeluang masuk dalam daftar calon penerima sesuai hasil verifikasi data.',
  },
  {
    question: 'Apa kendala yang menyebabkan BSU tidak cair?',
    answer:
      'Beberapa kendala umum antara lain data NIK tidak padan dengan data kependudukan, rekening bank tidak aktif/tutup/pasif atau tidak sesuai dengan nama pemilik NIK, gaji/upah melebihi batas ketentuan, sedang menerima bantuan PKH pada periode sebelum penyaluran, atau tercatat sebagai ASN/TNI/Polri.',
  },
  {
    question: 'Berapa besaran BSU yang diterima?',
    answer:
      'Besaran Bantuan Subsidi Upah (BSU) 2026 adalah uang tunai sebesar Rp300.000,- per bulan selama 3 bulan, yang dibayarkan sekaligus dengan total sebesar Rp900.000,-.',
  },
  {
    question: 'Berapa batas maksimal gaji/upah untuk menerima BSU?',
    answer:
      'Penerima BSU harus memiliki gaji/upah paling banyak sebesar Rp3.500.000,00 (tiga juta lima ratus ribu rupiah) per bulan atau paling banyak sebesar UMP/UMK setempat.',
  },
  {
    question: 'Apakah pelajar bisa mendapatkan BSU?',
    answer:
      'BSU ditujukan bagi pekerja/buruh Warga Negara Indonesia yang bekerja dan terdaftar sebagai peserta aktif BPJS Ketenagakerjaan kategori Peserta Penerima Upah (PU). Pelajar yang tidak berstatus sebagai pekerja/buruh peserta aktif PU BPJS Ketenagakerjaan tidak termasuk sasaran penerima BSU.',
  },
  {
    question:
      'Bagaimana ketetapan penerima BSU bagi pekerja dengan gaji UMP/UMK?',
    answer:
      'Bagi pekerja/buruh di wilayah dengan Upah Minimum Provinsi (UMP) atau Upah Minimum Kabupaten/Kota (UMK) di atas Rp3.500.000,00, batas maksimal gaji/upah yang digunakan untuk persyaratan penerima BSU adalah sebesar UMP atau UMK yang berlaku di wilayah tempat bekerja.',
  },
  {
    question: 'Apakah pekerja informal/BPU bisa mendapatkan BSU?',
    answer:
      'Sesuai ketentuan persyaratan penerima BSU 2026, program ini diperuntukkan bagi peserta aktif jaminan sosial ketenagakerjaan BPJS Ketenagakerjaan kategori Peserta Penerima Upah (PU), sehingga peserta kategori Bukan Penerima Upah (BPU)/pekerja informal tidak termasuk dalam kategori penerima BSU ini.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="pusat-bantuan"
      className="w-full bg-white pt-14 pb-10 sm:pt-16 sm:pb-12 scroll-mt-16"
    >
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <h2 className="text-[25px] sm:text-[28px] font-bold text-[#15416E] leading-[1.3] mb-8">
          Pertanyaan yang Sering
          <br className="sm:hidden" /> Diajukan (FAQ)
        </h2>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-xl border border-[#DCE3EC] bg-white transition-colors hover:border-[#C2CEDD]"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-4.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15416E] rounded-xl"
                >
                  <span className="text-[15.5px] sm:text-[16px] font-medium text-[#15416E] leading-[1.5]">
                    {item.question}
                  </span>
                  <span className="shrink-0 text-[#15416E]" aria-hidden="true">
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-5 pt-1 text-[14.5px] sm:text-[15px] leading-[1.75] text-[#3B4754] border-t border-slate-100">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
