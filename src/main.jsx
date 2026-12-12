import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { predict } from './model.js'

const topics = [
  { number: '01', icon: '⌘', title: 'Dasar teknologi', text: 'Kenali cara kerja internet, data, dan perangkat yang kita gunakan setiap hari.' },
  { number: '02', icon: '✳', title: 'Kecerdasan buatan', text: 'Pahami apa yang bisa dan belum bisa dilakukan AI secara jernih dan bertanggung jawab.' },
  { number: '03', icon: '◌', title: 'Machine learning', text: 'Pelajari bagaimana komputer menemukan pola dari contoh data.' },
  { number: '04', icon: '⌁', title: 'Teknologi bertanggung jawab', text: 'Bangun kebiasaan digital yang aman, kritis, dan menghargai privasi.' },
]

const benefits = [
  ['✦', 'Lebih personal', 'Layanan dapat menyesuaikan rekomendasi dengan kebutuhan dan kebiasaan kita.'],
  ['⌕', 'Membantu menemukan', 'AI membantu menyaring informasi, foto, dan navigasi dari banyak pilihan.'],
  ['◷', 'Menghemat waktu', 'Tugas berulang seperti menyortir pesan bisa dibantu agar kita fokus pada hal penting.'],
]

function Brand({ light = false }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="#beranda" aria-label="PIT, kembali ke beranda">
    <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
    <span className="brand-copy"><strong>PIT</strong><small>Pengetahuan Informasi<br />dan Teknologi</small></span>
  </a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Tentang', '#tentang'], ['Manfaat AI', '#manfaat'], ['Materi', '#materi'], ['Playground', '#playground'], ['FAQ', '#faq']]
  return <header className="header"><div className="container nav-wrap"><Brand />
    <button className="menu-toggle" aria-label={open ? 'Tutup navigasi' : 'Buka navigasi'} aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
    <nav className={open ? 'nav nav-open' : 'nav'} aria-label="Navigasi utama">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-cta" href="#playground" onClick={() => setOpen(false)}>Mulai belajar <span aria-hidden="true">↗</span></a></nav>
  </div></header>
}

function Hero() {
 return <section className="hero" id="beranda"><div className="hero-grid" aria-hidden="true" />
  <div className="container hero-content"><div className="hero-copy"><div className="eyebrow"><span className="pulse" /> RUANG BELAJAR TEKNOLOGI</div><h1>Teknologi lebih mudah dipahami <em>bersama.</em></h1><p>Kenali cara kerja dunia digital dan kecerdasan buatan—dengan penjelasan sederhana, contoh dekat, dan pengalaman langsung.</p><div className="hero-actions"><a className="button button-cyan" href="#tentang">Jelajahi pembelajaran <span>↓</span></a><a className="text-link" href="#playground"><span className="play-icon">▶</span> Coba simulasi</a></div><div className="hero-note"><span className="note-line" /> Materi untuk semua, mulai dari rasa ingin tahu.</div></div>
   <div className="hero-visual" aria-label="Ilustrasi jaringan teknologi"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="core"><span className="core-symbol">✳</span><span className="core-label">AI</span></div><span className="node node-a">01<span>DATA</span></span><span className="node node-b">✦<span>IDE</span></span><span className="node node-c">{`{ }`}<span>KODE</span></span><span className="node node-d">↗<span>DAMPAK</span></span><div className="visual-caption"><b>Ruang belajar digital</b><span>Rasa ingin tahu adalah awalnya.</span></div></div>
  </div><div className="hero-bottom"><div className="container hero-bottom-inner"><span>MEMAHAMI TEKNOLOGI, SATU LANGKAH SEKALI</span><div><span>01 — KENALI</span><span>02 — PAHAMI</span><span>03 — COBA</span></div></div></div>
 </section>
}

function SectionIntro({ kicker, title, children, centered = false }) { return <div className={`section-intro ${centered ? 'centered' : ''}`}><span className="kicker">{kicker}</span><h2>{title}</h2>{children && <p>{children}</p>}</div> }

