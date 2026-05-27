import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Phone, Star, Sparkles, CheckCircle2, Menu, X, Instagram, Mail, ChevronRight, ShieldCheck } from 'lucide-react'

const business = {
  name: 'Institut Beauty-Room',
  owner: 'Chantal Angier',
  rating: '5,0',
  reviews: '28 avis Google',
  address: 'Av. de Montchoisi 12, 1006 Lausanne',
  phone: '078 671 16 19',
  hours: 'Ouvert aujourd’hui · Ferme à 18:00',
}

const services = [
  { id: 'visage', title: 'Soins du visage', duration: '60–90 min', price: 'dès CHF 95', description: 'Nettoyage, double gommage, massage relaxant, masque chauffant et protocole éclat adapté à votre peau.', highlights: ['Éclat du teint', 'Détente profonde', 'Diagnostic personnalisé'] },
  { id: 'mains', title: 'Manucure & beauté des mains', duration: '45–75 min', price: 'dès CHF 55', description: 'Mise en forme, soin des cuticules, nutrition et pose de vernis selon vos envies.', highlights: ['Finition soignée', 'Tenue élégante', 'Moment cocooning'] },
  { id: 'pieds', title: 'Pédicure & beauté des pieds', duration: '60 min', price: 'dès CHF 70', description: 'Soin complet des pieds pour retrouver confort, douceur et légèreté.', highlights: ['Confort immédiat', 'Soin complet', 'Résultat net'] },
  { id: 'epilation', title: 'Épilation cire & définitive', duration: '20–75 min', price: 'sur demande', description: 'Épilation précise dans un cadre intime, avec conseils personnalisés selon votre peau.', highlights: ['Précision', 'Hygiène stricte', 'Conseil expert'] },
  { id: 'massage', title: 'Massage Chaleur & Sérénité', duration: '75 min', price: 'dès CHF 120', description: 'Un massage enveloppant, pensé comme un cocon de chaleur pour relâcher les tensions.', highlights: ['Relaxation', 'Chaleur douce', 'Lâcher-prise'] },
]

const slots = ['09:00', '10:30', '13:00', '14:30', '16:00', '17:15']
const days = ['Aujourd’hui', 'Demain', 'Vendredi', 'Samedi']

function Button({ children, variant = 'dark', className = '', ...props }) {
  return <button className={`btn ${variant === 'light' ? 'btn-light' : 'btn-dark'} ${className}`} {...props}>{children}</button>
}

function Header() {
  const [open, setOpen] = useState(false)
  const nav = [['Soins', 'soins'], ['Réserver', 'reserver'], ['Avis', 'avis'], ['Contact', 'contact']]
  return <header className="header">
    <div className="nav-wrap">
      <a href="#accueil" className="brand">
        <div className="brand-icon"><Sparkles size={20} /></div>
        <div><p>Maison de beauté</p><strong>Beauty-Room Lausanne</strong></div>
      </a>
      <nav className="desktop-nav">
        {nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        <a className="nav-cta" href="#reserver">Prendre RDV</a>
      </nav>
      <button className="menu-btn" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <div className="mobile-nav">{nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}</div>}
  </header>
}

function Hero() {
  return <section id="accueil" className="hero">
    <div className="blob one" /><div className="blob two" />
    <div className="container hero-grid">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
        <div className="rating"><Star size={16} fill="currentColor" /> {business.rating} · {business.reviews}</div>
        <h1>Beauty-Room, l’adresse beauté confidentielle au cœur de Lausanne.</h1>
        <p className="lead">Soins du visage, manucure, pédicure, épilation et rituels bien-être dans un institut intimiste, lumineux et apaisant, dirigé par Chantal Angier.</p>
        <div className="hero-actions"><a className="btn btn-dark" href="#reserver">Réserver un rendez-vous</a><a className="btn btn-light" href={`tel:${business.phone.replaceAll(' ', '')}`}>Appeler l’institut</a></div>
        <div className="trust"><span><Clock size={17}/> Demande RDV 24/7</span><span><ShieldCheck size={17}/> Sans paiement</span><span><CheckCircle2 size={17}/> Confirmation rapide</span></div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }} className="hero-card">
        <div className="visual"><div className="visual-label"><h3>Rituel Signature Éclat</h3><p>Double gommage, massage relaxant et masque chauffant infrarouge.</p></div></div>
        <div className="slot-card"><div><strong>Prochain créneau</strong><p>Aujourd’hui · 14:30</p></div><a className="small-btn" href="#reserver">Choisir</a></div>
      </motion.div>
    </div>
  </section>
}

function Services() {
  return <section id="soins" className="section white"><div className="container">
    <div className="section-head"><div><p className="eyebrow">Carte des soins</p><h2>Des rituels ciblés pour chaque besoin</h2></div><p>Une présentation claire : durée, prix indicatif, bénéfices et accès direct au rendez-vous.</p></div>
    <div className="cards">{services.map(s => <article className="service-card" key={s.id}><div className="service-top"><div><h3>{s.title}</h3><p>{s.duration} · {s.price}</p></div><ChevronRight /></div><p>{s.description}</p><div className="tags">{s.highlights.map(h => <span key={h}>{h}</span>)}</div></article>)}</div>
  </div></section>
}

