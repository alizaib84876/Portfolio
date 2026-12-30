import { useState } from "react";
import { useActiveSection } from "../useActiveSection";
import { Icon } from "./Icon";

function ThemeSwitch() {
  const [light, setLight] = useState(() =>
    typeof document !== "undefined" && document.documentElement.dataset.theme === "light"
  );
  const label = light ? "Switch to dark theme" : "Switch to light theme";

  function toggleTheme() {
    const next = light ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) meta.content = light ? "#171A20" : "#F5F6F8";
    setLight(!light);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Keep the theme usable even when storage is blocked.
    }
  }

  return (
    <button className="theme-switch" type="button" aria-label={label} title={label} onClick={toggleTheme}>
      <Icon name={light ? "moon" : "sun"} />
    </button>
  );
}

export function Header() {
  const [open,setOpen] = useState(false);
  const active = useActiveSection();
  return <header className="site-header" onKeyDown={e => {if(e.key==="Escape") setOpen(false)}}>
    <nav className="wrap" onClick={e => {if((e.target as Element).closest("a")) setOpen(false)}}>
      <a className="brand" href="/#top"><img width="50" src="/favicon.svg" alt=""/><span>Ali Zaib<small>AI Engineer</small></span></a>
      <div id="links" className={open ? "open" : ""}>
        {["Home","Projects","Experience","About"].map(label => {
          const id = label === "Home" ? "top" : label.toLowerCase();
          return <a key={id} href={"/#"+id} aria-current={active===id ? "location":undefined}>{label}</a>;
        })}
        <a className="mobile-contact" href="/#contact">Get in Touch</a>
      </div>
      <div className="nav-actions">
        <ThemeSwitch />
        <a className="btn touch" href="/#contact">Get in Touch <Icon name="arrow"/></a>
        <button className="menu" aria-controls="links" aria-expanded={open} aria-label="Navigation menu" onClick={()=>setOpen(!open)}><Icon name={open?"close":"menu"}/></button>
      </div>
    </nav>
  </header>;
}
