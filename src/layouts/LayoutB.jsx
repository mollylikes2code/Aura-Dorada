import Nav from "../components/Nav.jsx";
import Header from "../components/Header.jsx";
import SectionA from "../components/SectionA.jsx";
import SectionB from "../components/SectionB.jsx";
import SectionC from "../components/SectionC.jsx";

export default function LayoutB() {
  return (
    <>
      <Nav />
      <div className="page layout-b">
        <Header />
        <main className="main-body">
          {/* Two-column band */}
          <div className="content-grid">
            <SectionA /> {/* wide left */}
            <SectionB /> {/* narrow right */}
          </div>

          {/* Big block stays full-width */}
          <SectionC />
        </main>
        <footer className="site-footer">Footer</footer>
      </div>
    </>
  );
}
