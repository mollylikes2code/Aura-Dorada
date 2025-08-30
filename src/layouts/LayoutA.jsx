import Nav from "../components/Nav.jsx";
import Header from "../components/Header.jsx";
import SectionA from "../components/SectionA.jsx";
import SectionB from "../components/SectionB.jsx";
import SectionC from "../components/SectionC.jsx";

export default function LayoutA() {
  return (
    <>
      <Nav />
      <div className="page layout-a">
        <Header />
        <main className="main-body">
          <SectionA />
          <SectionB />
          <SectionC />
        </main>
        <footer className="site-footer">Footer</footer>
      </div>
    </>
  );
}
