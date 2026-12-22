import { useEffect, useRef, useState } from 'react';
import portraitOne from '../.trashed-1793855063-1000148281-01.jpeg';
import portraitTwo from '../.trashed-1793855063-718418263_1526577975484270_2585382872972627021_n.jpg';
import portraitThree from '../.trashed-1793855063-IMG-20260714-WA0026.jpg';

const heartShapes = ['♡', '✦', '·', '♡', '✧', '·', '♡', '✦'];

const apologyPoints = [
  ['01', 'I should have listened', 'I should have paused and tried to understand you instead of reacting from anger.'],
  ['02', 'I should have chosen kinder words', 'Being upset is never a reason to speak to you in a hurtful way.'],
  ['03', 'I should never have threatened you', 'That was frightening and unacceptable. You deserved to feel safe with me.'],
  ['04', 'I should have respected your boundaries', 'Your feelings and limits matter, whether or not I understand them straight away.'],
  ['05', 'I should have communicated calmly', 'I could have stepped away, gathered myself, and spoken with care.'],
  ['06', 'I should have made you feel safe', 'My actions should offer comfort and respect, never fear or pressure.'],
];

const sweetNotes = [
  'I still want to make you smile.',
  'I still want to be the person who sends you random cute messages.',
  'I still want to listen to your little stories.',
  'I want my love to feel gentle, not heavy.',
  'I want to show you my sweetness through my actions, not just my words.',
];

const appreciations = [
  ['01', 'Your smile', 'There is a lovely brightness in the way you smile.'],
  ['02', 'Your personality', 'I appreciate the person you are, in all the little ways that make you you.'],
  ['03', 'Your little habits', 'The small, familiar things about you deserve to be treasured.'],
  ['04', 'Your beautiful heart', 'Your feelings deserve tenderness, care, and respect.'],
  ['05', 'Ordinary moments', 'You have a way of making even everyday things feel a little more special.'],
  ['06', 'Uniquely Mirjam', 'There is no one else quite like you, and I am grateful for that.'],
];

const promises = [
  'I will never use threats to express anger.',
  'I will respect your boundaries.',
  'I will communicate without intimidation.',
  'I will take responsibility when I make mistakes.',
  'I will listen to understand, not just respond.',
  'I will give you space when you need it.',
  'I will work on becoming emotionally mature.',
];

const photos = [
  { src: portraitOne, alt: 'Portrait of Mirjam', caption: 'A little moment, just for you.', className: 'polaroid--one' },
  { src: portraitTwo, alt: 'Portrait of Mirjam wearing glasses', caption: 'A face I’m always happy to see.', className: 'polaroid--two' },
  { src: portraitThree, alt: 'Portrait of Mirjam smiling softly', caption: 'One of the lovely things about you.', className: 'polaroid--three' },
];

function Doodle({ kind = 'sparkle', className = '' }) {
  if (kind === 'flower') {
    return <svg className={`doodle ${className}`} viewBox="0 0 48 48" aria-hidden="true"><path d="M24 19c-9-17 9-18 6-1 13-13 23 1 5 7 19 5 10 19-4 8 4 18-12 20-12 2-11 15-24 3-6-9-17 0-13-18 2-9C5-1 21-5 24 19Z" fill="currentColor" opacity=".78"/><circle cx="24" cy="25" r="4" fill="#fff3dd"/><path d="M24 30c-1 8-7 12-12 14" fill="none" stroke="#739072" strokeWidth="2" strokeLinecap="round"/></svg>;
  }
  if (kind === 'heart') {
    return <svg className={`doodle ${className}`} viewBox="0 0 48 48" aria-hidden="true"><path d="M24 41S5 30 5 17c0-10 13-13 19-3 6-10 19-7 19 3 0 13-19 24-19 24Z" fill="currentColor"/><path d="M13 17c1-4 5-5 8-3" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>;
  }
  return <svg className={`doodle ${className}`} viewBox="0 0 48 48" aria-hidden="true"><path d="m24 3 4.8 14.2L43 12l-5.2 13L48 35l-15-1.2L24 48l-5-14.2L4 39l5.2-13L0 13l15 1.2Z" fill="currentColor"/><circle cx="24" cy="24" r="4" fill="#fff3dd"/></svg>;
}