function About() {
 return <section className="section about" id="tentang"><div className="container about-layout"><div><SectionIntro kicker="MULAI DARI DASAR" title={<>Teknologi bukan sihir.<br /><em>Ia bisa dipelajari.</em></>}><>Di balik aplikasi yang terasa pintar, ada data, aturan, dan keputusan manusia. Memahami dasarnya membantu kita memakai teknologi dengan lebih percaya diri.</></SectionIntro><a className="inline-link" href="#materi">Lihat topik pembelajaran <span>↗</span></a></div><div className="about-card"><div className="card-topline"><span>GAMBARAN SINGKAT</span><span className="card-dots">● ● ●</span></div><div className="definition"><span className="definition-icon">✳</span><div><h3>Apa itu AI?</h3><p>Artificial Intelligence (AI) adalah bidang yang membuat komputer mampu menjalankan tugas yang biasanya membutuhkan kemampuan manusia, seperti mengenali pola atau memahami bahasa.</p></div></div><div className="definition-divider" /><div className="definition"><span className="definition-icon definition-icon-cyan">◌</span><div><h3>Di mana machine learning?</h3><p>Machine learning adalah salah satu cara membangun AI: komputer belajar mengenali pola dari contoh data, bukan hanya mengikuti aturan yang ditulis satu per satu.</p></div></div><div className="card-foot"><span className="foot-check">✓</span> AI adalah alat yang dibuat dan diarahkan manusia.</div></div></div></section>
}

function Benefits() {
 return <section className="section benefits" id="manfaat"><div className="container"><div className="benefits-heading"><SectionIntro kicker="TEKNOLOGI DI SEKITAR KITA" title={<>AI mungkin lebih dekat<br />dari yang <em>kita kira.</em></>}><>Bukan hanya di laboratorium. Banyak teknologi yang kita jumpai setiap hari menggunakan AI untuk membantu tugas tertentu.</></SectionIntro><span className="section-index">01 / 03</span></div><div className="benefit-list">{benefits.map(([icon, title, text], i) => <article className="benefit-item" key={title}><span className="benefit-index">0{i + 1}</span><span className="benefit-icon">{icon}</span><div><h3>{title}</h3><p>{text}</p></div><span className="benefit-arrow">↗</span></article>)}</div><p className="caveat"><span>!</span> AI dapat keliru. Gunakan hasilnya sebagai bantuan, lalu periksa kembali.</p></div></section>
}

function Topics() {
 return <section className="section topics" id="materi"><div className="container"><div className="topics-heading"><SectionIntro kicker="PETA PEMBELAJARAN" title={<>Pahami hal besar,<br /><em>mulai dari yang dasar.</em></>}><>Empat pintu masuk untuk menjadi pengguna teknologi yang lebih paham dan kritis.</></SectionIntro><span className="topic-aside">BELAJAR SESUAI<br />RITME ANDA <span>↙</span></span></div><div className="topic-grid">{topics.map((item) => <article className="topic-card" key={item.number}><div className="topic-card-top"><span>{item.number} / 04</span><span className="topic-icon">{item.icon}</span></div><div><h3>{item.title}</h3><p>{item.text}</p></div><a href="#playground" aria-label={`Pelajari ${item.title} di playground`} className="topic-link">Jelajahi <span>↗</span></a></article>)}</div></div></section>
}

