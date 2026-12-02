
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Sparkles,
  Flower2,
  ArrowDown,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "./App.css";

const memories = [
  {
    image: "/photos/memories2.jpg",
    title: "A memory to keep",
    caption: "Some moments become a forever part of our hearts.",
  },
  {
    image: "/photos/memories3.jpg",
    title: "My favourite person",
    caption: "Every little moment with you means so much.",
  },
  {
    image: "/photos/memories4.jpg",
    title: "Beautiful memories",
    caption: "The kind of memories I wish I could relive.",
  },
  {
    image: "/photos/memories5.jpeg",
    title: "Our little world",
    caption: "A bond that makes ordinary days special.",
  },
  {
    image: "/photos/memories6.jpeg",
    title: "Always together",
    caption: "Distance and time can never change this bond.",
  },
  {
image: "/photos/memories7.jpeg",
    title: "Endless smiles",
    caption: "Thank you for being a reason behind my smiles.",
  },
  {
image: "/photos/memories8.jpeg",
    title: "My safe place",
    caption: "Some people just feel like home.",
  },
  {
image: "/photos/memories9.jpg",
    title: "Little moments",
    caption: "The smallest moments often mean the most.",
  },
  {
image: "/photos/memories10.jpg",
    title: "Forever special",
    caption: "You will always have a special place in my heart.",
  },
  {
image: "/photos/memories11.jpg",    
title: "A bond for life",
    caption: "Lucky to have you as my sister.",
  },
];
const secretMessages = [
  "You are not just my roommate, you are my home. ❤️",
  "Thank you for taking care of your little sister. 🥹",
  "I may not say it every day, but I love you so much.",
  "You are one of the most beautiful blessings in my life.",
  "No matter what happens, I'll always be there for you.",
  "I am lucky to have the world's best sister. 💗",
  "Some bonds are made by heart, and ours is one of them. 💕",
  "You'll always have a special place in my heart."
];

