function CreditLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="flex flex-wrap justify-center gap-x-8 gap-y-3 bg-surface px-5 py-7 text-center text-sm text-slate-300">
      <p>© 2026 LGS JT. All rights reserved.</p>
      <p>Made by <CreditLink href="https://github.com/ahmad-56">Ahmad Hassan</CreditLink></p>
      <p>Presented by <CreditLink href="https://www.instagram.com/lgsjt.itsociety">LGS JT IT Society</CreditLink></p>
    </footer>
  );
}
