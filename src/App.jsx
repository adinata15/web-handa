import { useState, useEffect } from 'react'
import { FaWhatsapp, FaInstagram, FaTiktok, FaLinkedinIn, FaMoon, FaSun } from 'react-icons/fa'

const THEME_KEY = 'dr-handayani-theme'
const WHATSAPP_NUMBER = '6587532354' // Country code + number, no + or spaces

const SOCIAL_LINKS = {
  whatsapp: `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}`,
  instagram: 'https://www.instagram.com/handa546392@gmail.com',
  tiktok: 'https://tiktok.com/@tanyadokterhanda',
  linkedin: 'https://linkedin.com/in/hyanihanda',
}
// href="https://api.whatsapp.com/send?phone=6282165767138"
// https://wa.me/
function App() {
  const [faqOpen, setFaqOpen] = useState(null)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light')
  }, [isDark])

  const toggleTheme = () => setIsDark((prev) => !prev)

  const handleFaqToggle = (id) => {
    setFaqOpen((prev) => (prev === id ? null : id))
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    const text = [
      `*Permintaan janji temu*`,
      ``,
      `Nama: ${formData.name}`,
      `Email: ${formData.email}`,
      `No. HP: ${formData.phone}`,
      ``,
      `Pesan:`,
      formData.message,
    ].join('\n')
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const expertise = [
    { title: 'Kunjungan anak sehat', desc: 'Pemeriksaan berkala untuk memantau tumbuh kembang dan imunisasi. Kami mendukung kesehatan anak Anda dari bayi hingga remaja.' },
    { title: 'Imunisasi', desc: 'Jadwal imunisasi sesuai usia mengikuti panduan nasional. Kami membahas manfaat dan menjawab kekhawatiran Anda.' },
    { title: 'Penilaian tumbuh kembang', desc: 'Skrining dan bimbingan untuk milestone, perilaku, dan belajar. Deteksi dini membantu dukungan yang tepat waktu.' },
    { title: 'Penyakit akut', desc: 'Evaluasi dan tata laksana infeksi anak umum, demam, gejala saluran napas dan pencernaan, serta cedera ringan.' },
    { title: 'Alergi & asma', desc: 'Diagnosis dan tata laksana alergi, eksim, dan asma agar anak tetap aktif dan nyaman.' },
    { title: 'Perawatan bayi baru lahir', desc: 'Dukungan untuk orang tua baru: menyusui, tidur, tumbuh kembang, dan skrining bayi. Kami siap sejak minggu pertama kehidupan.' },
  ]

  const capabilities = [
    'Pemeriksaan kesehatan rutin dan pemantauan tumbuh kembang',
    'Imunisasi anak',
    'Demam, batuk, pilek, dan infeksi umum',
    'Eksim, alergi, dan asma',
    'Konsultasi menyusui, tidur, dan perilaku',
    'Masalah tumbuh kembang dan sekolah',
  ]

  const valueProps = [
    { title: 'Pendekatan ramah anak', text: 'Lingkungan yang tenang dan menenangkan agar anak merasa aman. Kami meluangkan waktu mendengarkan Anda dan anak.' },
    { title: 'Perawatan berbasis bukti', text: 'Rekomendasi berdasarkan panduan terkini, disesuaikan dengan kebutuhan anak dan preferensi keluarga.' },
    { title: 'Kontinuitas perawatan', text: 'Bertemu dokter yang sama bila memungkinkan membangun kepercayaan dan memudahkan tindak lanjut jangka panjang.' },
    { title: 'Kemitraan dengan orang tua', text: 'Kami bekerja sama dengan Anda dalam menyusui, tidur, perilaku, dan tumbuh kembang, dengan nasihat yang jelas dan praktis.' },
  ]

  const faqs = [
    { id: 1, q: 'Apakah bisa menggunakan asuransi atau BPJS?', a: 'Banyak konsultasi dan tindakan dapat diklaim. Klinik kami dapat membantu pra-autorisasi dan klaim. Silakan tanyakan saat booking.' },
    { id: 2, q: 'Kondisi apa saja yang ditangani?', a: 'Saya menangani anak dari lahir hingga remaja: perawatan rutin, imunisasi, penyakit akut (infeksi, demam, batuk, dll.), alergi, asma, eksim, masalah tumbuh kembang dan perilaku, serta konsultasi umum anak.' },
    { id: 3, q: 'Kapan sebaiknya membawa anak ke dokter anak?', a: 'Pertimbangkan kunjungan untuk pemeriksaan rutin dan imunisasi, demam persisten atau tinggi, sulit napas, sulit makan, mengantuk tidak wajar, ruam, atau jika Anda khawatir tentang tumbuh kembang atau perilaku. Jika ragu, silakan hubungi dan tanyakan.' },
    { id: 4, q: 'Apakah perlu surat rujukan?', a: 'Tidak perlu rujukan. Anda bisa buat janji langsung. Jika ada hasil lab atau surat dari dokter lain, bawalah saat kunjungan.' },
    { id: 5, q: 'Apa yang terjadi pada kunjungan pertama?', a: "Kami akan membahas riwayat anak, keluhan saat ini, dan hasil pemeriksaan sebelumnya. Saya mungkin menyarankan pemeriksaan lanjutan atau kontrol. Kita sepakat rencana perawatan dan saya jawab pertanyaan Anda." },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white border-b border-stone-200 dark:bg-stone-800 dark:border-stone-600">
        <div className="max-w-container mx-auto px-4 py-4 flex items-center justify-between">
          <a href="#home" className="font-serif text-2xl md:text-3xl font-normal text-stone-900 dark:text-stone-100 no-underline hover:text-blue-800 dark:hover:text-green-400 hover:no-underline">
            Dr. Handayani
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-stone-200 dark:bg-stone-600 text-stone-700 dark:text-stone-200 hover:bg-stone-300 dark:hover:bg-stone-500 transition"
          >
            {isDark ? <FaSun className="w-5 h-5" aria-hidden /> : <FaMoon className="w-5 h-5" aria-hidden />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="py-16 md:py-24 bg-white dark:bg-stone-800">
          <div className="max-w-container mx-auto px-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12 xl:gap-16">
              <div className="flex-1 min-w-0 max-w-2xl">
                <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 dark:text-stone-400 mb-2">
                  Mendampingi perjalanan kesehatan anak Anda dengan penuh perhatian dan kejelasan
                </p>
                <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal leading-tight text-stone-900 dark:text-stone-100 mb-4">
                  Layanan dokter anak untuk kesehatan dan tumbuh kembang buah hati Anda
                </h1>
                <p className="text-stone-600 dark:text-stone-300 mb-3">
                  Saya dokter spesialis anak dengan fokus pada perawatan preventif, penyakit akut, dan dukungan tumbuh kembang dari bayi hingga remaja.
                  Baik untuk pemeriksaan rutin, imunisasi, atau keluhan tertentu, kami siap mendampingi Anda.
                </p>
                <p className="text-sm text-stone-600 dark:text-stone-300 mb-6">
                  Janji temu hari yang sama dan darurat tersedia. Kami bantu pra-autorisasi dan klaim asuransi.
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  <a href="#contact" className="inline-block py-3 px-6 font-semibold rounded-md bg-blue-800 dark:bg-green-500 text-white dark:text-white no-underline hover:bg-blue-700 dark:hover:bg-green-400 hover:text-white dark:hover:text-white transition">
                    Buat janji temu
                  </a>
                  <a href="#expertise" className="inline-block py-3 px-6 font-semibold rounded-md bg-transparent text-blue-800 dark:text-green-400 border-2 border-blue-800 dark:border-green-500 no-underline hover:bg-blue-800 dark:hover:bg-green-500 hover:text-white transition">
                    Layanan kami
                  </a>
                </div>
                <ul className="list-none grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-x-6 gap-y-2 text-sm text-stone-600 dark:text-stone-300 [&>li]:before:content-['✓_'] [&>li]:before:text-blue-800 [&>li]:dark:before:text-green-400 [&>li]:before:font-semibold">
                  <li>Perawatan berbasis keluarga dan bukti ilmiah</li>
                  <li>Janji temu hari yang sama atau darurat</li>
                  <li>Penjelasan dan rencana perawatan yang jelas</li>
                  <li>Dukungan asuransi dan klaim</li>
                </ul>
              </div>
              <div className="flex flex-1 flex-shrink-0 lg:min-w-[320px] xl:min-w-[400px] flex items-center justify-center mt-10 lg:mt-0">
                <div className="relative w-full aspect-square max-w-md rounded-lg overflow-hidden bg-stone-100 dark:bg-stone-700 flex items-center justify-center">
                  <img
                    src="/test.png"
                    alt="Dr. Handayani"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="expertise" className="py-16 md:py-24 bg-stone-50 dark:bg-stone-900">
          <div className="max-w-container mx-auto px-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 dark:text-stone-400 mb-2">Layanan yang kami tawarkan</p>
            <h2 className="font-serif text-2xl md:text-3xl font-normal leading-snug text-stone-900 dark:text-stone-100 mb-4">Layanan kami</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {expertise.map((item, i) => (
                <article key={i} className="bg-white dark:bg-stone-800 p-6 rounded-lg border border-stone-200 dark:border-stone-600 hover:shadow-md transition">
                  <h3 className="font-serif text-xl font-normal mb-2 text-stone-900 dark:text-stone-100">{item.title}</h3>
                  <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-16 md:py-24 bg-white dark:bg-stone-800">
          <div className="max-w-container mx-auto px-4 max-w-3xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 dark:text-stone-400 mb-2">Dokter di balik perawatan Anda</p>
            <h2 className="font-serif text-2xl md:text-3xl font-normal leading-snug text-stone-900 dark:text-stone-100 mb-4">Profil dokter</h2>
            <div>
              <p className="font-semibold text-blue-800 dark:text-green-400 mb-1">Dokter Spesialis Anak</p>
              <p className="text-sm text-stone-600 dark:text-stone-300 mb-2">MBBS, MRCPCH (UK), DCH, FAMS (Paediatrics)</p>
              <p className="text-sm text-stone-600 dark:text-stone-300 mb-4">Bahasa: Indonesia, English, Mandarin</p>
              <p className="mb-4 text-stone-900 dark:text-stone-100">
                Saya dokter spesialis anak konsultan dengan keahlian di bidang anak umum, tumbuh kembang, dan perawatan akut. Saya percaya pada kedokteran berbasis keluarga dan bukti ilmiah, serta mendukung orang tua dengan nasihat yang jelas dan praktis.
              </p>
              <p className="mb-4 text-stone-900 dark:text-stone-100">
                Saya pernah berpraktik di rumah sakit pemerintah dan swasta, dan berkomitmen pada kontinuitas perawatan—mendampingi anak Anda baik saat kontrol rutin maupun saat sakit, agar kita bisa membangun kemitraan jangka panjang untuk kesehatan keluarga Anda.
              </p>
              <a href="#contact" className="inline-block py-3 px-6 font-semibold rounded-md bg-blue-800 dark:bg-green-500 text-white dark:text-white no-underline hover:bg-blue-700 dark:hover:bg-green-400 hover:text-white dark:hover:text-white transition mt-2">
                Buat janji temu
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-stone-50 dark:bg-stone-900">
          <div className="max-w-container mx-auto px-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 dark:text-stone-400 mb-2">Kondisi yang kami tangani</p>
            <h2 className="font-serif text-2xl md:text-3xl font-normal leading-snug text-stone-900 dark:text-stone-100 mb-4">Fokus layanan kami</h2>
            <p className="text-stone-600 dark:text-stone-300 max-w-[60ch] mb-6">
              Kami melayani anak dengan beragam keluhan. Jika Anda ragu apakah kami bisa membantu, silakan hubungi atau kirim pesan.
            </p>
            <ul className="list-none grid grid-cols-1 sm:grid-cols-2 gap-2 [&>li]:pl-6 [&>li]:relative [&>li]:text-stone-600 [&>li]:dark:text-stone-300 [&>li]:before:content-['•'] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-blue-800 [&>li]:dark:before:text-green-400 [&>li]:before:font-bold">
              {capabilities.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white dark:bg-stone-800">
          <div className="max-w-container mx-auto px-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 dark:text-stone-400 mb-2">Pendekatan kami</p>
            <h2 className="font-serif text-2xl md:text-3xl font-normal leading-snug text-stone-900 dark:text-stone-100 mb-4">Yang bisa Anda harapkan</h2>
            <p className="text-stone-600 dark:text-stone-300 max-w-[60ch] mb-6">
              Kami berupaya memberikan perawatan yang menyeluruh, menenangkan, dan disesuaikan dengan anak serta keluarga Anda.
            </p>
            <ul className="list-none">
              {valueProps.map((item, i) => (
                <li key={i} className="py-4 border-b border-stone-200 dark:border-stone-600 last:border-0 text-stone-600 dark:text-stone-300">
                  <strong className="text-stone-900 dark:text-stone-100">{item.title}</strong> — {item.text}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-blue-800 dark:bg-green-600 text-white">
          <div className="max-w-container mx-auto px-4">
            <div className="max-w-xl mx-auto text-center">
              <h2 className="font-serif text-2xl md:text-3xl font-normal leading-snug text-white mb-2">
                Khawatir dengan kesehatan anak Anda?
              </h2>
              <p className="mb-6 opacity-95">
                Buat janji konsultasi atau minta second opinion. Kami siap mendukung Anda dan buah hati.
              </p>
              <a href="#contact" className="inline-block py-3 px-6 font-semibold rounded-md bg-white text-blue-800 dark:text-green-600 no-underline hover:bg-stone-100 dark:hover:bg-stone-200 transition">
                Buat janji temu
              </a>
            </div>
          </div>
        </section>

        <section id="faq" className="py-16 md:py-24 bg-stone-50 dark:bg-stone-900">
          <div className="max-w-container mx-auto px-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 dark:text-stone-400 mb-2">Pertanyaan umum</p>
            <h2 className="font-serif text-2xl md:text-3xl font-normal leading-snug text-stone-900 dark:text-stone-100 mb-4">Tanya jawab</h2>
            <div className="mt-4">
              {faqs.map((faq) => (
                <div key={faq.id} className="border-b border-stone-200 dark:border-stone-600">
                  <button
                    type="button"
                    className="w-full flex items-center justify-between py-4 text-left text-base font-semibold text-stone-900 dark:text-stone-100 bg-transparent border-none cursor-pointer hover:text-blue-800 dark:hover:text-green-400"
                    onClick={() => handleFaqToggle(faq.id)}
                    aria-expanded={faqOpen === faq.id}
                  >
                    {faq.q}
                    <span className="text-xl text-blue-800 dark:text-green-400 shrink-0 ml-4" aria-hidden>{faqOpen === faq.id ? '−' : '+'}</span>
                  </button>
                  {faqOpen === faq.id && (
                    <div className="pb-4">
                      <p className="text-stone-600 dark:text-stone-300 text-sm m-0">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-16 md:py-24 bg-white dark:bg-stone-800">
          <div className="max-w-container mx-auto px-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 dark:text-stone-400 mb-2">Hubungi kami</p>
            <h2 className="font-serif text-2xl md:text-3xl font-normal leading-snug text-stone-900 dark:text-stone-100 mb-4">Kontak</h2>
            <p className="mb-6 text-stone-600 dark:text-stone-300">
              Untuk membuat janji dengan dokter anak kami, isi formulir di bawah atau hubungi{' '}
              <a href={`tel:+${WHATSAPP_NUMBER}`} className="text-blue-800 dark:text-green-400 underline">
                +{WHATSAPP_NUMBER.slice(0, 2)} {WHATSAPP_NUMBER.slice(2, 6)} {WHATSAPP_NUMBER.slice(6)}
              </a>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <form onSubmit={handleFormSubmit} className="[&_label]:block [&_label]:mb-4 [&_label]:font-medium [&_label]:text-sm [&_input]:block [&_input]:w-full [&_input]:mt-2 [&_input]:px-3 [&_input]:py-3 [&_input]:border [&_input]:border-stone-200 [&_input]:dark:border-stone-600 [&_input]:rounded-md [&_input]:bg-white [&_input]:dark:bg-stone-700 [&_input]:dark:text-stone-100 [&_input]:focus:outline-none [&_input]:focus:ring-2 [&_input]:focus:ring-blue-800 [&_input]:dark:focus:ring-green-500 [&_input]:focus:ring-offset-2 [&_textarea]:block [&_textarea]:w-full [&_textarea]:mt-2 [&_textarea]:px-3 [&_textarea]:py-3 [&_textarea]:border [&_textarea]:border-stone-200 [&_textarea]:dark:border-stone-600 [&_textarea]:rounded-md [&_textarea]:bg-white [&_textarea]:dark:bg-stone-700 [&_textarea]:dark:text-stone-100 [&_textarea]:focus:outline-none [&_textarea]:focus:ring-2 [&_textarea]:focus:ring-blue-800 [&_textarea]:dark:focus:ring-green-500 [&_textarea]:focus:ring-offset-2">
                <label>
                  Nama orang tua / wali <span className="text-red-600">*</span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                  />
                </label>
                <label>
                  Email Anda <span className="text-red-600">*</span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                  />
                </label>
                <label>
                  No. HP <span className="text-red-600">*</span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    required
                  />
                </label>
                <label>
                  Pesan (misal: tanggal yang diinginkan, usia anak, alasan kunjungan) <span className="text-red-600">*</span>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleFormChange}
                    required
                  />
                </label>
                <button type="submit" className="mt-2 inline-block py-3 px-6 font-semibold rounded-md bg-blue-800 dark:bg-green-500 text-white border-none cursor-pointer hover:bg-blue-700 dark:hover:bg-green-400 transition">
                  Minta janji temu
                </button>
              </form>
              <div className="text-sm [&_p]:mb-2 [&_p]:text-stone-900 [&_p]:dark:text-stone-100 [&_ul]:list-none [&_ul]:mb-5 [&_li]:mb-2 [&_.clinic-details_li]:text-stone-600 [&_.clinic-details_li]:dark:text-stone-300">
                <p><strong>Klinik</strong></p>
                <ul className="clinic-details [&_li]:mb-1">
                  <li>[Nama klinik]</li>
                  <li>[Alamat, Kota, Indonesia]</li>
                  <li><a href={`tel:+${WHATSAPP_NUMBER}`} className="text-blue-800 dark:text-green-400 no-underline hover:underline">+{WHATSAPP_NUMBER.slice(0, 2)} {WHATSAPP_NUMBER.slice(2, 6)} {WHATSAPP_NUMBER.slice(6)}</a></li>
                </ul>
                <p><strong>Media sosial</strong></p>
                <ul className="flex flex-wrap gap-4 list-none">
                  <li>
                    <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex items-center justify-center w-10 h-10 rounded-full border border-black dark:border-white bg-[#25D366] text-white dark:text-white no-underline hover:bg-[#20BD5A] transition">
                      <FaWhatsapp className="w-5 h-5" aria-hidden />
                    </a>
                  </li>
                  <li>
                    <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex items-center justify-center w-10 h-10 rounded-full border border-black dark:border-white bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#F77737] text-white dark:text-white no-underline hover:opacity-90 transition">
                      <FaInstagram className="w-5 h-5" aria-hidden />
                    </a>
                  </li>
                  <li>
                    <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="flex items-center justify-center w-10 h-10 rounded-full border border-black dark:border-white bg-neutral-900 text-white dark:text-white no-underline hover:bg-neutral-800 transition dark:bg-neutral-800 dark:hover:bg-neutral-700">
                      <FaTiktok className="w-5 h-5" aria-hidden />
                    </a>
                  </li>
                  <li>
                    <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex items-center justify-center w-10 h-10 rounded-full border border-black dark:border-white bg-[#0A66C2] text-white dark:text-white no-underline hover:bg-[#004182] transition">
                      <FaLinkedinIn className="w-5 h-5" aria-hidden />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-6 border-t border-stone-200 dark:border-stone-600 bg-stone-50 dark:bg-stone-900 mt-auto">
        <div className="max-w-container mx-auto px-4 text-center">
          <p className="text-sm text-stone-500 dark:text-stone-400">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