const starterExamples = [
 { id: 1, label: 'Biru', value: 18 }, { id: 2, label: 'Biru', value: 25 }, { id: 3, label: 'Biru', value: 34 },
 { id: 4, label: 'Jingga', value: 66 }, { id: 5, label: 'Jingga', value: 77 }, { id: 6, label: 'Jingga', value: 85 },
]
function Playground() {
 const [examples, setExamples] = useState(starterExamples)
 const [input, setInput] = useState(52)
 const [trained, setTrained] = useState(true)
 const [notice, setNotice] = useState('Model siap. Tambahkan contoh, lalu latih ulang untuk melihat perubahan.')
 const [label, setLabel] = useState('Biru')
 const prediction = useMemo(() => trained ? predict(examples, Number(input)) : null, [examples, input, trained])
 const addExample = () => {
  if (examples.filter(item => item.label === label).length >= 8) { setNotice(`Maksimal 8 contoh untuk kategori ${label}.`); return }
  setExamples([...examples, { id: Date.now(), label, value: Number(input) }])
  setTrained(false)
  setNotice(`Contoh ${label} dengan nilai ${input} ditambahkan. Latih ulang untuk memasukkannya ke model.`)
 }
 const reset = () => { setExamples(starterExamples); setInput(52); setLabel('Biru'); setTrained(true); setNotice('Contoh awal dipulihkan dan model siap digunakan.') }
 const train = () => {
  if (!examples.some(item => item.label === 'Biru') || !examples.some(item => item.label === 'Jingga')) { setTrained(false); setNotice('Tambahkan minimal satu contoh untuk setiap kategori sebelum melatih model.'); return }
  setTrained(true); setNotice(`Model dilatih ulang menggunakan ${examples.length} contoh data.`)
 }
 return <section className="section playground" id="playground"><div className="container"><div className="playground-heading"><SectionIntro kicker="COBA SENDIRI" title={<>Mengajar komputer<br /><em>mengenali pola.</em></>}><>Beri komputer beberapa contoh. Ubah input, lalu amati bagaimana prediksinya dibuat.</></SectionIntro><div className="playground-badge"><span className="live-dot" /> SIMULASI LOKAL <small>TANPA SERVER</small></div></div>
  <div className="playground-shell"><div className="play-main"><div className="play-top"><div><span className="play-step">EKSPERIMEN 01</span><h3>Kenali warna dari angka</h3></div><button className="reset-button" onClick={reset}>↺ <span>Ulangi</span></button></div><p className="play-description">Bayangkan angka sebagai posisi pada garis warna. Model belajar mengelompokkan angka menjadi Biru atau Jingga.</p>
   <div className="experiment-layout"><div className="data-panel"><div className="panel-heading"><span>CONTOH DATA</span><span>{examples.length} CONTOH</span></div><div className="number-line"><div className="line-gradient" /><div className="line-ticks"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div>{examples.map(example => <span key={example.id} title={`${example.label}: ${example.value}`} className={`data-dot ${example.label === 'Biru' ? 'dot-blue' : 'dot-orange'}`} style={{ left: `${example.value}%`, top: example.label === 'Biru' ? '20px' : '37px' }} />)}{trained && <span className="input-marker" style={{ left: `${input}%` }} title={`Input: ${input}`} />}</div><div className="legend"><span><i className="legend-blue" /> Biru</span><span><i className="legend-orange" /> Jingga</span><span><i className="legend-input" /> Input</span></div><div className="examples-table"><div className="table-row table-head"><span>CONTOH</span><span>NILAI</span><span>KATEGORI</span></div>{examples.slice(-5).reverse().map((item, idx) => <div className="table-row" key={item.id}><span>Data {examples.length - idx}</span><span>{item.value}</span><span className={item.label === 'Biru' ? 'table-blue' : 'table-orange'}><i />{item.label}</span></div>)}</div><div className="add-example"><label htmlFor="new-label">Tambahkan contoh</label><div><select id="new-label" value={label} onChange={e => setLabel(e.target.value)}><option>Biru</option><option>Jingga</option></select><button onClick={addExample}>+ Tambah data</button></div></div></div>
    <div className="model-panel"><div className="panel-heading"><span>UJI MODEL</span><span className={trained ? 'model-state' : 'model-state state-pending'}><i />{trained ? 'SIAP' : 'PERLU LATIH'}</span></div><label className="input-label" htmlFor="input-range">Pilih angka untuk diuji</label><div className="range-value">{input}<small>/ 100</small></div><input id="input-range" type="range" min="0" max="100" value={input} onChange={e => setInput(Number(e.target.value))} aria-label="Nilai input untuk prediksi"/><div className="range-ends"><span>0</span><span>100</span></div><div className="prediction-box"><span className="prediction-label">HASIL PREDIKSI</span>{prediction ? <><strong className={prediction.label === 'Biru' ? 'predict-blue' : 'predict-orange'}>{prediction.label}</strong><span className="prediction-explain">Contoh terdekat rata-rata {prediction.label.toLowerCase()} berada <b>{Math.round(prediction.distance)}</b> poin dari input.</span></> : <><strong className="predict-muted">—</strong><span className="prediction-explain">Latih model untuk melihat prediksi.</span></>}</div><button className="train-button" onClick={train}><span>✳</span> Latih model</button><p className="model-caption">Model sederhana membandingkan jarak ke rata-rata nilai pada tiap kategori.</p></div></div>
   <div className="play-notice" role="status"><span>i</span>{notice}</div>
  </div><div className="learning-notes"><article><span>01 / DATA TRAINING</span><p>Contoh berlabel yang diberikan agar model punya bahan untuk belajar.</p></article><article><span>02 / TRAINING</span><p>Model merangkum contoh menjadi pola sederhana, seperti rata-rata tiap kategori.</p></article><article><span>03 / PREDICTION</span><p>Model membandingkan input baru dengan pola lalu memilih yang paling dekat.</p></article><article><span>CATATAN</span><p>Ini simulasi edukasi, bukan AI canggih. Pola yang sederhana bisa keliru pada data yang rumit.</p></article></div>
 </div></div></section>
}

