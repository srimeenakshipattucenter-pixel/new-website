import { ArrowUpRight, Banknote, Camera, Gem, Mail, MapPin, Phone, Truck } from 'lucide-react';
import { Hero, Gallery, Enquiry } from './interactive';

const phone = '+919585766663';
const wa = 'https://wa.me/919585766663';
const address = 'Rainbow Arcade, 21 Sir Thyagaraya Road, Pondy Bazaar, T. Nagar, Chennai 600017';
const categories = [
  ['Kanchipuram Silk', 'Traditional pattu with rich woven borders.', 0],
  ['Pure Zari Sarees', 'Gold and silver zari assessed individually.', 4],
  ['Bridal Pattu', 'Wedding silks and heavily woven bridal sarees.', 1],
  ['Banarasi Silk', 'Rich brocades and intricate woven motifs.', 3],
  ['Mysore Silk', 'Soft silk with a smooth, fluid drape.', 2],
  ['Tissue Silk', 'Lightweight silk with a metallic sheen.', 4],
  ['Temple Border', 'Traditional temple motifs and contrast borders.', 2],
  ['Vintage Pattu', 'Older and heirloom silk sarees.', 5],
  ['Damaged Pure Silk', 'Torn and worn sarees eligible for evaluation.', 0],
  ['Zari Borders & Pallu', 'Loose borders, pallus and woven zari pieces.', 1],
];
const nav = [['Home', 'home'], ['About', 'about'], ['Categories', 'categories'], ['Services', 'services'], ['Contact', 'contact']];

function Logo() {
  return <a href="#home" className="brand"><img src="/logo.svg" width="42" height="42" alt="" /><span>OldSilks<span className="domain">.com</span><small>OLD SILK SAREE BUYERS</small></span></a>;
}
function WhatsApp({size = 18}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.7 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.4-.2-2.7.7.7-2.6-.2-.4A8 8 0 1 1 12 20Zm4.5-6.1c-.3-.2-1.5-.8-1.8-.9-.2-.1-.4-.2-.6.1l-.8 1c-.1.2-.3.2-.6.1a6.8 6.8 0 0 1-3.4-3c-.2-.3 0-.4.1-.6l.5-.7c.1-.2.1-.4 0-.6l-.8-1.9c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.1s.9 2.5 1 2.7c.1.2 1.9 3 4.6 4.1 2.7 1.1 3 .7 3.6.7.5-.1 1.6-.7 1.8-1.4.2-.7.2-1.2.1-1.3l-1-.2Z"/></svg>;
}
function FacebookIcon({ size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 22v-9h3l.5-3H14V8.2c0-.9.3-1.7 1.7-1.7h1.9V3.8c-.3-.1-1.4-.3-2.7-.3-2.8 0-4.7 1.7-4.7 4.8V10H7v3h3.2v9Z"/></svg>;
}
export default function Page() {
  const email = process.env.BUSINESS_EMAIL;
  const socials = [[Camera, 'Instagram', process.env.INSTAGRAM_URL], [FacebookIcon, 'Facebook', process.env.FACEBOOK_URL]].filter(([, , url]) => url);
  return <>
    <header id="home"><div className="shell header">
      <Logo />
      <nav aria-label="Main navigation">{nav.map(([label, id]) => <a key={id} href={'#'+id}>{label}</a>)}</nav>
      <div className="header-contact"><a href={wa} aria-label="WhatsApp"><WhatsApp /></a><a href={'tel:'+phone}>95857 66663</a>{email ? <a href={'mailto:'+email} aria-label={'Email '+email}><Mail size={17}/></a> : <a href="#contact" aria-label="Email enquiry"><Mail size={17}/></a>}</div>
    </div></header>
    <main>
      <Hero />
      <div className="shell trust">{[[Gem,'Transparent zari evaluation'],[Banknote,'Instant payment'],[Truck,'Doorstep evaluation']].map(([Icon,title])=><div key={title}><Icon size={22}/><span>{title}</span></div>)}</div>
      <section id="about" className="shell split section">
        <img className="section-photo" src="/images/silk-4.webp" alt="Hands examining a woven gold silk saree" loading="lazy"/>
        <div><p className="eyebrow">ABOUT OLDSILKS</p><h2>Give your old silks a new chapter.</h2><p>From treasured wedding pattu to vintage zari borders, we buy old silk sarees across Chennai. We assess the fabric, weave and zari before making an offer.</p><p>Visit us in T. Nagar or ask about a doorstep evaluation.</p><a className="text-link" href="#contact">Get a saree evaluation <ArrowUpRight size={17}/></a></div>
      </section>
      <section id="categories" className="section categories"><div className="shell"><p className="eyebrow">WHAT WE BUY</p><h2>Explore saree categories</h2>
        <div className="category-grid">{categories.map(([title, description, photo]) => <article key={title}><img src={'/images/silk-'+photo+'.webp'} alt="" loading="lazy"/><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
      </div></section>
      <section id="services" className="shell section"><p className="eyebrow">OUR SERVICES</p><h2>From photos to payment</h2><Gallery /></section>
      <section id="contact" className="shell section contact"><div className="contact-photo"><img src="/images/silk-5.webp" alt="Stack of folded silk sarees with gold zari" loading="lazy"/><div><Camera size={25}/><p>Send a clear photo of the border and pallu for your enquiry.</p></div></div><div className="form-panel"><p className="eyebrow">CONTACT US</p><h2>Request an evaluation</h2><p>Share your details and saree photos. We’ll call you to discuss the next step.</p><Enquiry /></div></section>
    </main>
    <footer><div className="shell footer-main"><div><Logo/><address><MapPin size={17}/><a href="https://share.google/dRmWLSXrb3MHDVXRU">{address}</a></address><div className="footer-contact"><a href={'tel:'+phone}><Phone size={16}/> 95857 66663</a>{email && <a href={'mailto:'+email}><Mail size={16}/> {email}</a>}</div></div><div className="social"><a href={wa} aria-label="WhatsApp"><WhatsApp size={21}/></a>{socials.map(([Icon, label, url])=><a href={url} key={label} aria-label={label}><Icon size={21}/></a>)}</div></div><div className="shell copyright">© 2026 OldSilks.com. All traditional rights reserved.</div></footer>
  </>;
}
