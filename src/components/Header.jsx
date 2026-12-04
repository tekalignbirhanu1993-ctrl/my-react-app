
function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <a href="#home" className="logo">
          GUBRE <span>SHOES</span>
        </a>

        <nav className="navigation">
          <a href="#home">Home</a>
          <a href="#men">Men</a>
          <a href="#women">Women</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          href="https://wa.me/251945865098"
          className="header-button"
          target="_blank"
          rel="noreferrer"
        >
          Contact Us
        </a>
      </div>
    </header>
  );
}

export default Header;