function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function TinyBear() {
  return (
    <svg className="tiny-bear" viewBox="0 0 180 170" role="img" aria-label="A small hand-drawn teddy bear">
      <ellipse cx="90" cy="146" rx="53" ry="9" fill="#5b302b" opacity=".08" />
      <circle cx="50" cy="47" r="18" fill="#d6a47c" />
      <circle cx="130" cy="47" r="18" fill="#d6a47c" />
      <circle cx="50" cy="47" r="8" fill="#f4d8c5" />
      <circle cx="130" cy="47" r="8" fill="#f4d8c5" />
      <path d="M46 79c0-27 19-45 44-45s44 18 44 45v26c0 24-19 39-44 39s-44-15-44-39Z" fill="#e6ba94" />
      <ellipse cx="90" cy="87" rx="26" ry="22" fill="#f6dfcb" />
      <circle cx="80" cy="78" r="3" fill="#563c34" />
      <circle cx="100" cy="78" r="3" fill="#563c34" />
      <ellipse cx="90" cy="87" rx="5" ry="4" fill="#8f5a50" />
      <path d="M85 93q5 6 10 0" fill="none" stroke="#765044" strokeWidth="2" strokeLinecap="round" />
      <circle cx="68" cy="105" r="9" fill="#eeaaa0" opacity=".72" />
      <circle cx="112" cy="105" r="9" fill="#eeaaa0" opacity=".72" />
      <path d="m75 113 15-9 15 9-15 12Z" fill="#bd6762" />
      <circle cx="90" cy="115" r="4" fill="#f4d6b2" />
      <path d="M47 110c-16 2-22 14-14 23 6 7 16 6 23 0m77-23c16 2 22 14 14 23-6 7-16 6-23 0" fill="none" stroke="#d6a47c" strokeWidth="13" strokeLinecap="round" />
    </svg>
  );
}

