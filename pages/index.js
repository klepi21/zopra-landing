import Head from 'next/head';
import { useRef } from 'react';
import styles from '../styles/Home.module.css';

const APP_STORE_URL = 'https://apps.apple.com/gr/app/zopra-%CF%8C%CE%BD%CE%BF%CE%BC%CE%B1-%CE%B6%CF%8E%CE%BF-%CF%80%CF%81%CE%AC%CE%B3%CE%BC%CE%B1/id6771102888';
const SITE_URL = 'https://zopra.app';
const TITLE = 'ZOPRA | Όνομα Ζώο Πράγμα online, παιχνίδι λέξεων με φίλους';
const DESCRIPTION =
  'ZOPRA: το κλασικό Όνομα Ζώο Πράγμα στο κινητό. Παίξε online με φίλους σε πραγματικό χρόνο, δοκίμασε το Καθημερινό Γράμμα και ανέβα στην κατάταξη. Δωρεάν για iPhone.';
const OG_IMAGE = `${SITE_URL}/og-image.png`;

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'ZOPRA: Όνομα Ζώο Πράγμα',
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.6', ratingCount: '18' },
  operatingSystem: 'iOS',
  applicationCategory: 'GameApplication',
  description: DESCRIPTION,
  url: SITE_URL,
  image: OG_IMAGE,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  publisher: { '@type': 'Organization', name: 'ZOPRA', url: SITE_URL },
};

const FAQS = [
  { q: 'Είναι δωρεάν το ZOPRA;', a: 'Ναι. Το κατεβάζεις και παίζεις χωρίς χρέωση και χωρίς συνδρομή.' },
  { q: 'Πόσοι παίκτες μπορούν να παίξουν μαζί;', a: 'Έως 8 παίκτες σε κάθε δωμάτιο, ιδιωτικό ή δημόσιο. Χρειάζονται τουλάχιστον 2 για να ξεκινήσει ένα παιχνίδι.' },
  { q: 'Τι είναι το Καθημερινό Γράμμα;', a: 'Κάθε μέρα όλοι οι παίκτες παίρνουν το ίδιο γράμμα και πέντε κατηγορίες. Έχεις ένα λεπτό και μία προσπάθεια. Παίζεις μόνος σου, όποτε θέλεις, και συγκρίνεις το σκορ σου με όλη την Ελλάδα.' },
  { q: 'Πώς παίζω με την παρέα μου;', a: 'Πατάς «Με φίλους», φτιάχνεις δωμάτιο και στέλνεις τον κωδικό στην παρέα σου από το Viber, το WhatsApp ή όπου αλλού θέλεις.' },
  { q: 'Ποιος αποφασίζει αν μια απάντηση μετράει;', a: 'Ένας αυτόματος έλεγχος κοιτάζει κάθε λέξη και μετά ψηφίζει η παρέα. Έτσι δεν υπάρχουν τσακωμοί για το αν η «Αβοκάντο» είναι φρούτο.' },
  { q: 'Χρειάζεται λογαριασμός;', a: 'Ναι, για να κρατάμε το σκορ και την κατάταξή σου. Συνδέεσαι με Apple, Google ή email και διαλέγεις όνομα χρήστη. Παίρνει λιγότερο από ένα λεπτό.' },
  { q: 'Υπάρχει έκδοση για Android;', a: 'Προς το παρόν το ZOPRA είναι διαθέσιμο μόνο για iPhone.' },
];

const FAQ_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const FEATURES = [
  { icon: '🔤', title: 'Καθημερινό Γράμμα', desc: 'Το ίδιο γράμμα για όλους κάθε μέρα. Κράτα το σερί σου και δες τη θέση σου.' },
  { icon: '⚡', title: 'Ζωντανό παιχνίδι', desc: 'Παίξε live με φίλους, χωρίς καθυστερήσεις, σε πραγματικό χρόνο.' },
  { icon: '👥', title: 'Έως 8 Παίκτες', desc: 'Δημιούργησε δωμάτιο και κάλεσε μέχρι 8 άτομα ταυτόχρονα.' },
  { icon: '🌐', title: 'Δημόσια Παιχνίδια', desc: 'Μπες σε ανοιχτά δωμάτια και γνώρισε νέους παίκτες ανά τη χώρα.' },
  { icon: '🏆', title: 'Παγκόσμια Κατάταξη', desc: 'Σύγκρινε το σκορ σου με όλους τους παίκτες του ZOPRA.' },
  { icon: '⭐', title: 'Σύστημα Επιπέδων', desc: 'Ανέβα από Αρχάριος μέχρι Αθάνατος όσο μαζεύεις πόντους.' },
  { icon: '🗳️', title: 'Ψηφίζει η παρέα', desc: 'Αυτόματος έλεγχος λέξεων και ψηφοφορία, για να μη χαλάει κανείς το παιχνίδι.' },
];

