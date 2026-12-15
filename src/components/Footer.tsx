import { navigation, personal } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <a className="footer-brand" href="#top">
          {personal.brand}
        </a>
        <p>Building useful things for the web.</p>
      </div>
      <nav aria-label="Footer navigation">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <p className="copyright">© {new Date().getFullYear()} {personal.brand}</p>
    </footer>
  )
}
