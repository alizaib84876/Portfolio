import { useEffect, useState } from "react";

export function useActiveSection() {
  const [active, setActive] = useState("top");
  useEffect(() => {
    const sections = ["top","projects","experience","about","contact"]
      .map(id => document.getElementById(id));
    function update() {
      const current = sections.filter(el => el && el.getBoundingClientRect().top <= window.innerHeight * .3).pop();
      setActive(current?.id ?? "projects");
    }
    update();
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    return () => {
      window.removeEventListener("scroll",update);
      window.removeEventListener("resize",update);
    };
  },[]);
  return active;
}
