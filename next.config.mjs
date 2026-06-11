:root {
  --cream: #fff7ea;
  --paper: #fffaf2;
  --coral: #f9735b;
  --rose: #f5a4a6;
  --sun: #ffd166;
  --mint: #7ac9a7;
  --blue: #213a8f;
  --navy: #18324a;
  --text: #23313d;
  --muted: #65737f;
  --shadow: 0 24px 80px rgba(35, 49, 61, 0.16);
  --radius: 32px;
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  background: var(--cream);
  color: var(--text);
  font-family: Arial, Helvetica, sans-serif;
}

a { color: inherit; text-decoration: none; }

.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 18px clamp(18px, 5vw, 70px);
  background: rgba(255, 247, 234, 0.86);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(24, 50, 74, 0.08);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-weight: 900;
  letter-spacing: -0.03em;
  color: var(--navy);
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 16px;
  background: linear-gradient(135deg, var(--coral), var(--sun));
  color: white;
  box-shadow: 0 10px 30px rgba(249, 115, 91, 0.35);
}

nav {
  display: flex;
  align-items: center;
  gap: clamp(12px, 2vw, 28px);
  font-size: 0.95rem;
  font-weight: 700;
}

nav a:not(.nav-button) { color: var(--navy); opacity: 0.85; }

.nav-button,
.primary-button,
.secondary-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  font-weight: 800;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.nav-button {
  padding: 10px 16px;
  background: var(--navy);
  color: white;
}

.primary-button {
  padding: 15px 24px;
  background: var(--coral);
  color: white;
  box-shadow: 0 16px 34px rgba(249, 115, 91, 0.32);
}

.secondary-button {
  padding: 15px 24px;
  background: white;
  color: var(--navy);
  border: 1px solid rgba(24, 50, 74, 0.12);
}

.nav-button:hover,
.primary-button:hover,
.secondary-button:hover { transform: translateY(-2px); }

.hero {
  position: relative;
  min-height: 780px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 36px;
  align-items: center;
  overflow: hidden;
  padding: 90px clamp(18px, 5vw, 70px) 70px;
}

.hero::before {
  content: '';
  position: absolute;
  inset: 30px clamp(18px, 5vw, 70px);
  border-radius: 56px;
  background:
    radial-gradient(circle at 18% 25%, rgba(255, 209, 102, 0.8), transparent 24%),
    radial-gradient(circle at 72% 20%, rgba(122, 201, 167, 0.55), transparent 23%),
    linear-gradient(135deg, #fffdf8 0%, #ffe8d2 46%, #ffd0bf 100%);
  box-shadow: var(--shadow);
  z-index: -2;
}

.hero-bg {
  position: absolute;
  border-radius: 999px;
  filter: blur(2px);
  z-index: -1;
}

.hero-bg-one {
  width: 230px;
  height: 230px;
  left: 6%;
  bottom: 7%;
  background: rgba(249, 115, 91, 0.22);
}

.hero-bg-two {
  width: 340px;
  height: 340px;
  right: 9%;
  top: 20%;
  background: rgba(33, 58, 143, 0.12);
}

.hero-content {
  max-width: 800px;
  padding-left: clamp(8px, 4vw, 54px);
}

.eyebrow,
.section-label {
  margin: 0 0 16px;
  text-transform: uppercase;
  font-size: 0.82rem;
  font-weight: 900;
  color: var(--coral);
  letter-spacing: 0.14em;
}

h1,
h2,
h3,
p { margin-top: 0; }

h1 {
  max-width: 780px;
  margin-bottom: 24px;
  color: var(--navy);
  font-size: clamp(3.8rem, 9vw, 9rem);
  line-height: 0.88;
  letter-spacing: -0.08em;
}

.lead {
  max-width: 650px;
  margin-bottom: 32px;
  font-size: clamp(1.15rem, 2vw, 1.45rem);
  line-height: 1.55;
  color: #34495a;
}

.hero-actions { display: flex; gap: 14px; flex-wrap: wrap; }

.event-card {
  align-self: end;
  margin-bottom: 44px;
  padding: 28px;
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.76);
  border: 1px solid rgba(255, 255, 255, 0.78);
  box-shadow: 0 20px 60px rgba(35, 49, 61, 0.13);
  display: grid;
  gap: 13px;
  font-weight: 800;
  color: var(--navy);
}

.event-card .date {
  font-size: 2.3rem;
  letter-spacing: -0.06em;
}

.event-card strong {
  color: var(--coral);
}

.countdown {
  margin: -28px auto 0;
  position: relative;
  z-index: 3;
  width: min(980px, calc(100% - 36px));
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-radius: 28px;
  overflow: hidden;
  background: var(--navy);
  color: white;
  box-shadow: var(--shadow);
}

.countdown div {
  padding: 28px 18px;
  display: grid;
  place-items: center;
  border-right: 1px solid rgba(255,255,255,0.12);
}

.countdown div:last-child { border-right: none; }

.countdown strong {
  font-size: clamp(2rem, 5vw, 4rem);
  letter-spacing: -0.07em;
}

.countdown span {
  color: rgba(255,255,255,0.72);
  font-weight: 700;
}

.section {
  padding: 100px clamp(18px, 5vw, 70px);
}

.about-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 58px;
  align-items: start;
}

