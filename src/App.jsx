import { useState, useEffect } from 'react'
import { FaWhatsapp, FaInstagram, FaTiktok, FaLinkedinIn, FaMoon, FaSun } from 'react-icons/fa'

const THEME_KEY = 'dr-handayani-theme'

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
    console.log('Form submitted:', formData)
  }

  const expertise = [
    { title: 'Well-child visits', desc: "Regular check-ups to monitor growth, development, and immunisation. We support your child's health from infancy through adolescence." },
    { title: 'Vaccinations', desc: 'Age-appropriate immunisation schedules in line with national guidelines. We discuss benefits and address any concerns.' },
    { title: 'Developmental assessment', desc: 'Screening and guidance for milestones, behaviour, and learning. Early identification helps with timely support.' },
    { title: 'Acute illness', desc: 'Evaluation and management of common childhood infections, fever, respiratory and digestive symptoms, and minor injuries.' },
    { title: 'Allergies & asthma', desc: 'Diagnosis and management of allergies, eczema, and asthma so your child can stay active and comfortable.' },
    { title: 'Newborn care', desc: "Support for new parents: feeding, sleep, growth, and newborn screening. We're here from the first weeks of life." },
  ]

  const capabilities = [
    'Routine health checks and growth monitoring',
    'Childhood immunisations',
    'Fever, cough, colds and common infections',
    'Eczema, allergies and asthma',
    'Feeding, sleep and behaviour concerns',
    'Developmental and school-related issues',
  ]

  const valueProps = [
    { title: 'Child-friendly approach', text: 'A calm, reassuring environment so your child feels safe. We take time to listen to both you and your child.' },
    { title: 'Evidence-based care', text: "Recommendations based on current guidelines, tailored to your child's needs and your family's preferences." },
    { title: 'Continuity of care', text: 'Seeing the same doctor when possible helps build trust and allows better long-term follow-up.' },
    { title: 'Partnership with parents', text: 'We work with you on feeding, sleep, behaviour and development, and support you with clear, practical advice.' },
  ]

  const faqs = [
    { id: 1, q: 'Can I use insurance or MediSave?', a: 'Many consultations and procedures are claimable. Our clinic can assist with pre-authorisation and claims. We are on several insurance panels—please ask when booking.' },
    { id: 2, q: 'What conditions do you treat?', a: 'I see children from birth through adolescence for routine care, vaccinations, acute illness (infections, fever, cough, etc.), allergies, asthma, eczema, developmental and behavioural concerns, and general paediatric advice.' },
    { id: 3, q: 'When should I bring my child to see a paediatrician?', a: "Consider a visit for routine check-ups and vaccinations, persistent or high fever, breathing difficulty, poor feeding, unusual drowsiness, rash, or if you're worried about development or behaviour. When in doubt, it's fine to call and ask." },
    { id: 4, q: 'Do I need a referral?', a: 'No referral is required. You can book an appointment directly. If you have previous test results or letters from other doctors, bring them along.' },
    { id: 5, q: 'What happens at the first visit?', a: "We'll go through your child's history, current concerns, and any previous results. I may suggest further tests or follow-up. We'll agree on a care plan and answer your questions." },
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
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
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
                  Supporting your child's health journey with care and clarity
                </p>
                <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal leading-tight text-stone-900 dark:text-stone-100 mb-4">
                  Dedicated paediatric care for your child's health and development
                </h1>
                <p className="text-stone-600 dark:text-stone-300 mb-3">
                  I am a paediatrician with a focus on preventive care, acute illness, and developmental support from infancy through adolescence.
                  Whether you need routine check-ups, vaccinations, or help with a specific concern, we're here to guide you.
                </p>
                <p className="text-sm text-stone-600 dark:text-stone-300 mb-6">
                  Same-day and urgent appointments available. We assist with insurance pre-authorisation and claims.
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  <a href="#contact" className="inline-block py-3 px-6 font-semibold rounded-md bg-blue-800 dark:bg-green-500 text-white no-underline hover:bg-blue-700 dark:hover:bg-green-400 hover:text-white transition">
                    Make an appointment
                  </a>
                  <a href="#expertise" className="inline-block py-3 px-6 font-semibold rounded-md bg-transparent text-blue-800 dark:text-green-400 border-2 border-blue-800 dark:border-green-500 no-underline hover:bg-blue-800 dark:hover:bg-green-500 hover:text-white transition">
                    Our expertise
                  </a>
                </div>
                <ul className="list-none grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-x-6 gap-y-2 text-sm text-stone-600 dark:text-stone-300 [&>li]:before:content-['✓_'] [&>li]:before:text-blue-800 [&>li]:dark:before:text-green-400 [&>li]:before:font-semibold">
                  <li>Family-centred, evidence-based care</li>
                  <li>Same-day or urgent appointments</li>
                  <li>Clear explanations and care plans</li>
                  <li>Support with insurance and claims</li>
                </ul>
              </div>
              <div className="flex flex-1 flex-shrink-0 lg:min-w-[320px] xl:min-w-[400px] flex items-center justify-center mt-10 lg:mt-0">
                <div className="relative w-full aspect-square max-w-md rounded-lg overflow-hidden bg-stone-100 dark:bg-stone-700 flex items-center justify-center">
                  <img
                    src="/dummy.jpg"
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
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 dark:text-stone-400 mb-2">Care we offer</p>
            <h2 className="font-serif text-2xl md:text-3xl font-normal leading-snug text-stone-900 dark:text-stone-100 mb-4">Our expertise</h2>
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
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 dark:text-stone-400 mb-2">The doctor behind your care</p>
            <h2 className="font-serif text-2xl md:text-3xl font-normal leading-snug text-stone-900 dark:text-stone-100 mb-4">Our doctor</h2>
            <div>
              <p className="font-semibold text-blue-800 dark:text-green-400 mb-1">Consultant Paediatrician</p>
              <p className="text-sm text-stone-600 dark:text-stone-300 mb-2">MBBS, MRCPCH (UK), DCH, FAMS (Paediatrics)</p>
              <p className="text-sm text-stone-600 dark:text-stone-300 mb-4">Languages: English, Mandarin, [Other languages]</p>
              <p className="mb-4 text-stone-900 dark:text-stone-100">
                I am a consultant paediatrician with training in general paediatrics, developmental and acute care. I believe in family-centred, evidence-based medicine and in supporting parents with clear, practical advice.
              </p>
              <p className="mb-4 text-stone-900 dark:text-stone-100">
                I have worked in both public and private settings and am committed to continuity of care—seeing your child through routine visits and when they are unwell, so we can build a lasting partnership for your family's health.
              </p>
              <a href="#contact" className="inline-block py-3 px-6 font-semibold rounded-md bg-blue-800 dark:bg-green-500 text-white no-underline hover:bg-blue-700 dark:hover:bg-green-400 hover:text-white transition mt-2">
                Make an appointment
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-stone-50 dark:bg-stone-900">
          <div className="max-w-container mx-auto px-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 dark:text-stone-400 mb-2">Conditions we see</p>
            <h2 className="font-serif text-2xl md:text-3xl font-normal leading-snug text-stone-900 dark:text-stone-100 mb-4">Areas we focus on</h2>
            <p className="text-stone-600 dark:text-stone-300 max-w-[60ch] mb-6">
              We see children for a wide range of concerns. If you're unsure whether we can help, please call or send a message.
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
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 dark:text-stone-400 mb-2">Our approach</p>
            <h2 className="font-serif text-2xl md:text-3xl font-normal leading-snug text-stone-900 dark:text-stone-100 mb-4">What you can expect</h2>
            <p className="text-stone-600 dark:text-stone-300 max-w-[60ch] mb-6">
              We aim to provide care that is thorough, reassuring, and tailored to your child and your family.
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
                Concerned about your child's health?
              </h2>
              <p className="mb-6 opacity-95">
                Book a consultation or get a second opinion. We're here to support you and your child.
              </p>
              <a href="#contact" className="inline-block py-3 px-6 font-semibold rounded-md bg-white text-blue-800 dark:text-green-600 no-underline hover:bg-stone-100 dark:hover:bg-stone-200 transition">
                Make an appointment
              </a>
            </div>
          </div>
        </section>

        <section id="faq" className="py-16 md:py-24 bg-stone-50 dark:bg-stone-900">
          <div className="max-w-container mx-auto px-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 dark:text-stone-400 mb-2">Common questions</p>
            <h2 className="font-serif text-2xl md:text-3xl font-normal leading-snug text-stone-900 dark:text-stone-100 mb-4">Frequently asked questions</h2>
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
            <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 dark:text-stone-400 mb-2">Get in touch</p>
            <h2 className="font-serif text-2xl md:text-3xl font-normal leading-snug text-stone-900 dark:text-stone-100 mb-4">Contact</h2>
            <p className="mb-6 text-stone-600 dark:text-stone-300">
              To make an appointment with our paediatrician, fill in the form below or call us at{' '}
              <a href="tel:+6512345678" className="text-blue-800 dark:text-green-400 underline">+65 1234 5678</a>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <form onSubmit={handleFormSubmit} className="[&_label]:block [&_label]:mb-4 [&_label]:font-medium [&_label]:text-sm [&_input]:block [&_input]:w-full [&_input]:mt-2 [&_input]:px-3 [&_input]:py-3 [&_input]:border [&_input]:border-stone-200 [&_input]:dark:border-stone-600 [&_input]:rounded-md [&_input]:bg-white [&_input]:dark:bg-stone-700 [&_input]:dark:text-stone-100 [&_input]:focus:outline-none [&_input]:focus:ring-2 [&_input]:focus:ring-blue-800 [&_input]:dark:focus:ring-green-500 [&_input]:focus:ring-offset-2 [&_textarea]:block [&_textarea]:w-full [&_textarea]:mt-2 [&_textarea]:px-3 [&_textarea]:py-3 [&_textarea]:border [&_textarea]:border-stone-200 [&_textarea]:dark:border-stone-600 [&_textarea]:rounded-md [&_textarea]:bg-white [&_textarea]:dark:bg-stone-700 [&_textarea]:dark:text-stone-100 [&_textarea]:focus:outline-none [&_textarea]:focus:ring-2 [&_textarea]:focus:ring-blue-800 [&_textarea]:dark:focus:ring-green-500 [&_textarea]:focus:ring-offset-2">
                <label>
                  Parent or guardian name <span className="text-red-600">*</span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                  />
                </label>
                <label>
                  Your email <span className="text-red-600">*</span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                  />
                </label>
                <label>
                  Mobile no. <span className="text-red-600">*</span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    required
                  />
                </label>
                <label>
                  Your message (e.g. preferred date, child's age, reason for visit) <span className="text-red-600">*</span>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleFormChange}
                    required
                  />
                </label>
                <button type="submit" className="mt-2 inline-block py-3 px-6 font-semibold rounded-md bg-blue-800 dark:bg-green-500 text-white border-none cursor-pointer hover:bg-blue-700 dark:hover:bg-green-400 transition">
                  Request appointment
                </button>
              </form>
              <div className="text-sm [&_p]:mb-2 [&_p]:text-stone-900 [&_p]:dark:text-stone-100 [&_ul]:list-none [&_ul]:mb-5 [&_li]:mb-2 [&_.clinic-details_li]:text-stone-600 [&_.clinic-details_li]:dark:text-stone-300">
                <p><strong>Clinic</strong></p>
                <ul className="clinic-details [&_li]:mb-1">
                  <li>[Clinic name]</li>
                  <li>[Address, Unit, Singapore XXXXX]</li>
                  <li><a href="tel:+6512345678" className="text-blue-800 dark:text-green-400 no-underline hover:underline">+65 1234 5678</a></li>
                </ul>
                <p><strong>Connect</strong></p>
                <ul className="flex flex-wrap gap-4 list-none">
                  <li>
                    <a href="https://wa.me/6512345678" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-800 dark:bg-green-500 text-white no-underline hover:bg-blue-700 dark:hover:bg-green-400 transition">
                      <FaWhatsapp className="w-5 h-5" aria-hidden />
                    </a>
                  </li>
                  <li>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-800 dark:bg-green-500 text-white no-underline hover:bg-blue-700 dark:hover:bg-green-400 transition">
                      <FaInstagram className="w-5 h-5" aria-hidden />
                    </a>
                  </li>
                  <li>
                    <a href="https://tiktok.com/@username" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-800 dark:bg-green-500 text-white no-underline hover:bg-blue-700 dark:hover:bg-green-400 transition">
                      <FaTiktok className="w-5 h-5" aria-hidden />
                    </a>
                  </li>
                  <li>
                    <a href="https://linkedin.com/in/username" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-800 dark:bg-green-500 text-white no-underline hover:bg-blue-700 dark:hover:bg-green-400 transition">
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
