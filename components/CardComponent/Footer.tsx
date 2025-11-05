export default function Footer() {
  return (
    <footer className="py-10 border-t border-white/10">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-codrix-muted">
        <p>
          © {new Date().getFullYear()} Codrix Solutions. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a href="/services" className="hover:text-codrix-text">
            Services
          </a>
          <a href="/join" className="hover:text-codrix-text">
            Join
          </a>
          <a href="/contact" className="hover:text-codrix-text">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
