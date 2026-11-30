import { useState } from 'react'
import SocialIcons from './SocialIcons.jsx'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  return (
    <footer className="footer">
      <div className="footer-overlay">
        <div className="footer-container">
          <div className="footer-col">
            <h3>WORKING HOURS</h3>
            <p>Monday - Friday: 08:00 am - 08:30 pm</p>
            <p>Saturday: 10:00 am - 06:30 pm</p>
            <p>Sunday: 10:00 am - 04:30 pm</p>
          </div>
          <div className="footer-col center-col">
            <div className="footer-logo">
              <i className="fa-solid fa-cake-candles" />
              <h2>The Bun Run</h2>
            </div>
            <p>Freshly baked happiness every day. Delicious cakes, pastries and desserts made with love.</p>
            <SocialIcons />
          </div>
          <div className="footer-col">
            <h3>SUBSCRIBE</h3>
            <p>Get latest updates and offers.</p>
            <form className="subscribe-form" onSubmit={(e) => { e.preventDefault(); setDone(true); setEmail('') }}>
              <input type="email" required aria-label="Email Address" placeholder="Email Address"
                value={email} onChange={(e) => { setEmail(e.target.value); setDone(false) }} />
              <button type="submit" aria-label="Subscribe"><i className="fa-solid fa-paper-plane" /></button>
            </form>
            {done && <p role="status">Demo subscription complete ayyindi.</p>}
          </div>
        </div>
        <div className="footer-bottom">Copyright © 2026 All rights reserved | Made with ❤️ by The Bun Run</div>
      </div>
    </footer>
  )
}
