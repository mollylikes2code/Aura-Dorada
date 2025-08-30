import { useState } from "react";
import LayoutSwitcher from "./components/LayoutSwitcher.jsx";
import LayoutA from "./layouts/LayoutA.jsx";
import LayoutB from "./layouts/LayoutB.jsx";
import LayoutC from "./layouts/LayoutC.jsx";

export default function App() {
  const [layout, setLayout] = useState("a");
  const Layout = layout === "b" ? LayoutB : layout === "c" ? LayoutC : LayoutA;

  return (
    <>
      <LayoutSwitcher onChange={setLayout} />
      <Layout />
    </>
  );
}
