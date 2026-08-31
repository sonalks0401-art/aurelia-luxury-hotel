import React, { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight, ArrowRight, CalendarDays, ChevronDown, ChevronLeft,
  ChevronRight, Compass, Menu, Minus, Plus, Search, Sparkles, Users, X
} from "lucide-react";
import Lenis from "lenis";
import gsap from "gsap";
import "./styles.css";
const hotels = [
  {
    location: "Udaipur",
    name: "Aurelia Lake Palace",
    description:
      "A modern expression of Rajputana grandeur, resting beside the quiet waters of a royal lake.",
    image:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=2200&q=85",
  },
  {
    location: "Jaipur",
    name: "Aurelia Amber House",
    description:
      "Warm sandstone, hand-carved screens and contemporary suites in the Pink City.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=85",
  },
  {
    location: "Goa",
    name: "Aurelia Ocean Estate",
    description:
      "Tropical architecture, private gardens and the Arabian Sea beyond.",
    image:
      "https://images.unsplash.com/photo-1582610116397-edb318620f90?auto=format&fit=crop&w=2200&q=85",
  },
  {
    location: "Coorg",
    name: "Aurelia Rainforest Retreat",
    description:
      "A secluded sanctuary where mist, teak and coffee forests create a slower rhythm.",
    image:
      "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=2200&q=85",
  },
];
const experiences = [
  ["01", "The Royal Table", "A private dining journey inspired by India's forgotten kitchens."],
  ["02", "Silence of the Forest", "A morning among ancient trees, mist and the scent of wild coffee."],
  ["03", "Sunset on the Lake", "A private boat, a quiet horizon and the last light of Udaipur."],
  ["04", "Ancient Wellness", "Slow rituals rooted in Indian traditions and contemporary wellbeing."]
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [hero, setHero] = useState(0);
  const [hotel, setHotel] = useState("Udaipur");
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const heroRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
  const timer = setInterval(() => {
    setHero(v => (v + 1) % hotels.length);
  }, 8000);

  return () => clearInterval(timer);
}, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", {
        y: 35, opacity: 0, duration: 1.2, stagger: 0.12, ease: "power3.out", delay: 0.25
      });
      gsap.from(".booking-bar", {
        y: 30, opacity: 0, duration: 1, ease: "power3.out", delay: 0.8
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="site">
      <Navbar
        onMenu={() => setMenuOpen(true)}
        onBook={() => setBookingOpen(true)}
        onLogin={() => setLoginOpen(true)}
      />
      <main>
        <Hero
          ref={heroRef}
          index={hero}
          onPrev={() => setHero((hero - 1 + hotels.length) % hotels.length)}
          onNext={() => setHero((hero + 1) % hotels.length)}
          onBook={() => setBookingOpen(true)}
        />
        <Intro />
        <HotelCollection onBook={() => setBookingOpen(true)} />
        <Journey />
        <Experiences />
        <Dining />
        <Wellness />
        <Journal />
        <Footer />
      </main>

      {menuOpen && <MenuOverlay onClose={() => setMenuOpen(false)} />}
      {bookingOpen && (
        <BookingModal
          hotel={hotel}
          setHotel={setHotel}
          guests={guests}
          setGuests={setGuests}
          rooms={rooms}
          setRooms={setRooms}
          onClose={() => setBookingOpen(false)}
        />
      )}
      {loginOpen && <LoginModal onClose={() => setLoginOpen(false)} />}
    </div>
  );
}

const Navbar = ({ onMenu, onBook, onLogin }) => (
  <header className="nav">
    <button className="icon-btn" onClick={onMenu} aria-label="Open menu"><Menu size={27} strokeWidth={1.4}/></button>
    <a className="brand" href="#">
      <span>AURELIA</span>
      <small>HOTELS & RETREATS</small>
    </a>
    <nav>
      <a href="#stays">STAYS</a>
      <a href="#experiences">EXPERIENCES</a>
      <a href="#dining">DINING</a>
      <a href="#wellness">WELLNESS</a>
      <a href="#journal">JOURNAL</a>
    </nav>
    <div className="nav-actions">
      <button className="login" onClick={onLogin}>LOGIN</button>
      <button className="gold-btn" onClick={onBook}>BOOK NOW</button>
    </div>
  </header>
);

