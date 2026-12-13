import React from 'react';
import { Script } from 'gatsby';

const year = new Date().getFullYear();

const trim = (path) => path.replace(/\/+$/, '') || '/';

/**
 * The shared shell around every page: the header, the page, the footer, then the theme's script, which
 * Script starts once React has taken over the elements it edits
 * @param {object} props - The page as children, and its location, which marks its own link as current
 */
export default function Layout({ children, location }) {
  const current = (path) => ((path === '/blog/' ? /^\/blog(\/page\/\d+)?\/?$/.test(trim(location.pathname)) : trim(path) === trim(location.pathname)) ? { 'aria-current': 'page' } : {});
  return (
<>
<a className="skip" href="#main">Skip to content</a>
  <p className="topbar">Farm stand open <strong>Fri to Sun, 9 to 6</strong> on County Road B. The honor box never closes.</p>
  <header className="site-header">
    <div className="wrap">
      <a className="logo" href="/" aria-label="Bramblecut Farm, home">
        <img src="/assets/img/mark.svg" alt="" width="46" height="46" />{' '}
        <span>Bramblecut<small>Farm · Est. 2011</small></span>
      </a>{' '}
      <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span aria-hidden="true"></span>Menu</button>
      <nav className="nav" id="site-nav" aria-label="Main">
        <ul>
          <li><a href="/" {...current("/")}>Home</a></li>
          <li><a href="/pricing/" {...current("/pricing/")}>Shares &amp; pricing</a></li>
          <li><a href="/about/" {...current("/about/")}>About the farm</a></li>
          <li><a href="/blog/" {...current("/blog/")}>Farm notes</a></li>
          <li><a href="/contact/" {...current("/contact/")}>Contact</a></li>
        </ul>
        <a className="btn btn--sm" href="/pricing/">Join the CSA</a>
      </nav>
    </div>
  </header>
{children}
<footer className="site-footer">
    <div className="wrap">
      <div>
        <a className="logo" href="/" aria-label="Bramblecut Farm, home"><img src="/assets/img/mark.svg" alt="" width="46" height="46" /><span>Bramblecut<small>Farm · Est. 2011</small></span></a>
        <p>Certified organic vegetables from 22 acres of Driftless hillside near Viroqua, Wisconsin. Grown by five people, a lot of volunteers, and one very old tractor.</p>
      </div>
      <div>
        <h2>The farm</h2>
        <ul><li><a href="/">Home</a></li><li><a href="/pricing/">Shares &amp; pricing</a></li><li><a href="/about/">About the farm</a></li><li><a href="/about/#visit">Visit the stand</a></li><li><a href="/blog/">Farm notes</a></li><li><a href="/contact/">Contact the farm</a></li></ul>
      </div>
      <div>
        <h2>Farm stand</h2>
        <ul><li>Fri to Sun, 9 am to 6 pm</li><li>E4410 County Road B</li><li>Viroqua, WI 54665</li></ul>
      </div>
      <div>
        <h2>Write to us</h2>
        <ul><li><a href="mailto:support@dreamr.design">support@dreamr.design</a></li><li>(608) 555-0147</li><li>We answer after chores.</li></ul>
      </div>
      <p className="copy"><span>© {year} Bramblecut Farm. Grown in Vernon County, Wisconsin.</span><span>Certified organic since 2014</span></p>
      <p className="theme-credit">Free theme by <a href="https://dreamr-design.github.io/dreamr-web" rel="noopener">Dreamr</a>. Built with <a href="https://chatsy.ai" rel="noopener">Chatsy AI chat</a> and <a href="https://slapform.com" rel="noopener">Slapform forms</a>.</p>
    </div>
  </footer>
<Script src="/assets/js/main.js" />
</>
  );
}