// Generates an N-pointed star polygon for the decorative bursts
function starPoints(spikes, outerR, innerR, cx, cy) {
  const pts = [];
  const step = Math.PI / spikes;
  let rot = -Math.PI / 2;
  for (let i = 0; i < spikes; i++) {
    pts.push(`${(cx + Math.cos(rot) * outerR).toFixed(1)},${(cy + Math.sin(rot) * outerR).toFixed(1)}`);
    rot += step;
    pts.push(`${(cx + Math.cos(rot) * innerR).toFixed(1)},${(cy + Math.sin(rot) * innerR).toFixed(1)}`);
    rot += step;
  }
  return pts.join(' ');
}
const STAR_PTS = starPoints(9, 50, 20, 50, 50);

function Starburst({ size = 120, color = '#00C2A8', style }) {
  return (
    <svg
      className={styles.starburst}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={style}
    >
      <polygon points={STAR_PTS} fill={color} opacity="0.55" />
    </svg>
  );
}

function DiagonalLines() {
  return (
    <svg className={styles.linesWrap} preserveAspectRatio="none">
      <line x1="0%" y1="20%" x2="40%" y2="0%" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <line x1="60%" y1="100%" x2="100%" y2="60%" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <line x1="10%" y1="100%" x2="50%" y2="55%" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
    </svg>
  );
}

