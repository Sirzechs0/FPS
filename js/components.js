/* ============================================================
   FILMING PASCIAN STORIES — Shared HTML Components
   This file injects the nav and footer into all pages.
   ============================================================ */

const LOGO_URL = 'https://scontent.fmnl37-1.fna.fbcdn.net/v/t39.30808-6/309711898_471684018332181_1617095942729305310_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=rYcN-b_V0xMQ7kNvwEoASA0&_nc_oc=Ado3AlzIn-3MTCYXbB_1vU-ptsOc3_mcKvilHjvF56pzxNk0wyuz-0iWJFxEmmdvIMI&_nc_zt=23&_nc_ht=scontent.fmnl37-1.fna&_nc_gid=I1rsxPV_5U-zHUIHe5f6dw&_nc_ss=7a3a8&oh=00_Af0OulmWd1_AAsWL3xY6GfK3tMy2DstT1k1ASh2oNltyhw&oe=69E26689';

const NAV_HTML = `
<div class="shutter"></div>
<div class="grain-overlay"></div>

<div id="page-loader">
  <div class="loader-logo"></div>
  <div class="loader-text">Filming Pascian Stories</div>
  <div class="loader-bar"></div>
</div>

<nav id="navbar">
  <div class="nav-inner">
    <a href="index.html" class="nav-logo">
      <img src="${LOGO_URL}" alt="FPS Logo" onerror="this.style.display='none'">
      <div class="nav-logo-text">
        <span class="abbr">FPS</span>
        <span class="full">Filming Pascian Stories</span>
      </div>
    </a>
    <ul class="nav-links">
      <li><a href="index.html">Home</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="gallery.html">Gallery</a></li>
      <li><a href="events.html">Events</a></li>
      <li><a href="members.html">Members</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <a href="contact.html" class="nav-cta">Join Us</a>
    <button class="nav-hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>

<nav class="nav-mobile-menu">
  <a href="index.html">Home</a>
  <a href="about.html">About</a>
  <a href="gallery.html">Gallery</a>
  <a href="events.html">Events</a>
  <a href="members.html">Members</a>
  <a href="contact.html">Contact</a>
</nav>
`;

const FOOTER_HTML = `
<footer>
  <div class="footer-inner">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="nav-logo-text">
          <span class="abbr">FPS</span>
          <span class="full" style="font-size:0.7rem;letter-spacing:0.2em">Filming Pascian Stories</span>
        </div>
        <p>A photography and videography club dedicated to capturing and preserving the authentic stories of Pascian life — one frame at a time.</p>
        <div class="footer-social">
          <a href="#" class="social-btn" title="Facebook"><i class="fab fa-facebook-f"></i></a>
          <a href="#" class="social-btn" title="Instagram"><i class="fab fa-instagram"></i></a>
          <a href="#" class="social-btn" title="YouTube"><i class="fab fa-youtube"></i></a>
          <a href="#" class="social-btn" title="TikTok"><i class="fab fa-tiktok"></i></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Navigate</h4>
        <ul>
          <li><a href="index.html"><i class="fas fa-chevron-right" style="font-size:0.5rem"></i> Home</a></li>
          <li><a href="about.html"><i class="fas fa-chevron-right" style="font-size:0.5rem"></i> About Us</a></li>
          <li><a href="gallery.html"><i class="fas fa-chevron-right" style="font-size:0.5rem"></i> Gallery</a></li>
          <li><a href="events.html"><i class="fas fa-chevron-right" style="font-size:0.5rem"></i> Events</a></li>
          <li><a href="members.html"><i class="fas fa-chevron-right" style="font-size:0.5rem"></i> Members</a></li>
          <li><a href="contact.html"><i class="fas fa-chevron-right" style="font-size:0.5rem"></i> Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Club</h4>
        <ul>
          <li><a href="about.html#mission"><i class="fas fa-chevron-right" style="font-size:0.5rem"></i> Our Mission</a></li>
          <li><a href="members.html#officers"><i class="fas fa-chevron-right" style="font-size:0.5rem"></i> Officers</a></li>
          <li><a href="events.html#upcoming"><i class="fas fa-chevron-right" style="font-size:0.5rem"></i> Upcoming Events</a></li>
          <li><a href="gallery.html#photos"><i class="fas fa-chevron-right" style="font-size:0.5rem"></i> Photo Archive</a></li>
          <li><a href="gallery.html#videos"><i class="fas fa-chevron-right" style="font-size:0.5rem"></i> Video Works</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Connect</h4>
        <ul>
          <li><a href="mailto:fps@example.edu.ph"><i class="fas fa-envelope" style="font-size:0.65rem"></i> fps@example.edu.ph</a></li>
          <li><a href="#"><i class="fab fa-facebook-f" style="font-size:0.65rem"></i> Facebook Page</a></li>
          <li><a href="#"><i class="fab fa-instagram" style="font-size:0.65rem"></i> @fps_official</a></li>
          <li><a href="#"><i class="fab fa-youtube" style="font-size:0.65rem"></i> YouTube Channel</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2025 Filming Pascian Stories. All rights reserved.</span>
      <span style="display:flex;gap:1rem">
        <span>Photography Club</span>
        <span>·</span>
        <span>Made with ♥ by FPS</span>
      </span>
    </div>
  </div>
</footer>
`;

// Inject into page
document.addEventListener('DOMContentLoaded', () => {
  // Insert nav at start of body
  const navContainer = document.getElementById('nav-container');
  if (navContainer) navContainer.innerHTML = NAV_HTML;

  // Insert footer
  const footerContainer = document.getElementById('footer-container');
  if (footerContainer) footerContainer.innerHTML = FOOTER_HTML;
});