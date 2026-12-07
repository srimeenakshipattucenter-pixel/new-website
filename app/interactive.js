'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, UploadCloud } from 'lucide-react';
import Swal from 'sweetalert2';
import { maxBytes, maxPhotos, photoTypes, validPhone } from './validation';

const slides = [
  ['Sell your old silk sarees for cash.', 'Get your Kanchipuram pattu, bridal silks and pure zari sarees evaluated in Chennai.', 0],
  ['Find the value in your bridal pattu.', 'We assess the silk, zari and weave of your wedding sarees before making an offer.', 1],
  ['Get your pure zari sarees evaluated.', 'Send photos of the border and pallu to start your enquiry.', 2],
  ['Sell your vintage silk sarees.', 'We buy heirloom pattu, used silk sarees and loose zari pieces.', 3],
];
const services = [
  ['Photo enquiry', 'Share up to five photos of your sarees and tell us how to reach you.', 5],
  ['Silk and zari evaluation', 'We inspect the fabric, zari and condition to make an offer.', 4],
  ['Doorstep evaluation', 'Call us to check availability for a visit in your area.', 2],
  ['Instant payment', 'Get paid when you accept the offer and hand over your sarees.', 1],
  ['T. Nagar shop visit', 'Bring your sarees to our shop in Pondy Bazaar for an evaluation.', 3],
];

function useAutoplay(advance, delay) {
  useEffect(() => {
    const timer = setInterval(advance, delay);
    return () => clearInterval(timer);
  }, [advance, delay]);
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const move = useCallback((delta) => {
    setIndex(current => (current + delta + slides.length) % slides.length);
  }, []);
  const advance = useCallback(() => move(1), [move]);
  useAutoplay(advance, 5800);
  const [heading, description, photo] = slides[index];
  return <section className="hero" aria-label="Featured saree buying services">
    <div className="shell hero-inner">
      <div className="hero-text"><p className="eyebrow">SILK & ZARI BUYERS IN CHENNAI</p><h1>{heading}</h1><p className="hero-description">{description}</p><a className="button" href="#contact">Request an Evaluation <ArrowUpRight size={18}/></a></div>
      <div className="hero-image"><img key={photo} src={'/images/silk-'+photo+'.webp'} alt="Traditional silk saree with a woven zari border" fetchPriority={index===0 ? 'high' : 'auto'}/></div>
      <div className="slider-controls"><button type="button" onClick={()=>move(-1)} aria-label="Previous slide"><ArrowLeft size={16}/></button>{slides.map((slide,i)=><button type="button" key={slide[0]} className={'dot '+(i===index?'current':'')} aria-label={'Slide '+(i+1)} aria-current={i===index?'true':undefined} onClick={()=>setIndex(i)}/>)}<button type="button" onClick={()=>move(1)} aria-label="Next slide"><ArrowRight size={16}/></button></div>
    </div>
  </section>;
}

export function Gallery() {
  const track = useRef(null);

  const move = useCallback((direction) => {
    const element = track.current;
    const step = element.children[1].offsetLeft - element.children[0].offsetLeft;
    const end = element.scrollWidth - element.clientWidth;
    const position = element.scrollLeft;
    const wrapping = direction > 0 ? position >= end - 2 : position <= 2;
    const target = wrapping ? (direction > 0 ? 0 : end) : position + direction * step;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollTo({ left: target, behavior: reducedMotion ? 'instant' : 'smooth' });
  }, []);
  const advance = useCallback(() => move(1), [move]);
  useAutoplay(advance, 4200);

  return <div className="gallery" role="region" aria-label="Services carousel">
    <div className="gallery-track" id="services-track" ref={track} tabIndex={0} aria-label="Service cards">
      {services.map(([title, text, photo]) => <article key={title}>
        <img src={'/images/silk-' + photo + '.webp'} alt="" loading="lazy" />
        <div><h3>{title}</h3><p>{text}</p></div>
      </article>)}
    </div>
    <div className="gallery-controls">
      <button type="button" onClick={() => move(-1)} aria-controls="services-track" aria-label="Previous service"><ArrowLeft size={18} /> Previous</button>
      <button type="button" onClick={() => move(1)} aria-controls="services-track" aria-label="Next service">Next <ArrowRight size={18} /></button>
    </div>
  </div>;
}

function alert(icon, title, text) {
  return Swal.fire({icon,title,text,confirmButtonColor:'#a83812'});
}

export function Enquiry() {
  const [busy, setBusy] = useState(false);
  const [photos, setPhotos] = useState([]);
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!data.get('name').trim() || !validPhone(data.get('mobile'))) {
      await alert('warning','Check your details','Enter your name and a valid 10-digit Indian mobile number.');
      return;
    }
    data.delete('photos');
    photos.forEach(photo=>data.append('photos',photo));
    setBusy(true);
    try {
      const response = await fetch('/api/enquiry',{method:'POST',body:data});
      const result = await response.json().catch(()=>({}));
      if (!response.ok) throw new Error(result.message || 'Please try again or call 95857 66663.');
      form.reset();
      setPhotos([]);
      await alert('success','Enquiry sent','We’ll contact you about your sarees.');
    } catch (error) {
      await alert('error','Could not send enquiry', error.message);
    } finally {
      setBusy(false);
    }
  }
  function selectPhotos(event) {
    const files = Array.from(event.currentTarget.files);
    if (files.length > maxPhotos || files.some(file=>!photoTypes.includes(file.type)) || files.reduce((total,file)=>total+file.size,0)>maxBytes) {
      event.currentTarget.value='';
      setPhotos([]);
      void alert('warning','Check your photos','Choose up to 5 JPEG, PNG or WebP photos, up to 4 MB total.');
      return;
    }
    setPhotos(files);
  }
  return <form onSubmit={submit}>
    <label htmlFor="name">Name</label><input id="name" name="name" autoComplete="name" placeholder="Your name" required maxLength={100}/>
    <label htmlFor="mobile">Mobile number</label><input id="mobile" name="mobile" autoComplete="tel" type="tel" placeholder="Your mobile number" required maxLength={20}/>
    <label htmlFor="photos">Saree photos <span>(optional)</span></label><label className="upload"><UploadCloud size={25}/><span>{photos.length ? photos.length+' photo(s) selected' : 'Choose saree photos'}<small id="photo-help">Up to 5 JPG, PNG or WebP photos · 4 MB total</small></span><input id="photos" type="file" name="photos" accept={photoTypes.join(',')} aria-describedby="photo-help" multiple onChange={selectPhotos}/></label>
    <button className="button" type="submit" disabled={busy}>{busy?'Sending…':'Send Enquiry'} <ArrowUpRight size={18}/></button>
  </form>;
}