export default function Home() {
  const trackRef = useRef(null);

  const scrollCarousel = (dir) => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: dir * 300, behavior: 'smooth' });
    }
  };

  return (
    <div className={styles.page}>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta
          name="keywords"
          content="όνομα ζώο πράγμα, όνομα ζώο πράγμα online, παιχνίδι λέξεων, ελληνικό παιχνίδι, παιχνίδι με φίλους online, παιχνίδι παρέας, zopra, παιχνίδι με γράμματα, scattergories ελληνικά, stop παιχνίδι λέξεων, παιχνίδι κινητό δωρεάν, multiplayer word game greek"
        />
        <link rel="canonical" href={SITE_URL} />
        <meta name="apple-itunes-app" content="app-id=6771102888" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="el_GR" />
        <meta property="og:site_name" content="ZOPRA" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_STRUCTURED_DATA) }}
        />
      </Head>

      {/* NAV */}
      <nav className={styles.nav}>
        <div className={styles.navBrand}>
          <img src="/zopra-icon.png" alt="ZOPRA" className={styles.navIcon} width="32" height="32" />
          <span className={styles.navLogo}>ZOPRA</span>
        </div>
        <div className={styles.navLinks}>
          <a href="#about">Σχετικά</a>
          <a href="#features">Χαρακτηριστικά</a>
          <a href="#faq">FAQ</a>
        </div>
        <a href={APP_STORE_URL} className={styles.navCta}>Κατέβασέ το</a>
      </nav>

      {/* HERO */}
      <section className={styles.hero}>
        <DiagonalLines />
        <Starburst size={140} color="#00C2A8" style={{ top: 20, right: 40 }} />

        <div className={styles.heroText}>
          <span className={styles.eyebrow}>Το ελληνικό παιχνίδι λέξεων</span>
          <h1 className={`${styles.heroTitle} ${styles.headlineFont}`}>
            Εύκολος τρόπος<br />να δείξεις<br />
            <span className={styles.heroTitleAccent}>ποιος ξέρει λέξεις</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Όνομα, Ζώο, Πράγμα online, με φίλους, σε πραγματικό χρόνο.
            Ένα γράμμα για όλους και λίγα δευτερόλεπτα για κάθε κατηγορία.
          </p>

          <a href={APP_STORE_URL} className={styles.storeBadge}>
            <AppleLogo size={26} />
            <span className={styles.storeBadgeText}>
              <span className={styles.storeBadgeSmall}>Διαθέσιμο στο</span>
              <span className={styles.storeBadgeBig}>App Store</span>
            </span>
          </a>

          <div className={styles.heroProof}>
            <div className={styles.proofItem}>
              <span className={styles.proofBig}>4,6 <span className={styles.proofStars}>★★★★★</span></span>
              <span className={styles.proofText}>βαθμολογία στο App Store</span>
            </div>
            <div className={styles.proofDivider} />
            <div className={styles.proofItem}>
              <span className={styles.proofBig}>2.000+</span>
              <span className={styles.proofText}>παίκτες έχουν ήδη μπει</span>
            </div>
          </div>
        </div>

        <div className={styles.heroImageWrap}>
          <div className={`${styles.phoneFrame} ${styles.phoneGlow}`}>
            <span className={styles.phoneFrameNotch} />
            <img src="/screenshots/home.jpg" alt="ZOPRA αρχική οθόνη" width="590" height="1280" />
          </div>
        </div>
      </section>

      {/* ABOUT / TWO PHONE SHOWCASE */}
      <section className={styles.aboutSection} id="about">
        <div className={styles.aboutCard}>
          <Starburst size={90} color="#7C3AED" style={{ top: -20, left: -10 }} />
          <div className={`${styles.phoneFrame} ${styles.aboutPhoneBack}`}>
            <span className={styles.phoneFrameNotch} />
            <img src="/screenshots/play.jpg" alt="ZOPRA ένα γράμμα για όλους" width="590" height="1280" />
          </div>
          <div className={`${styles.phoneFrame} ${styles.aboutPhoneFront}`}>
            <span className={styles.phoneFrameNotch} />
            <img src="/screenshots/vote.jpg" alt="ZOPRA η παρέα ψηφίζει" width="590" height="1280" />
          </div>
        </div>
        <div className={styles.aboutText}>
          <span className={styles.eyebrow}>Σχετικά με το παιχνίδι</span>
          <h2 className={`${styles.aboutTitle} ${styles.headlineFont}`}>
            Γράψε γρήγορα, σκέψου πρωτότυπα
          </h2>
          <p className={styles.aboutParagraph}>
            Σε κάθε γύρο κληρώνεται ένα γράμμα και έχεις λίγα δευτερόλεπτα να γράψεις
            μια λέξη για κάθε κατηγορία. Όσο πιο μοναδική η απάντησή σου, τόσο περισσότεροι
            πόντοι. Στο τέλος ψηφίζει η παρέα ποιες απαντήσεις μετράνε.
          </p>
          <a href={APP_STORE_URL} className={styles.pillBtn}>Δοκίμασέ το Δωρεάν</a>
        </div>
      </section>

      {/* FEATURES — light contrast section */}
      <section className={styles.featuresSection} id="features">
        <div className={styles.featuresInner}>
          <Starburst size={100} color="#7C3AED" style={{ top: -10, right: 20 }} />
          <div className={styles.featuresHeaderRow}>
            <div>
              <span className={styles.eyebrow}>Χαρακτηριστικά</span>
              <h2 className={`${styles.featuresTitle} ${styles.headlineFont}`}>
                Όλα όσα χρειάζεσαι για βραδιές με την παρέα
              </h2>
            </div>
            <div className={styles.carouselNav}>
              <button className={styles.navArrow} onClick={() => scrollCarousel(-1)} aria-label="Πίσω">←</button>
              <button className={`${styles.navArrow} ${styles.navArrowDark}`} onClick={() => scrollCarousel(1)} aria-label="Μπροστά">→</button>
            </div>
          </div>

          <div className={styles.carouselTrack} ref={trackRef}>
            {FEATURES.map((f) => (
              <div key={f.title} className={styles.featureCard}>
                <span className={styles.featureIcon}>{f.icon}</span>
                <div className={styles.featureCardTitle}>{f.title}</div>
                <div className={styles.featureCardDesc}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DAILY LETTER */}
      <section className={styles.dailySection} id="daily">
        <div className={styles.dailyTile}>?</div>
        <div className={styles.dailyText}>
          <span className={styles.eyebrow}>Νέο στο ZOPRA</span>
          <h2 className={`${styles.aboutTitle} ${styles.headlineFont}`}>Καθημερινό Γράμμα</h2>
          <p className={styles.aboutParagraph}>
            Κάθε μέρα όλη η Ελλάδα παίζει με το ίδιο γράμμα και τις ίδιες πέντε κατηγορίες.
            Ένα λεπτό, μία προσπάθεια. Κράτα το σερί σου, δες σε ποια θέση βγήκες και στείλε
            το αποτέλεσμα στην παρέα χωρίς να αποκαλύψεις τις λέξεις σου.
          </p>
          <div className={styles.shareMock}>
            <div>ZOPRA, Καθημερινό Γράμμα</div>
            <div>🟩🟩🟩⬛🟩  48 πόντοι</div>
            <div>🔥 Σερί 6 ημερών</div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faqSection} id="faq">
        <span className={styles.eyebrow}>Συχνές ερωτήσεις</span>
        <h2 className={`${styles.aboutTitle} ${styles.headlineFont}`}>Ό,τι θέλεις να ξέρεις</h2>
        <div className={styles.faqList}>
          {FAQS.map((f) => (
            <details key={f.q} className={styles.faqItem}>
              <summary className={styles.faqQ}>{f.q}</summary>
              <p className={styles.faqA}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.finalCta}>
        <DiagonalLines />
        <h2 className={`${styles.finalCtaTitle} ${styles.headlineFont}`}>
          Ξεκίνα τον πρώτο σου<br />γύρο σε ένα κλικ
        </h2>
        <p className={styles.finalCtaSubtitle}>
          Κατέβασέ το δωρεάν, διάλεξε όνομα χρήστη και σε λιγότερο από ένα λεπτό
          παίζεις με την παρέα σου.
        </p>
        <a href={APP_STORE_URL} className={styles.pillBtn}>Κατέβασέ το Δωρεάν</a>

        <div className={styles.fannedPhones}>
          <Starburst size={70} color="#FFFFFF" style={{ position: 'absolute', left: '18%', top: 0 }} />
          <div className={`${styles.phoneFrame} ${styles.fannedPhone} ${styles.fannedPhoneLeft}`}>
            <span className={styles.phoneFrameNotch} />
            <img src="/screenshots/lobby.jpg" alt="ZOPRA δωμάτιο με φίλους" width="590" height="1280" />
          </div>
          <div className={`${styles.phoneFrame} ${styles.fannedPhone} ${styles.fannedPhoneCenter}`}>
            <span className={styles.phoneFrameNotch} />
            <img src="/screenshots/winner.jpg" alt="ZOPRA τελική κατάταξη" width="590" height="1280" />
          </div>
          <div className={`${styles.phoneFrame} ${styles.fannedPhone} ${styles.fannedPhoneRight}`}>
            <span className={styles.phoneFrameNotch} />
            <img src="/screenshots/daily.jpg" alt="ZOPRA Καθημερινό Γράμμα" width="590" height="1280" />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Zopra</span>
        <a href="/privacy" className={styles.footerLink}>Απόρρητο</a>
        <a href="/terms" className={styles.footerLink}>Όροι χρήσης</a>
        <a href="mailto:kolepidas@gmail.com" className={styles.footerLink}>Υποστήριξη</a>
      </footer>
    </div>
  );
}

function AppleLogo({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.014-.07-.034-.22-.034-.37 0-1.13.555-2.27 1.187-2.98.744-.85 2.05-1.5 3.06-1.54.014.1.03.24.03.27zm4.49 16.66c-.03.07-.45 1.55-1.49 3.06-.97 1.4-1.97 2.79-3.53 2.82-1.51.03-2-.88-3.73-.88-1.73 0-2.27.85-3.7.91-1.49.05-2.62-1.5-3.6-2.9-2-2.86-3.5-8.08-1.47-11.6.99-1.75 2.78-2.86 4.7-2.89 1.47-.03 2.4.95 3.62.95 1.21 0 1.93-.95 3.65-.95.97 0 2.97.09 4.27 2.13-.11.07-2.55 1.49-2.52 4.45.03 3.53 3.1 4.7 3.13 4.71-.02.08-.49 1.7-1.61 3.18z"/>
    </svg>
  );
}
