import Image from "next/image";

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Golden Years Games',
    url: 'https://www.goldenyearsgames.com',
    description: 'A dedicated gaming platform for seniors featuring classic games like Solitaire, Mahjong, and Sudoku for brain training and relaxation.',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://www.goldenyearsgames.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    },
    audience: {
      '@type': 'PeopleAudience',
      suggestedAge: {
        '@type': 'QuantitativeValue',
        minValue: 55
      }
    }
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(to right, #FDFBF7, #EFF6FF)', padding: '6rem 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <span style={{
              display: 'inline-block',
              padding: '0.5rem 1rem',
              background: '#DBEAFE',
              color: '#1E40AF',
              borderRadius: '99px',
              fontWeight: '600',
              marginBottom: '1.5rem'
            }}>
              #1 Classic Game Site for Seniors
            </span>
            <h1 style={{
              fontFamily: 'var(--font-playfair)',
              fontSize: '3.5rem',
              color: '#111827',
              marginBottom: '1.5rem',
              lineHeight: '1.2'
            }}>
              Keep Your Mind Sharp & Have Fun
            </h1>
            <p className="text-lg" style={{ color: '#4B5563', marginBottom: '2rem' }}>
              Enjoy our collection of premium, easy-to-read classic games designed specifically for relaxation and brain training. Completely free, no downloads required.
            </p>
            <a href="#games" className="btn btn-primary">
              Play For Free Now
            </a>
          </div>
          <div style={{ flex: 1, minWidth: '300px', position: 'relative' }}>
            <div style={{ position: 'relative', borderRadius: '2rem', overflow: 'hidden', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
              <Image
                src="/images/hero.png"
                alt="Happy elderly couple playing games"
                width={600}
                height={400}
                style={{ width: '100%', height: 'auto', display: 'block' }}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section">
        <div className="container">
          <div className="text-center mb-8">
            <h2 className="text-3xl" style={{ fontFamily: 'var(--font-playfair)', marginBottom: '1rem' }}>
              Why Play With Us?
            </h2>
            <p className="text-lg" style={{ maxWidth: '600px', margin: '0 auto', color: '#6B7280' }}>
              We've built a safe, welcoming space focused on the things that matter most to you.
            </p>
          </div>

          <div className="grid-3">
            <FeatureCard
              title="Brain Training"
              desc="Stimulate your mind with logic and strategy games proven to help maintain cognitive health."
              icon="🧠"
            />
            <FeatureCard
              title="Relax & Unwind"
              desc="Soothing graphics and calm gameplay without the stress of time limits or aggressive ads."
              icon="🌿"
            />
            <FeatureCard
              title="Safe & Secure"
              desc="A guarded environment with no gambling involved. Just pure, innocent fun."
              icon="🛡️"
            />
          </div>
        </div>
      </section>

      {/* Games Section */}
      <section id="games" className="section" style={{ backgroundColor: '#F3F4F6' }}>
        <div className="container">
          <div className="text-center mb-8">
            <h2 className="text-3xl" style={{ fontFamily: 'var(--font-playfair)', marginBottom: '1rem' }}>
              Our Popular Games
            </h2>
            <p className="text-lg" style={{ color: '#6B7280' }}>
              Click any game to start playing instantly.
            </p>
          </div>

          <div className="grid-3">
            <GameCard
              image="/images/solitaire.png"
              title="Classic Solitaire"
              desc="The timeless card game you know and love. Clear the table and feel the satisfaction."
            />
            <GameCard
              image="/images/mahjong.png"
              title="Mahjong Gardens"
              desc="Match beautiful tiles in this relaxing puzzle game. Perfect for pattern recognition."
            />
            <GameCard
              image="/images/sudoku.png"
              title="Daily Sudoku"
              desc="Challenge your logic with new number puzzles every day. Great for memory."
            />
          </div>

          <div className="text-center" style={{ marginTop: '4rem' }}>
            <a href="#" className="btn btn-secondary">
              View All Games
            </a>
          </div>
        </div>
      </section>

      {/* Science of Play Section - NEW */}
      <section className="section">
        <div className="container grid-2">
          <div style={{ position: 'relative', borderRadius: '2rem', overflow: 'hidden', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
            <Image
              src="/images/brain-health.png"
              alt="Illustration of active brain connections"
              width={600}
              height={400}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
          <div>
            <h2 className="text-3xl" style={{ fontFamily: 'var(--font-playfair)', marginBottom: '1.5rem' }}>
              The Science of Play
            </h2>
            <p className="text-lg" style={{ color: '#4B5563', marginBottom: '1.5rem' }}>
              Did you know that playing card and puzzle games can act as a workout for your brain?
            </p>
            <ul style={{ listStyle: 'none', spaceY: '1rem' }}>
              <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'start', gap: '1rem' }}>
                <span style={{ color: 'var(--primary)', fontSize: '1.25rem' }}>✓</span>
                <span style={{ color: '#4B5563' }}><strong>Improves Memory:</strong> Remembering cards and patterns exercises your short-term memory banks.</span>
              </li>
              <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'start', gap: '1rem' }}>
                <span style={{ color: 'var(--primary)', fontSize: '1.25rem' }}>✓</span>
                <span style={{ color: '#4B5563' }}><strong>Enhances Focus:</strong> Concentrating on the game allows you to block out distractions and find a flow state.</span>
              </li>
              <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'start', gap: '1rem' }}>
                <span style={{ color: 'var(--primary)', fontSize: '1.25rem' }}>✓</span>
                <span style={{ color: '#4B5563' }}><strong>Reduces Stress:</strong> The rhythmic nature of these classic games acts as a form of meditation.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Community Section - NEW */}
      <section id="about" className="section" style={{ backgroundColor: '#FFF7ED' }}>
        <div className="container grid-2">
          <div>
            <span style={{ textTransform: 'uppercase', color: '#D97706', fontWeight: 'bold', letterSpacing: '0.05em' }}>Community First</span>
            <h2 className="text-3xl" style={{ fontFamily: 'var(--font-playfair)', marginBottom: '1.5rem', marginTop: '0.5rem' }}>
              A Safe Place to Connect
            </h2>
            <p className="text-lg" style={{ color: '#4B5563', marginBottom: '1.5rem' }}>
              We're more than just games. We're a quiet corner of the internet where you can feel safe.
            </p>
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #FED7AA' }}>
              <p style={{ fontStyle: 'italic', color: '#4B5563', marginBottom: '1rem' }}>
                "I used to worry about clicking the wrong thing on other sites. Here, I know I'm safe. It's just good clean fun."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', background: '#D97706', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>R</div>
                <div>
                  <div style={{ fontWeight: 'bold', color: '#1F2937' }}>Robert T.</div>
                  <div style={{ fontSize: '0.875rem', color: '#6B7280' }}>Member since 2023</div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ position: 'relative', borderRadius: '2rem', overflow: 'hidden', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
            <Image
              src="/images/community.png"
              alt="Seniors enjoying social time"
              width={600}
              height={400}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ backgroundColor: '#1E3A8A', color: 'white' }}>
        <div className="container text-center">
          <h2 className="text-3xl" style={{ fontFamily: 'var(--font-playfair)', marginBottom: '2rem' }}>
            Join 10,000+ Seniors Having Fun
          </h2>
          <div style={{ maxWidth: '800px', margin: '0 auto', fontStyle: 'italic', fontSize: '1.5rem', marginBottom: '2rem' }}>
            "I start every morning with a game of Solitaire here. It wakes up my brain and the large cards are so easy to see!"
          </div>
          <div style={{ fontWeight: 'bold' }}>— Martha S., 72, Florida</div>
        </div>
      </section>

      {/* FAQ Section - NEW */}
      <section className="section" id="faq">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="text-center mb-8">
            <h2 className="text-3xl" style={{ fontFamily: 'var(--font-playfair)', marginBottom: '1rem' }}>
              Frequently Asked Questions
            </h2>
            <p className="text-lg" style={{ color: '#6B7280' }}>
              Everything you need to know about playing with us.
            </p>
          </div>

          <details>
            <summary>Is this website free to use?</summary>
            <p>Yes, absolutely! All of our games are 100% free to play. You will never be asked to pay money to play our games.</p>
          </details>

          <details>
            <summary>Do I need to download anything?</summary>
            <p>No downloads are required. Our games work directly in your web browser (Chrome, Safari, Firefox, or Edge). Just click and play!</p>
          </details>

          <details>
            <summary>Do I need to create an account?</summary>
            <p>No account is needed to play. You can start playing immediately as a guest. We want to make it as easy as possible for you to enjoy yourself.</p>
          </details>

          <details>
            <summary>Can I win real money here?</summary>
            <p>No. Golden Years Games is for entertainment purposes only. There is no real money gambling, and you cannot win cash prizes. We are a social gaming site focused on fun and brain training.</p>
          </details>

          <details>
            <summary>How do I make the game full screen?</summary>
            <p>Most of our games have a "Full Screen" button located in the corner of the game window. This helps make the cards and tiles larger and easier to see.</p>
          </details>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section text-center">
        <div className="container">
          <h2 className="text-3xl" style={{ fontFamily: 'var(--font-playfair)', marginBottom: '1.5rem' }}>
            Ready to Play?
          </h2>
          <p className="text-lg" style={{ marginBottom: '2rem', color: '#4B5563' }}>
            No accounts needed. No downloads. Just click and play.
          </p>
          <a href="#games" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.25rem' }}>
            Start Playing Now
          </a>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ title, desc, icon }) {
  return (
    <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{icon}</div>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#111827' }}>{title}</h3>
      <p style={{ color: '#4B5563' }}>{desc}</p>
    </div>
  );
}

function GameCard({ image, title, desc }) {
  return (
    <div className="card">
      <div style={{ position: 'relative', height: '200px' }}>
        <Image
          src={image}
          alt={title}
          fill
          style={{ objectFit: 'cover' }}
        />
      </div>
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{title}</h3>
        <p style={{ color: '#6B7280', marginBottom: '1.5rem', fontSize: '0.95rem' }}>{desc}</p>
        <button className="btn btn-primary" style={{ width: '100%', fontSize: '1rem' }}>Play Now</button>
      </div>
    </div>
  );
}