function App() {
  const [opened, setOpened] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [letterOpened, setLetterOpened] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const audioRef = useRef(null);

  const showNext = () => {
    setSelectedPhoto((current) =>
      current === memories.length - 1 ? 0 : current + 1
    );
  };

  const showPrevious = () => {
    setSelectedPhoto((current) =>
      current === 0 ? memories.length - 1 : current - 1
    );
  };

  return (
    <div className="app">
      <audio
  ref={audioRef}
  src="/music/raabta.mp3"
  loop
/>
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.section
            className="opening-screen"
            key="opening"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
          >
            <div className="opening-content">
              <motion.div
                className="opening-flower"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Flower2 size={34} />
              </motion.div>

              <p className="opening-small">A little something for you</p>

              <h1 className="opening-title">
                To my
                <br />
                favourite sister
              </h1>

              <p className="opening-description">
                A little world filled with memories, love and everything
                I wish I could put into words.
              </p>

              <div className="envelope">
                <div className="envelope-heart">
                  <Heart fill="currentColor" size={32} />
                </div>
              </div>

              <motion.button
                className="open-button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
onClick={async () => {
  setOpened(true);
  try {
    await audioRef.current?.play();
  } catch (error) {
    console.log("Music playback blocked:", error);
  }
}}              >
                Open your little surprise
                <Heart size={17} fill="currentColor" />
              </motion.button>

              <span className="opening-note">Made with lots of love ❤️</span>
            </div>
          </motion.section>
        ) : (
          <motion.main
            className="home-page"
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="floating-hearts">
  {Array.from({ length: 12 }).map((_, index) => (
    <span key={index}>❤️</span>
  ))}
</div>
            <nav className="navbar">
              <a href="#home" className="logo">
                Our Little World <Heart size={17} fill="currentColor" />
              </a>

              <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#story">Our Story</a>
                <a href="#memories">Memories</a>
                <a href="#reasons">Why You're Special</a>
              </div>
            </nav>

            <section className="hero-section" id="home">
              <motion.div
                className="hero-decoration"
                animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <Flower2 size={35} />
              </motion.div>

              <p className="section-eyebrow">
                A bond beyond words
              </p>

              <h1 className="hero-title">
                You are the best sister
                <br />
                <span>my heart found.</span>
              </h1>

              <p className="hero-description">
                Not connected by blood, but connected by a bond that
                feels just as beautiful. This little corner of the
                internet is all about you and me.
              </p>

              <a href="#story" className="hero-button">
                Explore our story <ArrowDown size={17} />
              </a>

              <div className="hero-heart">
                <Heart fill="currentColor" size={22} />
              </div>
            </section>

            <section className="story-section" id="story">
              <div className="story-content">
                <p className="section-eyebrow">A little note for you</p>

                <h2 className="section-title">
                  More than just a bond
                </h2>

                <div className="story-divider">
                  <span></span>
                  <Heart size={18} fill="currentColor" />
                  <span></span>
                </div>

                <p className="story-text">
                  You call me your little sister, and honestly, that
                  is one of the sweetest places I could ever have
                  in someone's life.
                </p>

                <p className="story-text">
                  Thank you for your love, care, support and all those
                  little moments that have become such beautiful
                  memories. Maybe we are not sisters by blood, but
                  my heart will always consider you family.
                </p>

                <p className="story-signature">
                  Forever your little sister ❤️
                </p>
              </div>
            </section>

            <section className="memories-section" id="memories">
              <div className="memories-heading">
                <p className="section-eyebrow">Captured moments</p>

                <h2 className="section-title">
                  Our little memory scrapbook
                </h2>

                <p className="memories-subtitle">
                  Every picture holds a story, and every story holds
                  a little piece of my heart.
                </p>
              </div>

              <div className="memory-grid">
                {memories.map((memory, index) => (
                  <motion.button
                    className="memory-card"
                    key={memory.image}
                    onClick={() => setSelectedPhoto(index)}
                    whileHover={{ y: -8, rotate: index % 2 === 0 ? -2 : 2 }}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                  >
                    <div className="polaroid">
                      <div className="memory-image-wrap">
                        <img
                          src={`/photos/${memory.image}`}
                          alt={memory.title}
                          className="memory-image"
                          loading="lazy"
                        />
                      </div>

                      <div className="memory-caption">
                        <h3>{memory.title}</h3>
                        <Heart size={15} fill="currentColor" />
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </section>

<section className="surprise-section" id="surprises">
  <div className="surprise-heading">
    <p className="section-eyebrow">Little secrets from my heart</p>
    <h2>Some Hearts Have a Message for You</h2>
    <p>Touch any little heart and discover a special message. ❤️</p>
  </div>

  <div className="surprise-hearts">
    {secretMessages.map((message, index) => (
      <motion.button
        key={index}
        className="surprise-heart"
        whileHover={{ scale: 1.2, rotate: 10 }}
        whileTap={{ scale: 0.85 }}
        onClick={() => setSelectedMessage(message)}
      >
        <Heart size={35} fill="currentColor" />
        <span>{String(index + 1).padStart(2, "0")}</span>
      </motion.button>
    ))}
  </div>

  <AnimatePresence>
    {selectedMessage && (
      <motion.div
        className="surprise-message"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8 }}
      >
        <button
          className="surprise-close"
          onClick={() => setSelectedMessage(null)}
        >
          <X size={20} />
        </button>

        <Heart size={30} fill="currentColor" />
        <p>{selectedMessage}</p>
        <span>With love, your little sister ❤️</span>
      </motion.div>
    )}
  </AnimatePresence>
</section>

<section className="reasons-section" id="reasons">
  <div className="reasons-heading">
    <p className="section-eyebrow">A little appreciation for you</p>
    <h2>10 Little Reasons Why You Are My Favourite Sister</h2>
    <p>There are a million reasons to love you, but here are ten from my heart. ❤️</p>
  </div>

  <div className="reasons-grid">
    {[
      {
        number: "01",
        title: "You take care of me",
        text: "You always make sure I am okay, even when I don't ask for help."
      },
      {
        number: "02",
        title: "You make me feel at home",
        text: "You turned a shared hostel room into a place that feels like family."
      },
      {
        number: "03",
        title: "You always support me",
        text: "You encourage me, stand by me and make difficult days easier."
      },
      {
        number: "04",
        title: "You understand me",
        text: "I can be myself around you without pretending to be someone else."
      },
      {
        number: "05",
        title: "You listen to me",
        text: "Thank you for listening to my stories, problems and silly talks."
      },
      {
        number: "06",
        title: "You make me smile",
        text: "Even the simplest moments become special when we are together."
      },
      {
        number: "07",
        title: "You are my safe place",
        text: "Your presence gives me comfort and makes me feel less alone."
      },
      {
        number: "08",
        title: "You are so thoughtful",
        text: "I notice all the little things you do, and they mean so much to me."
      },
      {
        number: "09",
        title: "You are my family",
        text: "We may be roommates by chance, but sisters by the bond we share."
      },
      {
        number: "10",
        title: "You are simply YOU",
        text: "I wouldn't replace you with anyone. You are my world's best big sister."
      }
    ].map((reason, index) => (
      <motion.div
        className="reason-card"
        key={reason.number}
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.07 }}
      >
        <span className="reason-number">{reason.number}</span>
        <Heart className="reason-heart" size={19} />
        <h3>{reason.title}</h3>
        <p>{reason.text}</p>
      </motion.div>
    ))}
  </div>

  <p className="reasons-ending">
    And honestly, ten reasons are never enough to explain how special you are. ❤️
  </p>
</section>


            <section className="final-message">
              <Sparkles size={25} />
              <h2>Always my best sister.</h2>
              <p>
                No matter where life takes us, you will always have
                your little sister cheering for you.
              </p>
              <span>With all my love ❤️</span>
            </section>

<section className="secret-letter-section">
  <div className="secret-letter-heading">
    <p className="section-eyebrow">A little secret from my heart</p>
    <h2>A letter just for you</h2>
    <p>Some feelings are too special to be expressed in ordinary words.</p>
  </div>

  <motion.button
    className="letter-button"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => setLetterOpened(!letterOpened)}
  >
    <Heart size={18} fill="currentColor" />
    {letterOpened ? "Close my little letter" : "Open your special letter"}
  </motion.button>

  <AnimatePresence>
    {letterOpened && (
      <motion.div
        className="secret-letter"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
      >
        
<span className="letter-heart">❤️</span>

<h3>Dear My Favourite Sister,</h3>

<p>
  Sometimes, I wonder how lucky I am to have found someone like you.
  We may have started as roommates, sharing the same room, but
  somewhere along the way, you became so much more than that.
  You became my family, my comfort person and the sister
  I never knew I needed.
</p>

<p>
  You have done so many little and big things for me, and honestly,
  I don't think I will ever be able to thank you enough for all of them.
  The way you care for me, support me, understand me and stand by me
  means more than you could ever imagine.
</p>

<p>
  Thank you for taking care of me, for being there when I need someone,
  for listening to me, for supporting me and for making even ordinary
  days feel special. Thank you for every little effort, every smile,
  every conversation and every moment that has made hostel life feel
  a little more like home.
</p>

<p>
  You know what? You are not just my roommate anymore.
  You are the sister I can share my happiness with, talk to without
  thinking twice, be silly around and count on whenever life gets hard.
  I may annoy you sometimes, disturb you, or act like a little kid,
  but that's only because I feel so comfortable and safe with you.
</p>

<p>
  I don't know what I did to deserve a person like you, but I am
  genuinely grateful that life made our paths cross. No matter where
  life takes us, I hope we never become strangers. I want us to keep
  making memories, laughing at silly things, sharing secrets and
  celebrating each other's happiness.
</p>

<p>
  And please remember, you never have to feel alone. Just like you
  have always supported me, your little sister will always be there
  for you too. I will always cheer for you, pray for your happiness
  and wish the very best for you.
</p>

<p>
  You will always have a very special place in my heart.
  Not because we share a room, but because you have made a home
  in my heart.
</p>

<p className="special-letter-line">
  Not because we share a room, but because you have made a home in my heart. ❤️
</p>

<h4>You are, and will always be, my world's best sister. ❤️</h4>

<span className="letter-signature">
  Forever your sister,
  <br />
  Lots and lots of love ❤️
</span>

      </motion.div>
    )}
  </AnimatePresence>