function Booking() {
  const [service, setService] = useState(services[0].id)
  const [day, setDay] = useState(days[0])
  const [slot, setSlot] = useState(slots[2])
  const selected = useMemo(() => services.find(s => s.id === service), [service])
  return <section id="reserver" className="section dark"><div className="container booking-grid">
    <div><p className="eyebrow light">Prise de rendez-vous</p><h2>Réservez sans paiement en ligne</h2><p className="dark-lead">Le client choisit son soin, son jour et son créneau. L’institut confirme ensuite le rendez-vous par téléphone, SMS ou e-mail.</p><div className="check-list"><p><CheckCircle2/> Aucun moyen de paiement demandé.</p><p><CheckCircle2/> Formulaire simple et rapide.</p><p><CheckCircle2/> Compatible Google Calendar, Calendly, Planity ou Salonkee.</p></div></div>
    <form className="booking-card" onSubmit={(e) => { e.preventDefault(); alert('Demande de rendez-vous prête à être envoyée. Il faudra connecter ce formulaire à un e-mail ou outil de réservation.') }}>
      <label>Choisir un soin<select value={service} onChange={e => setService(e.target.value)}>{services.map(s => <option key={s.id} value={s.id}>{s.title} · {s.duration}</option>)}</select></label>
      <div><strong>Choisir un jour</strong><div className="choice-grid">{days.map(d => <button type="button" key={d} onClick={() => setDay(d)} className={day === d ? 'active' : ''}>{d}</button>)}</div></div>
      <div><strong>Créneaux disponibles</strong><div className="slot-grid">{slots.map(s => <button type="button" key={s} onClick={() => setSlot(s)} className={slot === s ? 'active rose' : ''}>{s}</button>)}</div></div>
      <div className="form-grid"><input placeholder="Nom complet"/><input placeholder="Téléphone"/><input placeholder="E-mail"/><textarea placeholder="Message ou préférence" /></div>
      <div className="summary"><small>Résumé</small><strong>{selected?.title} · {day} à {slot}</strong><p>Demande envoyée à {business.owner} pour confirmation.</p></div>
      <Button type="submit">Envoyer ma demande de rendez-vous</Button>
      <small className="note">Prototype : connecter ensuite le bouton à un e-mail, WhatsApp ou Google Calendar.</small>
    </form>
  </div></section>
}

function Reviews() {
  const reviews = ['Un accueil chaleureux et un soin du visage très relaxant.', 'Institut propre, calme, très professionnel. Je recommande.', 'Résultat impeccable, prise de rendez-vous facile et rapide.']
  return <section id="avis" className="section cream"><div className="container center"><p className="eyebrow">Avis clients</p><h2>Une réputation locale excellente</h2><p>Mise en avant du score Google, indispensable pour convertir les visiteurs en rendez-vous.</p><div className="review-grid">{reviews.map((r,i)=><article className="review" key={i}><div>{Array.from({length:5}).map((_,j)=><Star key={j} size={18} fill="currentColor" />)}</div><p>“{r}”</p><strong>Cliente Beauty-Room</strong></article>)}</div></div></section>
}

function MediaSection() {
  return <section className="section white"><div className="container media-grid"><div className="video-box"><span>Vidéo verticale ambiance institut · 15–20 sec</span></div><div><p className="eyebrow">Contenu visuel</p><h2>Images douces, lumineuses, premium</h2><p>Direction artistique recommandée : cabine lumineuse, gros plans sur les gestes, serviettes chaudes, texture des produits, détails des mains, ambiance beige/rose poudré.</p><div className="mini-gallery"><div/><div/><div/></div></div></div></section>
}

function Contact() {
  return <section id="contact" className="section contact"><div className="container contact-grid"><div><p className="eyebrow">Contact</p><h2>Institut Beauty-Room Lausanne</h2><div className="contact-list"><p><MapPin/> {business.address}</p><p><Phone/> {business.phone}</p><p><Clock/> {business.hours}</p><p><Mail/> contact@beautyroomlausanne.ch</p><p><Instagram/> @beautyroomlausanne</p></div><div className="hero-actions"><a className="btn btn-dark" href={`tel:${business.phone.replaceAll(' ', '')}`}>Appeler</a><a className="btn btn-light" href="https://www.google.com/maps/search/?api=1&query=Av.%20de%20Montchoisi%2012%201006%20Lausanne">Itinéraire</a></div></div><div className="map-box"><MapPin size={38}/><strong>Carte Google Maps</strong><p>Intégrer ici la carte de l’adresse de Lausanne.</p></div></div></section>
}

export default function App() {
  return <><Header/><Hero/><Services/><Booking/><Reviews/><MediaSection/><Contact/><footer>© {new Date().getFullYear()} Institut Beauty-Room · Lausanne · Site vitrine premium · Prise de rendez-vous sans paiement</footer></>
}
