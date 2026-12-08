import { ArrowUp } from 'lucide-react';

const Footer = () => (
  <footer className="site-footer">
    <div className="wrap footer-inner">
      <p>© {new Date().getFullYear()} Anchal Kumar Shrivastav</p>
      <a className="text-link" href="#main-content">Back to top <ArrowUp size={16} /></a>
    </div>
  </footer>
);

export default Footer;