</section>

{/* SPECIAL ENDING SCREEN */}

<section className="special-ending">
  <div className="ending-stars">
    <Sparkles size={28} />
    <Heart size={24} fill="currentColor" />
    <Sparkles size={28} />
  </div>

  <p className="section-eyebrow">One last thing, from my heart</p>

  <h2>
    No matter where life takes us,
    <br />
    <span>you'll always be my home.</span>
  </h2>

  <p className="ending-message">
    Not just my roommate, but my forever sister.
    Thank you for making my world softer, safer and happier.
    I hope life gives you all the happiness you deserve.
  </p>

  <div className="ending-signature">
    Forever your little sister 💕
  </div>

  <div className="ending-hearts">❤️　❤️　❤️</div>
</section>

            <footer className="footer">
              Made with <Heart size={14} fill="currentColor" /> for
              someone truly special.
            </footer>
          </motion.main>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedPhoto !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo"
            >
              <X size={25} />
            </button>

            <button
              className="lightbox-arrow lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={30} />
            </button>

            <motion.div
              className="lightbox-content"
              key={selectedPhoto}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={`/photos/${memories[selectedPhoto].image}`}
                alt={memories[selectedPhoto].title}
              />

              <h3>{memories[selectedPhoto].title}</h3>
              <p>{memories[selectedPhoto].caption}</p>
              <span>
                {selectedPhoto + 1} / {memories.length}
              </span>
            </motion.div>

            <button
              className="lightbox-arrow lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
            >
              <ChevronRight size={30} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
