import heroImg from "../imgs/AD_background.png";

export default function HeroSticker() {
  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="sticker">
          <p className="overline">shop our</p>
          <h1 className="hero-title">
            BEST <span>SELLER</span>
          </h1>
          <p className="hero-copy">
            Vibe-forward planners & goodies that spark joy.
          </p>
          <button className="btn btn-cta">Shop Now</button>
        </div>

        <div className="hero-photo">
          <img src={heroImg} alt="Featured collection" />
        </div>
      </div>
    </section>
  );
}