function App() {
  const [opened, setOpened] = useState(false);
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const [activeNote, setActiveNote] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [musicStatus, setMusicStatus] = useState('');
  const musicRef = useRef(null);
  const musicNeedsGestureRef = useRef(false);
  const lightboxTriggerRef = useRef(null);
  const lightboxCloseRef = useRef(null);

  function startMusic() {
    const music = musicRef.current;
    if (!music || !music.paused) return;
    music.play().then(() => {
      musicNeedsGestureRef.current = false;
      setMusicStatus('');
    }).catch((error) => {
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        musicNeedsGestureRef.current = true;
        setMusicStatus('Autoplay was blocked. Tap anywhere or open the letter to start music.');
      } else {
        console.error('Background music could not be played:', error);
        setMusicStatus('The background music could not be played in this browser.');
      }
    });
  }

  useEffect(() => {
    const retryAfterInteraction = () => {
      if (musicNeedsGestureRef.current || musicRef.current?.paused) startMusic();
    };
    window.addEventListener('pointerdown', retryAfterInteraction);
    window.addEventListener('keydown', retryAfterInteraction);
    startMusic();
    return () => {
      window.removeEventListener('pointerdown', retryAfterInteraction);
      window.removeEventListener('keydown', retryAfterInteraction);
    };
  }, []);

  useEffect(() => {
    if (!lightbox) return undefined;
    lightboxCloseRef.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      lightboxTriggerRef.current?.focus();
    };
  }, [lightbox]);

  function openLetter() {
    startMusic();
    setOpened(true);
    window.setTimeout(() => document.getElementById('apology')?.scrollIntoView({ behavior: 'smooth' }), 160);
  }

  return (
    <div className={`site-shell ${opened ? 'site-shell--open' : ''}`}>
      <audio
        ref={musicRef}
        src={`${import.meta.env.BASE_URL}audio/background-music.mp3`}
        loop
        preload="auto"
        onPlay={() => {
          setMusicStatus('');
        }}
        onError={() => {
          setMusicStatus('The background music file could not be loaded.');
        }}
      />
      <div className="ambient" aria-hidden="true">
        {heartShapes.map((shape, index) => <span key={index} className={`ambient__shape ambient__shape--${index + 1}`}>{shape}</span>)}
      </div>

      {!opened ? (
        <section className="landing" aria-labelledby="landing-title">
          <span className="landing__top-note">a little something, just for you</span>
          <div className="landing__decor landing__decor--left" aria-hidden="true"><Doodle kind="flower" /></div>
          <div className="landing__decor landing__decor--right" aria-hidden="true"><Doodle kind="sparkle" /></div>
          <div className="landing__content">
            <div className="envelope" aria-hidden="true">
              <span className="envelope__stamp">M</span>
              <div className="envelope__flap" />
              <div className="envelope__letter"><span>for Mirjam</span><span className="envelope__heart">♡</span></div>
              <div className="envelope__front" />
            </div>
            <p className="eyebrow landing__eyebrow">a note from my heart</p>
            <h1 id="landing-title">Hey, <span>Mirjam</span>...</h1>
            <p className="landing__subtitle">I have something I really want to tell you.</p>
            <button className="button button--primary landing__button" type="button" onClick={openLetter}>
              <span>Open my little letter</span><span aria-hidden="true">↗</span>
            </button>
            <p className="music-status landing__music-status" role="status">{musicStatus}</p>
            <p className="landing__signature">A Little Sorry, From Your Sweet Boy <span>♡</span></p>
          </div>
          <span className="landing__phase">01 / 10</span>
          <span className="landing__footnote">made with care, and a little courage</span>
        </section>
      ) : (
        <>
          <header className="site-header">
            <a className="wordmark" href="#top" aria-label="Back to the beginning">a little sorry <span>♡</span></a>
            <nav className="chapter-nav" aria-label="Letter chapters">
              <a href="#apology">The apology</a>
              <a href="#sweetness">A little sweetness</a>
              <a href="#promises">What I’ll practise</a>
              <a href="#goodnight">Goodnight</a>
            </nav>
          </header>
          <span className="music-status music-status--header" role="status">{musicStatus}</span>

          <main id="top">
            <section className="letter-intro" id="apology">
              <div className="letter-intro__side-note"><Doodle kind="flower" /> <span>with all<br />my heart</span></div>
              <div className="section-shell">
                <SectionHeading eyebrow="02 — first things first" title={<>First, I owe you<br /><em>an apology.</em></>} />
                <article className="letter-paper">
                  <div className="letter-paper__top">
                    <span>my dearest Mirjam,</span><span className="letter-paper__date">a note I needed to write</span>
                  </div>
                  <div className="letter-paper__body">
                    <p className="letter-paper__lead">I’m truly sorry for hurting you.</p>
                    <p>I am sorry for threatening you and for making you feel bad. You did not deserve to be treated that way. Being upset or angry does not excuse what I said or did, and I will not make excuses for it.</p>
                    <p>I should have spoken with patience and respect. I should have listened, kept my words kind, and made sure you felt safe with me. I understand that saying sorry cannot undo the hurt or repair it automatically.</p>
                    <p>I want to take responsibility—not only in this letter, but in the choices I make from here. I want to learn to handle difficult feelings without hurting or intimidating you, and to show you change through consistent actions over time.</p>
                    <p className="letter-paper__signoff">I am so sorry, Mirjam.<br /><span>with care,</span><br /><span className="handwriting">your sweet boy</span></p>
                  </div>
                  <span className="letter-paper__seal" aria-hidden="true">♡</span>
                </article>
              </div>
              <span className="section-index">02 / 10</span>
            </section>

            <section className="better-section" id="better">
              <div className="section-shell">
                <SectionHeading eyebrow="03 — looking honestly at myself" title={<>Things I should<br /><em>have done better.</em></>} subtitle="I want to name what I got wrong, without softening it." />
                <div className="better-grid">
                  {apologyPoints.map(([number, title, description], index) => (
                    <article className="better-card" key={number} style={{ animationDelay: `${index * 90}ms` }}>
                      <span className="better-card__number">{number}</span>
                      <Doodle kind={index % 3 === 0 ? 'heart' : index % 3 === 1 ? 'sparkle' : 'flower'} className="better-card__icon" />
                      <h3>{title}</h3><p>{description}</p>
                    </article>
                  ))}
                </div>
              </div>
              <span className="section-index">03 / 10</span>
            </section>

            <section className="sweet-section" id="sweetness">
              <div className="sweet-section__wash" aria-hidden="true" />
              <div className="section-shell sweet-section__layout">
                <div className="sweet-section__copy">
                  <span className="eyebrow">04 — the softer side of me</span>
                  <h2>Your sweet boy<br />is <em>still here.</em></h2>
                  <p className="sweet-section__intro">Not as an excuse for anything. Just a little reminder of the warmth I hope to show you—with gentleness, and with actions that match my words.</p>
                  <div className="sweet-note-list">
                    {sweetNotes.map((note, index) => <p key={note} className="sweet-note" style={{ '--note-order': index }}><span>♡</span>{note}</p>)}
                  </div>
                </div>
                <div className="sweet-section__art" aria-label="A little teddy bear with a flower">
                  <div className="bear-spark bear-spark--one">✦</div><div className="bear-spark bear-spark--two">♡</div>
                  <div className="bear-cloud"><TinyBear /></div>
                  <span className="bear-caption handwriting">a tiny bear, a big hug</span>
                  <Doodle kind="flower" className="bear-flower" />
                </div>
              </div>
              <span className="section-index">04 / 10</span>
            </section>

            <section className="appreciation-section" id="appreciation">
              <div className="section-shell">
                <SectionHeading eyebrow="05 — just because you deserve to hear it" title={<>A little appreciation<br /><em>for you.</em></>} subtitle="No grand stories needed. Just a few things about you I hold close." />
                <div className="appreciation-grid">
                  {appreciations.map(([number, title, body], index) => (
                    <article key={number} className={`appreciation-card appreciation-card--${index + 1}`}>
                      <span className="appreciation-card__sticker">{index % 2 === 0 ? '✿' : '✧'}</span>
                      <span className="appreciation-card__number">{number}</span>
                      <h3>{title}</h3><p>{body}</p>
                      <span className="appreciation-card__doodle" aria-hidden="true">{index % 2 === 0 ? '♡' : '✳'}</span>
                    </article>
                  ))}
                </div>
              </div>
              <span className="section-index">05 / 10</span>
            </section>

            <section className="scrapbook-section" id="scrapbook">
              <div className="section-shell">
                <SectionHeading eyebrow="06 — little snapshots of you" title={<>A little<br /><em>scrapbook.</em></>} subtitle="A few photos, kept here like little keepsakes. Tap one to take a closer look." />
                <div className="scrapbook">
                  {photos.map((photo, index) => (
                    <button type="button" className={`polaroid ${photo.className}`} key={photo.src} onClick={(event) => { lightboxTriggerRef.current = event.currentTarget; setLightbox(photo); }} aria-label={`View photo: ${photo.alt}`}>
                      <span className="polaroid__tape" aria-hidden="true" />
                      <img src={photo.src} alt={photo.alt} loading="lazy" />
                      <span className="polaroid__caption handwriting">{photo.caption}</span>
                      <span className="polaroid__number">0{index + 1}</span>
                    </button>
                  ))}
                  <span className="scrapbook__sticker scrapbook__sticker--one">♡</span>
                  <span className="scrapbook__sticker scrapbook__sticker--two">little things<br />I love</span>
                  <Doodle kind="flower" className="scrapbook__flower" />
                </div>
                <p className="scrapbook__footnote"><span>✳</span> Photos can be swapped in <code>src/App.jsx</code> whenever you like.</p>
              </div>
              <span className="section-index">06 / 10</span>
            </section>

            <section className="promise-section" id="promises">
              <div className="section-shell">
                <SectionHeading eyebrow="07 — what I want to practise" title={<>Not just promises.<br /><em>Things I want to practise.</em></>} subtitle="Real change is built through small, consistent actions over time." />
                <div className="promise-list">
                  {promises.map((promise, index) => (
                    <article className="promise-card" key={promise} style={{ animationDelay: `${index * 70}ms` }}>
                      <span className="promise-card__number">0{index + 1}</span>
                      <span className="promise-card__mark" aria-hidden="true">✳</span>
                      <p>{promise}</p>
                    </article>
                  ))}
                </div>
                <p className="promise-note"><span>♡</span> These are not owed to you as proof. They are work I need to do, consistently.</p>
              </div>
              <span className="section-index">07 / 10</span>
            </section>

            <section className="surprise-section" id="surprise">
              <div className="section-shell surprise-section__inner">
                <div className="surprise-section__heading">
                  <span className="eyebrow">08 — a tiny, no-pressure surprise</span>
                  <h2>A little something<br /><em>just for you.</em></h2>
                  <p>No reply needed. Just a little pocket of softness, if you feel like opening it.</p>
                </div>
                <button className={`gift-button ${surpriseOpen ? 'gift-button--open' : ''}`} type="button" onClick={() => setSurpriseOpen((value) => !value)} aria-expanded={surpriseOpen} aria-controls="surprise-note">
                  <span className="gift-button__spark gift-button__spark--one">✧</span>
                  <span className="gift-button__spark gift-button__spark--two">♡</span>
                  <span className="gift-box" aria-hidden="true"><span className="gift-box__lid" /><span className="gift-box__ribbon" /><span className="gift-box__bow" /></span>
                  <span className="gift-button__label">{surpriseOpen ? 'Tuck the little note away' : 'Open your little surprise'}</span>
                </button>
                {surpriseOpen && <div className="heart-burst" aria-hidden="true"><span>♡</span><span>♡</span><span>✦</span><span>♡</span><span>✦</span></div>}
                <div id="surprise-note" className={`surprise-note ${surpriseOpen ? 'surprise-note--visible' : ''}`} aria-live="polite">
                  {surpriseOpen && <><TinyBear /><p>Even on ordinary days, I hope I can bring a little happiness into your world. You deserve kindness every single day.</p><span>♡</span></>}
                </div>
                <div className="tiny-notes" aria-label="Little notes">
                  <button type="button" onClick={() => setActiveNote((activeNote + 1) % sweetNotes.length)}>one more tiny note <span aria-hidden="true">↗</span></button>
                  <p className="handwriting" aria-live="polite">{sweetNotes[activeNote]}</p>
                </div>
              </div>
              <span className="section-index">08 / 10</span>
            </section>

            <section className="heart-section" id="from-my-heart">
              <div className="section-shell heart-section__inner">
                <div className="heart-section__stamp" aria-hidden="true"><span>♡</span></div>
                <span className="eyebrow">09 — the part I hope you remember</span>
                <h2>All I really want<br />you to <em>know...</em></h2>
                <article className="heart-letter">
                  <p>Mirjam, I know I cannot undo the moments when I hurt you. I wish I had handled things differently, and I am truly sorry for making you feel the way you did.</p>
                  <p>You deserve someone who treats you with kindness, even during difficult moments. I don't want to be sweet only when everything is going well. I want to learn how to be gentle even when things are hard.</p>
                  <p>I miss being your sweet boy, but more importantly, I want to become someone whose actions make you feel comfortable and respected.</p>
                  <p>I don't expect you to forget anything overnight or forgive me just because I made this website.</p>
                  <p>I just wanted to say that I'm sorry, that you matter to me, and that I want to do better.</p>
                  <p className="heart-letter__signoff">With all my love, <span className="handwriting">your sweet boy ♡</span></p>
                </article>
                <span className="heart-section__postmark handwriting">always<br />with care</span>
              </div>
              <span className="section-index">09 / 10</span>
            </section>

            <section className="breather-section" aria-label="A quiet little pause">
              <span className="breather-section__rule" />
              <Doodle kind="flower" />
              <p className="handwriting">A quiet little pause, just for you.</p>
              <span className="breather-section__rule" />
            </section>

            <section className="goodnight-section" id="goodnight">
              <div className="goodnight-section__stars" aria-hidden="true">
                {Array.from({ length: 14 }, (_, index) => <span key={index} style={{ left: `${6 + index * 6.3}%`, top: `${9 + ((index * 29) % 72)}%`, animationDelay: `${index * -0.31}s` }}>✦</span>)}
              </div>
              <div className="goodnight-section__content">
                <span className="eyebrow">10 — one last little thing</span>
                <div className="goodnight-envelope" aria-hidden="true"><span>♡</span></div>
                <h2>One last<br /><em>little thing...</em></h2>
                <div className="goodnight-letter">
                  <p>Thank you for taking the time to read this, Mirjam.</p>
                  <p>Whatever you feel, I respect it.</p>
                  <p>You deserve happiness, peace, kindness and a love that feels safe.</p>
                  <p className="goodnight-letter__sorry">I'm sorry, sweetheart.</p>
                  <p className="goodnight-letter__signoff handwriting">From your sweet boy. <span>♡</span></p>
                </div>
                <a className="back-to-top" href="#top">back to the beginning <span aria-hidden="true">↑</span></a>
              </div>
              <span className="section-index">10 / 10</span>
              <footer className="site-footer"><span>made with care, for Mirjam</span><span>♡</span></footer>
            </section>
          </main>
        </>
      )}

      {lightbox && (
        <div className="lightbox" role="presentation" onClick={() => setLightbox(null)}>
          <button ref={lightboxCloseRef} className="lightbox__close" type="button" onClick={() => setLightbox(null)} aria-label="Close photo">×</button>
          <figure className="lightbox__figure" role="dialog" aria-modal="true" aria-label="Photo preview" onClick={(event) => event.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.alt} />
            <figcaption className="handwriting">{lightbox.caption}</figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}

export default App;
