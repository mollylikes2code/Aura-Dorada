import { useEffect, useState } from "react";

const LAYOUTS = [
  { value: "a", label: "Layout A" },
  { value: "b", label: "Layout B" },
  { value: "c", label: "Layout C" }, // <— new
];


function getInitialLayout() {
  const url = new URL(window.location.href);
  const fromQuery = url.searchParams.get("layout");
  if (fromQuery) return fromQuery;
  const fromLS = localStorage.getItem("layoutChoice");
  return fromLS || "a";
}

export default function LayoutSwitcher({ onChange }) {
  const [layout, setLayout] = useState(getInitialLayout);

  useEffect(() => {
    // persist + keep URL shareable
    localStorage.setItem("layoutChoice", layout);
    const url = new URL(window.location.href);
    url.searchParams.set("layout", layout);
    window.history.replaceState({}, "", url);
    onChange?.(layout);
  }, [layout, onChange]);

  return (
    <div className="layout-switcher" aria-label="Layout Switcher">
      <label>
        Layout:&nbsp;
        <select
          value={layout}
          onChange={(e) => setLayout(e.target.value)}
          aria-label="Choose layout"
        >
          {LAYOUTS.map((l) => (
            <option key={l.value} value={l.value}>{l.label}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