h2 {
  max-width: 760px;
  font-size: clamp(2.25rem, 5vw, 5rem);
  line-height: 0.95;
  color: var(--navy);
  letter-spacing: -0.065em;
}

.section-copy p,
.section-heading p,
.join-section p {
  color: var(--muted);
  font-size: 1.1rem;
  line-height: 1.75;
}

.highlight-list {
  margin: 24px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  list-style: none;
}

.highlight-list li {
  padding: 18px;
  background: var(--paper);
  border-radius: 20px;
  font-weight: 800;
  box-shadow: 0 12px 28px rgba(35, 49, 61, 0.06);
}

.programme-section {
  background: #fff0df;
}

.section-heading {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 42px;
}

.programme-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.programme-card {
  min-height: 280px;
  padding: 26px;
  border-radius: 30px;
  background: white;
  box-shadow: 0 18px 50px rgba(35, 49, 61, 0.08);
}

.programme-card time {
  display: inline-flex;
  margin-bottom: 20px;
  padding: 8px 12px;
  border-radius: 999px;
  background: #ffe0d4;
  color: var(--coral);
  font-weight: 900;
}

.programme-card h3 {
  color: var(--navy);
  font-size: 1.35rem;
  letter-spacing: -0.03em;
}

.programme-card p {
  color: var(--muted);
  line-height: 1.65;
}

.map-card {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 28px;
  max-width: 1180px;
  margin: 0 auto;
}

.map-visual {
  position: relative;
  min-height: 470px;
  border-radius: 38px;
  background:
    radial-gradient(circle at 20% 25%, rgba(122, 201, 167, 0.6), transparent 18%),
    radial-gradient(circle at 72% 58%, rgba(255, 209, 102, 0.68), transparent 19%),
    linear-gradient(135deg, #d9f2df, #f8f0bf 47%, #ffd9cf);
  overflow: hidden;
  box-shadow: var(--shadow);
}

.map-visual::before,
.map-visual::after {
  content: '';
  position: absolute;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.5);
}

.map-visual::before { width: 480px; height: 90px; left: 10%; top: 44%; transform: rotate(-18deg); }
.map-visual::after { width: 360px; height: 72px; right: -4%; bottom: 24%; transform: rotate(20deg); }

.pin {
  position: absolute;
  z-index: 2;
  padding: 10px 14px;
  border-radius: 999px;
  background: var(--navy);
  color: white;
  font-weight: 900;
  box-shadow: 0 14px 28px rgba(24, 50, 74, 0.25);
}

.pin-one { left: 18%; top: 22%; }
.pin-two { right: 21%; top: 29%; background: var(--coral); }
.pin-three { left: 43%; bottom: 26%; background: var(--mint); color: var(--navy); }
.pin-four { right: 13%; bottom: 18%; background: var(--sun); color: var(--navy); }

.zones {
  display: grid;
  gap: 14px;
}

.zones span,
.partner-grid span {
  padding: 20px;
  border-radius: 22px;
  background: white;
  color: var(--navy);
  font-weight: 900;
  box-shadow: 0 12px 30px rgba(35, 49, 61, 0.07);
}

.quote-section {
  padding-top: 20px;
}

.quote-card {
  max-width: 1000px;
  margin: 0 auto;
  padding: clamp(34px, 6vw, 78px);
  border-radius: 42px;
  background: var(--navy);
  color: white;
  box-shadow: var(--shadow);
}

.quote-card p {
  font-size: clamp(1.8rem, 4vw, 4rem);
  line-height: 1.05;
  letter-spacing: -0.055em;
}

.quote-card span {
  color: rgba(255,255,255,0.7);
  font-weight: 800;
}

.join-section {
  max-width: 940px;
  margin: 0 auto;
  text-align: center;
}

.join-section .primary-button { margin-top: 18px; }

.partners-section {
  padding-top: 50px;
}

.partner-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.footer {
  margin: 20px clamp(18px, 5vw, 70px) 40px;
  padding: 28px;
  border-radius: 32px;
  background: white;
  box-shadow: 0 16px 40px rgba(35, 49, 61, 0.08);
}

.eu-block {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 24px;
  align-items: center;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(24, 50, 74, 0.1);
}

.eu-logo {
  height: 90px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  background: var(--blue);
  color: #ffcc00;
  font-size: 2.4rem;
  font-weight: 900;
}

.eu-block p {
  margin: 0;
  color: var(--muted);
  line-height: 1.55;
  font-size: 0.95rem;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding-top: 22px;
  color: var(--navy);
  font-weight: 900;
}

@media (max-width: 980px) {
  .site-header { align-items: flex-start; }
  nav { display: none; }
  .hero { grid-template-columns: 1fr; min-height: auto; }
  .event-card { margin: 0; max-width: 460px; }
  .about-grid,
  .map-card,
  .eu-block { grid-template-columns: 1fr; }
  .programme-list,
  .partner-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .hero { padding-top: 48px; }
  .hero::before { inset: 12px; border-radius: 34px; }
  .hero-content { padding-left: 0; }
  h1 { font-size: clamp(3.3rem, 18vw, 5rem); }
  .countdown { grid-template-columns: repeat(2, 1fr); }
  .highlight-list,
  .programme-list,
  .partner-grid { grid-template-columns: 1fr; }
  .map-visual { min-height: 360px; }
  .footer-bottom { flex-direction: column; }
}