const Hero = React.forwardRef(({ index, onPrev, onNext, onBook }, ref) => {
  const item = hotels[index];
  return (
    <section className="hero" ref={ref}>
      {hotels.map((h, i) => (
        <div key={h.name} className={`hero-bg ${i === index ? "active" : ""}`} style={{backgroundImage:`url(${h.image})`}} />
      ))}
      <div className="hero-shade"/>
      <div className="hero-copy">
        <div className="eyebrow"><span className="diamond">✦</span> {item.location}, INDIA</div>
        <p className="hero-overline">A NEW EXPRESSION OF INDIAN LUXURY</p>
        <h1>The art<br/><em>of arriving.</em></h1>
        <p className="hero-desc">Extraordinary places, thoughtful rituals and a slower way to experience India.</p>
        <button className="text-btn">EXPLORE OUR WORLD <ArrowRight size={17}/></button>
      </div>
      <div className="hero-controls">
        <button onClick={onPrev}><ChevronLeft/></button>
        <div className="hero-count"><strong>0{index+1}</strong><span>/ 0{hotels.length}</span></div>
        <button onClick={onNext}><ChevronRight/></button>
      </div>
      <BookingBar onBook={onBook} destination={item.location}/>
      <div className="scroll-cue"><span>SCROLL TO DISCOVER</span><ArrowDownRight size={18}/></div>
    </section>
  );
});
const BookingBar = ({ onBook, destination }) => (
  <div className="booking-bar">

    <button>
      <Compass />
      <span>
        <small>DESTINATION</small>
        {destination}
      </span>
      <ChevronDown />
    </button>

    <button>
      <CalendarDays />
      <span>
        <small>DATES</small>
        12 — 16 SEPT 2026
      </span>
      <ChevronDown />
    </button>

    <button>
      <Users />
      <span>
        <small>GUESTS</small>
        2 Guests · 1 Room
      </span>
      <ChevronDown />
    </button>

    <button className="promo">
      <span>
        <small>PROMO CODE</small>
        Optional
      </span>
      <ChevronDown />
    </button>

    <button className="search-btn" onClick={onBook}>
      <Search size={19} />
      SEARCH
    </button>

  </div>
);

const Intro = () => (
  <section className="intro section-pad">
    <p className="section-kicker">AURELIA HOTELS & RETREATS</p>
    <h2>Extraordinary places.<br/><em>Shaped by their surroundings.</em></h2>
    <div className="intro-bottom">
      <p>From lake palaces to rainforest sanctuaries, Aurelia brings together India's most evocative landscapes with quiet, contemporary luxury.</p>
      <a href="#stays">DISCOVER OUR WORLD <ArrowDownRight size={18}/></a>
    </div>
  </section>
);

