import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL('https://www.goldenyearsgames.com'),
  title: {
    default: "Golden Years Games | Classic Brain Training for Seniors",
    template: "%s | Golden Years Games"
  },
  description: "Keep your mind sharp with our collection of classic solitaire, mahjong, and puzzle games. A safe, free, and friendly community for senior brain training.",
  keywords: ["classic games", "senior games", "brain training", "solitaire", "mahjong", "sudoku", "free online games", "elderly games"],
  authors: [{ name: "Golden Years Games Team" }],
  creator: "Golden Years Games",
  openGraph: {
    title: "Golden Years Games | Classic Brain Training for Seniors",
    description: "Keep your mind sharp with our collection of classic solitaire, mahjong, and puzzle games. Completely free and safe.",
    url: 'https://www.goldenyearsgames.com',
    siteName: 'Golden Years Games',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Golden Years Games",
    description: "Classic games designed for seniors. Safe, free, and fun.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable}`}>
        <nav className="navbar">
          <div className="container nav-content">
            <a href="/" style={{ fontFamily: 'var(--font-playfair)', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
              Golden Years Games
            </a>
            <div className="nav-links">
              <a href="/#games">Games</a>
              <a href="/#features">Benefits</a>
              <a href="/#about">About</a>
              <a href="/contact">Contact</a>
            </div>
          </div>
        </nav>
        {children}
        <footer style={{ background: '#1F2937', color: 'white', padding: '3rem 0', marginTop: 'auto' }}>
          <div className="container">
            <div className="grid-3" style={{ marginBottom: '2rem' }}>
              <div>
                <h3 style={{ color: 'white', marginBottom: '1rem', fontFamily: 'var(--font-playfair)' }}>Golden Years Games</h3>
                <p style={{ color: '#D1D5DB' }}>
                  A safe, friendly community for brain training and relaxation.
                  Play your favorite classic games for free.
                </p>
              </div>
              <div>
                <h4 style={{ color: 'white', marginBottom: '1rem' }}>Quick Links</h4>
                <ul style={{ listStyle: 'none' }}>
                  <li style={{ marginBottom: '0.5rem' }}><a href="/" style={{ color: '#D1D5DB' }}>Home</a></li>
                  <li style={{ marginBottom: '0.5rem' }}><a href="#games" style={{ color: '#D1D5DB' }}>Games</a></li>
                </ul>
              </div>
              <div>
                <h4 style={{ color: 'white', marginBottom: '1rem' }}>Legal</h4>
                <ul style={{ listStyle: 'none' }}>
                  <li style={{ marginBottom: '0.5rem' }}><a href="/terms" style={{ color: '#D1D5DB' }}>Terms of Service</a></li>
                  <li style={{ marginBottom: '0.5rem' }}><a href="/privacy-policy" style={{ color: '#D1D5DB' }}>Privacy Policy</a></li>
                  <li style={{ marginBottom: '0.5rem' }}><a href="/contact" style={{ color: '#D1D5DB' }}>Contact Us</a></li>
                </ul>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #374151', paddingTop: '2rem' }}>
              <p style={{ fontSize: '0.875rem', color: '#9CA3AF', marginBottom: '1rem' }}>
                <strong>DISCLAIMER:</strong> This website offers free online puzzle and card games for entertainment purposes only. It does not offer "real money gambling" or an opportunity to win real money or prizes. Practice or success at these games does not imply future success at "real money gambling". The games are intended for an adult audience.
              </p>
              <p style={{ fontSize: '0.875rem', color: '#9CA3AF', textAlign: 'center' }}>
                © {new Date().getFullYear()} Golden Years Games. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
        {/* Google Analytics - Replace 'G-XYZ' with your actual Measurement ID */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XYZ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XYZ');
          `}
        </Script>
      </body>
    </html>
  );
}