const faqs = [
 ['Apakah materi ini cocok untuk pemula?', 'Ya. Materi dimulai dari konsep dasar dan tidak memerlukan pengalaman pemrograman sebelumnya. Playground juga dapat dicoba langsung tanpa menginstal apa pun.'],
 ['Apakah simulasi ini menggunakan AI sungguhan?', 'Simulasi ini berjalan lokal di browser dan memakai aturan klasifikasi sederhana berdasarkan jarak ke rata-rata. Ini membantu menjelaskan ide belajar dari contoh, tetapi bukan model AI modern.'],
 ['Apakah saya perlu mengunduh aplikasi?', 'Tidak. Seluruh materi dan playground dapat diakses dari browser, baik di komputer maupun ponsel.'],
 ['Apakah prediksi model selalu benar?', 'Tidak. Model belajar dari contoh yang diberikan dan dapat membuat kesalahan, terutama bila datanya sedikit atau pola masalahnya lebih rumit.'],
]
function FAQ() {
 const [open, setOpen] = useState(0)
 return <section className="section faq" id="faq"><div className="container faq-layout"><div><SectionIntro kicker="PERTANYAAN UMUM" title={<>Masih ingin<br /><em>tahu lebih?</em></>}><>Beberapa jawaban untuk memulai perjalanan belajar Anda.</></SectionIntro></div><div className="faq-list">{faqs.map(([question, answer], index) => <article className={`faq-item ${open === index ? 'faq-open' : ''}`} key={question}><h3><button aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>{question}<span>{open === index ? '−' : '+'}</span></button></h3>{open === index && <p>{answer}</p>}</article>)}</div></div></section>
}
function Footer() { return <footer className="footer"><div className="container"><div className="footer-main"><div><Brand light /><p>Memahami teknologi hari ini,<br />untuk ikut membentuk hari esok.</p></div><div className="footer-links"><span>JELAJAHI</span><a href="#tentang">Tentang teknologi</a><a href="#materi">Topik belajar</a><a href="#playground">Playground</a></div><div className="footer-links"><span>LANJUTKAN</span><a href="#faq">Pertanyaan umum</a><a href="#playground">Coba simulasi ↗</a></div><a className="back-top" href="#beranda" aria-label="Kembali ke atas">↑</a></div><div className="footer-bottom"><span>© 2026 PIT · Pengetahuan Informasi dan Teknologi</span><span>Dibuat untuk belajar, terbuka untuk semua.</span></div></div></footer> }
function App() { return <><Header /><main><Hero /><About /><Benefits /><Topics /><Playground /><FAQ /></main><Footer /></> }

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