const HotelCollection = ({ onBook }) => (
  <section id="stays" className="hotel-section section-pad">
    <div className="section-head">
      <div><p className="section-kicker">01 / DESTINATIONS</p><h2>A world<br/><em>of places.</em></h2></div>
      <p className="head-note">Each Aurelia property has its own rhythm, rooted in the landscape, craft and culture of India.</p>
    </div>
    <div className="hotel-grid">
      {hotels.map((h, i) => (
        <article className={`hotel-card card-${i}`} key={h.name}>
          <div className="hotel-image" style={{backgroundImage:`url(${h.image})`}}>
            <div className="hotel-overlay"/>
            <span className="hotel-number">0{i+1}</span>
            <button className="circle-arrow" onClick={onBook}><ArrowDownRight/></button>
            <div className="hotel-copy">
              <p>{h.location}</p>
              <h3>{h.name}</h3>
              <span>{h.description}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

const Journey = () => (
  <section className="journey">
    <div className="journey-image" style={{backgroundImage:`url(${hotels[0].image})`}}/>
    <div className="journey-overlay"/>
    <div className="journey-content">
      <p className="section-kicker">THE AURELIA JOURNEY</p>
      <h2>Arrive.<br/>Discover.<br/><em>Remember.</em></h2>
      <p>A stay becomes a story when every detail has a sense of place.</p>
    </div>
    <div className="journey-steps">
      {["ARRIVE","DISCOVER","INDULGE","UNWIND","REMEMBER"].map((x,i)=><span key={x}><b>0{i+1}</b>{x}</span>)}
    </div>
  </section>
);

const Experiences = () => (
  <section id="experiences" className="experience-section section-pad">
    <div className="section-head">
      <div><p className="section-kicker">02 / EXPERIENCES</p><h2>Made for<br/><em>moments.</em></h2></div>
    </div>
    <div className="experience-list">
      {experiences.map(([num,title,desc])=>(
        <article key={num} className="experience-row">
          <span>{num}</span><h3>{title}</h3><p>{desc}</p><ArrowRight/>
        </article>
      ))}
    </div>
  </section>
);

const Dining = () => (
  <section id="dining" className="split-section">
    <div className="split-image" style={{backgroundImage:`url(https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1800&q=85)`}}/>
    <div className="split-copy">
      <p className="section-kicker">03 / DINING</p>
      <h2>The royal<br/><em>table.</em></h2>
      <p>Recipes shaped by generations, reimagined through contemporary technique. Dine slowly, seasonally and with a sense of place.</p>
      <button className="text-btn">DISCOVER DINING <ArrowRight size={17}/></button>
    </div>
  </section>
);

const Wellness = () => (
  <section id="wellness" className="wellness">
    <div className="wellness-bg" style={{backgroundImage:`url(https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2200&q=85)`}}/>
    <div className="wellness-overlay"/>
    <div className="wellness-content">
      <p className="section-kicker">04 / WELLNESS</p>
      <h2>Return<br/><em>to yourself.</em></h2>
      <p>Ancient Indian rituals, contemporary therapies and spaces designed for stillness.</p>
      <button className="outline-btn">EXPLORE WELLNESS <ArrowRight size={17}/></button>
    </div>
  </section>
);

const Journal = () => (
  <section id="journal" className="journal section-pad">
    <div className="section-head">
      <div><p className="section-kicker">05 / THE JOURNAL</p><h2>Stories from<br/><em>our world.</em></h2></div>
      <a href="#journal" className="text-link">VIEW ALL STORIES <ArrowRight size={16}/></a>
    </div>
    <div className="journal-grid">
      {[
        ["The lost art of slow travel","https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1500&q=85"],
        ["Palaces, craft & the modern Indian home","https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1500&q=85"],
        ["A weekend among the Western Ghats","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1500&q=85"]
      ].map(([title,image],i)=>(
        <article className="journal-card" key={title}>
          <div className="journal-img" style={{backgroundImage:`url(${image})`}}><span>0{i+1}</span></div>
          <p>TRAVEL · CULTURE</p><h3>{title}</h3><a href="#journal">READ STORY <ArrowRight size={15}/></a>
        </article>
      ))}
    </div>
  </section>
);

const Footer = () => (
  <footer>
    <div className="footer-top"><div><span className="footer-brand">AURELIA</span><p>HOTELS & RETREATS</p></div><h2>Come away<br/><em>with a story.</em></h2></div>
    <div className="footer-links">
      <div><b>STAYS</b><a>Destinations</a><a>Suites</a><a>Offers</a></div>
      <div><b>EXPERIENCE</b><a>Dining</a><a>Wellness</a><a>Journal</a></div>
      <div><b>COMPANY</b><a>Our Story</a><a>Careers</a><a>Contact</a></div>
      <div><b>CONNECT</b><a>Instagram</a><a>Facebook</a><a>Press</a></div>
    </div>
    <div className="footer-bottom"><span>© 2026 AURELIA HOTELS & RETREATS</span><span>INDIA · PRIVACY · TERMS</span></div>
  </footer>
);

const MenuOverlay = ({ onClose }) => (
  <div className="menu-overlay">
    <button className="close-overlay" onClick={onClose}><X/> CLOSE</button>
    <div className="menu-inner">
      <p className="section-kicker">AURELIA</p>
      {["STAYS","EXPERIENCES","DINING","WELLNESS","JOURNAL"].map((x,i)=><a key={x} href={"#"+x.toLowerCase()} onClick={onClose}><span>0{i+1}</span>{x}<ArrowRight/></a>)}
    </div>
  </div>
);

function BookingModal({ hotel, setHotel, guests, setGuests, rooms, setRooms, onClose }) {
  const [step, setStep] = useState("details");
  const [checkIn, setCheckIn] = useState("2026-09-12");
  const [checkOut, setCheckOut] = useState("2026-09-16");
  const [selectedRoom, setSelectedRoom] = useState("Lake View Suite");
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [bookingId, setBookingId] = useState("");

  const roomOptions = [
    { name: "Lake View Suite", price: 18000, text: "Private balcony · Breakfast included" },
    { name: "Royal Heritage Room", price: 12500, text: "Garden view · Breakfast included" },
    { name: "Aurelia Grand Villa", price: 28000, text: "Private pool · Butler service" },
  ];

  const selected = roomOptions.find(r => r.name === selectedRoom) || roomOptions[0];
  const nights = Math.max(1, Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000) || 1);
  const subtotal = selected.price * rooms * nights;
  const taxes = Math.round(subtotal * 0.12);
  const total = subtotal + taxes;

  const checkAvailability = () => {
    if (!checkIn || !checkOut || new Date(checkOut) <= new Date(checkIn)) {
      alert("Please select a valid check-in and check-out date.");
      return;
    }
    setStep("rooms");
  };

  const continueToPayment = () => {
    if (!guestName.trim() || !guestEmail.trim()) {
      alert("Please enter your name and email.");
      return;
    }
    setStep("payment");
  };

  const markDemoPayment = () => {
    const id = `AUR-${Date.now().toString().slice(-8)}`;
    setBookingId(id);
    const booking = {
      id, hotel, room: selectedRoom, checkIn, checkOut, guests, rooms,
      guestName, guestEmail, amount: total, status: "Paid (Demo QR)",
      createdAt: new Date().toISOString(),
    };
    const previous = JSON.parse(localStorage.getItem("aureliaBookings") || "[]");
    localStorage.setItem("aureliaBookings", JSON.stringify([booking, ...previous]));
    setStep("success");
  };

  const qrData = encodeURIComponent(
    `upi://pay?pa=aurelia.demo@upi&pn=Aurelia%20Hotels&am=${total}&cu=INR&tn=${encodeURIComponent(`Demo booking ${hotel}`)}`
  );
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=10&data=${qrData}`;

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="booking-modal" onMouseDown={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><X/></button>

        {step === "details" && (
          <>
            <p className="section-kicker">AURELIA RESERVATIONS</p>
            <h2>Plan your<br/><em>stay.</em></h2>
            <label>DESTINATION</label>
            <select value={hotel} onChange={e => setHotel(e.target.value)}>
              {hotels.map(h => <option key={h.location}>{h.location}</option>)}
            </select>
            <div className="form-grid">
              <div><label>CHECK-IN</label><input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)}/></div>
              <div><label>CHECK-OUT</label><input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)}/></div>
            </div>
            <div className="counter-row">
              <span>ADULTS</span>
              <div><button onClick={() => setGuests(Math.max(1, guests - 1))}><Minus/></button><b>{guests}</b><button onClick={() => setGuests(guests + 1)}><Plus/></button></div>
            </div>
            <div className="counter-row">
              <span>ROOMS</span>
              <div><button onClick={() => setRooms(Math.max(1, rooms - 1))}><Minus/></button><b>{rooms}</b><button onClick={() => setRooms(rooms + 1)}><Plus/></button></div>
            </div>
            <button className="gold-btn wide" onClick={checkAvailability}>CHECK AVAILABILITY <ArrowRight size={17}/></button>
          </>
        )}

        {step === "rooms" && (
          <>
            <p className="section-kicker">01 / AVAILABLE STAYS</p>
            <h2>Choose your<br/><em>room.</em></h2>
            <div className="demo-room-list">
              {roomOptions.map(room => (
                <button key={room.name} type="button" className={`demo-room ${selectedRoom === room.name ? "selected" : ""}`} onClick={() => setSelectedRoom(room.name)}>
                  <span><strong>{room.name}</strong><small>{room.text}</small></span>
                  <b>₹{room.price.toLocaleString("en-IN")}<small>/ night</small></b>
                </button>
              ))}
            </div>
            <div className="demo-total">
              <span>{nights} night{nights > 1 ? "s" : ""} · {rooms} room{rooms > 1 ? "s" : ""}</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>
            <label>GUEST NAME</label>
            <input value={guestName} onChange={e => setGuestName(e.target.value)} placeholder="Your full name"/>
            <label>EMAIL</label>
            <input type="email" value={guestEmail} onChange={e => setGuestEmail(e.target.value)} placeholder="you@example.com"/>
            <button className="gold-btn wide" onClick={continueToPayment}>CONTINUE TO PAYMENT <ArrowRight size={17}/></button>
            <button className="demo-back" onClick={() => setStep("details")}>← BACK</button>
          </>
        )}

        {step === "payment" && (
          <>
            <p className="section-kicker">02 / DEMO PAYMENT</p>
            <h2>Complete your<br/><em>reservation.</em></h2>
            <div className="demo-payment">
              <div className="demo-qr-wrap"><img src={qrUrl} alt="Demo UPI QR code"/></div>
              <p className="demo-payment-note">SCAN TO PAY</p>
              <h3>₹{total.toLocaleString("en-IN")}</h3>
              <p className="demo-small">Demo QR only · No real payment is processed</p>
            </div>
            <div className="demo-summary"><span>{hotel} · {selectedRoom}</span><strong>{checkIn} → {checkOut}</strong></div>
            <button className="gold-btn wide" onClick={markDemoPayment}>I HAVE PAID <ArrowRight size={17}/></button>
            <button className="demo-back" onClick={() => setStep("rooms")}>← BACK</button>
          </>
        )}

        {step === "success" && (
          <>
            <p className="section-kicker">03 / RESERVATION CONFIRMED</p>
            <h2>Your stay is<br/><em>reserved.</em></h2>
            <div className="demo-success">
              <div className="demo-check">✓</div>
              <p>PAYMENT SUCCESSFUL</p>
              <strong>{bookingId}</strong>
              <span>Demo payment received successfully.</span>
            </div>
            <div className="demo-summary">
              <span>{hotel} · {selectedRoom}</span>
              <span>{checkIn} → {checkOut} · {guests} guest{guests > 1 ? "s" : ""}</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>
            <button className="gold-btn wide" onClick={onClose}>DONE <ArrowRight size={17}/></button>
          </>
        )}
      </div>
    </div>
  );
}

function LoginModal({ onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const login = () => {
    if (!name.trim() || !email.trim()) {
      alert("Please enter your name and email.");
      return;
    }
    localStorage.setItem("aureliaUser", JSON.stringify({ name, email }));
    setLoggedIn(true);
  };

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="booking-modal demo-login" onMouseDown={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><X/></button>
        {!loggedIn ? (
          <>
            <p className="section-kicker">AURELIA MEMBERS</p>
            <h2>Welcome<br/><em>back.</em></h2>
            <label>YOUR NAME</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name"/>
            <label>EMAIL</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"/>
            <button className="gold-btn wide" onClick={login}>LOGIN <ArrowRight size={17}/></button>
          </>
        ) : (
          <>
            <p className="section-kicker">AURELIA MEMBERS</p>
            <h2>You're<br/><em>signed in.</em></h2>
            <p className="demo-login-text">Welcome, {name}. Your demo account is saved on this browser.</p>
            <button className="gold-btn wide" onClick={onClose}>CONTINUE <ArrowRight size={17}/></button>
          </>
        )}
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);

export default App;
