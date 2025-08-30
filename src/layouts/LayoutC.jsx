import Nav from "../components/Nav.jsx";
import Header from "../components/Header.jsx";
import HeroSticker from "../components/HeroSticker.jsx";
import CollectionGrid from "../components/CollectionGrid.jsx";
import BrandBand from "../components/BrandBand.jsx";
import BestSellers from "../components/BestSellers.jsx";

import PackagesGrid from "../components/PackagesGrid.jsx";
import Menu from "../components/Menu.jsx";
import InfoLists from "../components/InfoLists.jsx";
import About from "../components/About.jsx";
import Contact from "../components/Contact.jsx";
import Terms from "../components/Terms.jsx";

export default function LayoutC() {
  return (
    <>
      <Nav />
      <div className="page layout-c">
        <Header />
        <main className="main-body">
          <HeroSticker />
          <CollectionGrid />
          <BrandBand />

          {/* New sections */}
          <PackagesGrid />
          <Menu />
          <InfoLists />
          <About />
          <BestSellers />
          <Contact />
          <Terms />
        </main>
        <footer className="site-footer">Footer</footer>
      </div>
    </>
  );
}
