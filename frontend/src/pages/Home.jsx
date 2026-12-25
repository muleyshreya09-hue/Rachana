import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";

const cards = [
  {
    title: "Create your outfit",
    description: "Turn your Pinterest inspiration into a personalised outfit.",
    image: "pinterest-logo.jpg",
    alt: "Pinterest logo",
    href: "/create",
    action: "Start Creating",
    style: { background: "#fff8ef" },
    imageStyle: { objectFit: "contain", objectPosition: "center" },
  },
  {
    title: "Explore fabrics",
    description: "Discover fabrics, colours, textures and accessories from local suppliers.",
    image: "fabric-rolls.jpg",
    alt: "Shelves of colourful fabric rolls",
    href: "/fabrics",
    action: "Explore Fabrics",
    style: { background: "var(--sage)" },
    imageStyle: { objectFit: "cover", objectPosition: "center" },
  },
  {
    title: "Rewear & reuse",
    description: "Give your unused clothes a second life through resale, donation and transformation.",
    image: "made-to-be-remade-label.jpg",
    alt: "Garment label reading Made to be Re-made",
    href: "/rewear",
    action: "Explore Rewear",
    style: { background: "var(--terra)" },
    imageStyle: { objectFit: "cover", objectPosition: "center" },
  },
  {
    title: "Find your tailor",
    description: "Connect with talented tailors and designers who can bring your ideas to life.",
    image: "tailor-sewing.jpg",
    alt: "Woman in a red saree stitching at a sewing machine",
    href: "/tailor",
    action: "Find a Tailor",
    style: { background: "#d9c3a5" },
    imageStyle: { objectFit: "cover", objectPosition: "center" },
  },
];

const steps = [
  ["Inspire", "Upload your favourite outfit inspiration."],
  ["Discover", "Explore fabrics, materials and tailors."],
  ["Create", "Get your outfit customised and stitched."],
  ["Deliver", "Receive your finished creation at your doorstep."],
];

const partners = [
  ["Tailors & Designers", "Bring your craft to customers across India."],
  ["Fabric Dealers", "List fabrics and accessories for makers."],
  ["Reuse Partners", "Help old clothes find new lives."],
  ["Delivery Partners", "Carry fabrics and finished outfits."],
];

export default function Home() {
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => {
    document.title = "RACHNA – Imagine it. Create it. Reimagine it.";
    return () => window.clearTimeout(toastTimer.current);
  }, []);

  function showToast(message) {
    window.clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = window.setTimeout(() => setToast(""), 2200);
  }

  return (
    <>
      <Navbar onToast={showToast} />
      <main>
        <section id="home">
          <div className="wrap hero">
            <div>
              <h1>Your imagination. Your creation.</h1>
              <p>
                From Pinterest inspiration to personalised outfits. Discover
                beautiful fabrics, skilled tailors and new possibilities for your
                old clothes.
              </p>
              <div className="cta">
                <Button to="/create">Create an Outfit</Button>
                <Button to="/rewear" variant="ghost">Explore Rewear</Button>
              </div>
            </div>
            <div className="ph" style={{ background: "var(--rose)", borderRadius: "200px 200px 22px 22px" }}>
              <span className="tag">Imagine it. Create it. Reimagine it.</span>
              <img
                src="/assets/images/hero-saree-mannequin.jpg"
                alt="Embroidered peacock-brocade corset blouse and saree on a mannequin"
                style={{ objectFit: "cover", objectPosition: "center top" }}
              />
            </div>
          </div>
        </section>

        <section id="create" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2 style={{ maxWidth: 640 }}>Everything you need to create something beautiful.</h2>
            <div className="grid4">
              {cards.map((card, index) => (
                <article className="card" id={index === 1 ? "fabrics" : index === 3 ? "tailor" : undefined} key={card.title}>
                  <div className="ph" style={card.style}>
                    <img
                      src={`/assets/images/${card.image}`}
                      alt={card.alt}
                      style={card.imageStyle}
                    />
                  </div>
                  <div className="b">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                    <Link className="l" to={card.href}>{card.action}</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="wardrobe">
          <div className="wrap ward">
            <div>
              <h2>Your wardrobe has more possibilities.</h2>
              <p>
                Upload pictures of your existing clothes and discover creative
                ways to reuse, combine or transform them into something completely
                new.
              </p>
              <Button to="/rewear#wardrobe" variant="light">Transform My Wardrobe</Button>
            </div>
            <div className="morph">
              <div className="ph" style={{ background: "var(--beige)" }}>
                <img
                  src="/assets/images/green-silk-saree.jpg"
                  alt="Green and purple silk saree with gold zari border"
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
              </div>
              <span className="arrow" aria-hidden="true">→</span>
              <div className="ph" style={{ background: "var(--rose)" }}>
                <img
                  src="/assets/images/green-kurta.jpg"
                  alt="Green kurta with a purple zari-border panel, made from a saree"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>
            </div>
          </div>
        </section>

        <section id="rewear">
          <div className="wrap split">
            <div className="ph" style={{ background: "var(--sage)", minHeight: 480 }}>
              <img
                src="/assets/images/old-clothes-shelves.jpg"
                alt="Shelves of folded old clothes and fabric scraps"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
            </div>
            <div>
              <h2>Old clothes. New stories.</h2>
              <ul>
                <li>Sell clothes you no longer wear.</li>
                <li>Donate clothes to people who need them.</li>
                <li>Buy pre-loved fabrics and clothing.</li>
                <li>Turn old garments into customised outfits.</li>
              </ul>
              <Button to="/rewear#sell">Give Your Clothes a New Life</Button>
            </div>
          </div>
        </section>

        <section id="how" style={{ background: "var(--beige)" }}>
          <div className="wrap">
            <h2 style={{ textAlign: "center" }}>How RACHNA works</h2>
            <div className="steps">
              {steps.map(([title, description], index) => (
                <div className="step" key={title}>
                  <div className="dot">{index + 1}</div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="delivery" style={{ background: "var(--ivory)" }}>
          <div className="wrap deliv">
            <div>
              <h2>From our creative community to your doorstep.</h2>
              <p>
                Whether it&apos;s fabric from a supplier, your old clothes ready
                for transformation, or your finished outfit, RACHNA aims to make
                the entire journey convenient.
              </p>
              <p style={{ marginTop: 16 }}>
                <Button to="/delivery" variant="ghost">Explore RACHNA Delivery</Button>
              </p>
            </div>
            <div
              className="van"
              role="img"
              aria-label="Illustration of a forest green and cream RACHNA delivery van"
            >
              <svg viewBox="0 0 240 110" aria-hidden="true">
                <rect x="10" y="20" width="130" height="58" rx="8" fill="#354D3D" />
                <path d="M140 36h44l24 24v18h-68z" fill="#354D3D" />
                <path d="M150 44h30l14 16h-44z" fill="#F5F0E7" />
                <text x="75" y="56" textAnchor="middle" fontFamily="Georgia,serif" fontSize="17" fill="#F5F0E7">
                  RACHNA
                </text>
                <circle cx="50" cy="82" r="13" fill="#302F2B" />
                <circle cx="170" cy="82" r="13" fill="#302F2B" />
                <circle cx="50" cy="82" r="5" fill="#E5D8C6" />
                <circle cx="170" cy="82" r="5" fill="#E5D8C6" />
              </svg>
            </div>
          </div>
        </section>

        <section id="partner">
          <div className="wrap">
            <h2 style={{ maxWidth: 620 }}>Are you a part of the fashion community?</h2>
            <div className="partners">
              {partners.map(([title, description]) => (
                <div className="pc" key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
            <Button to="/partner">Become a Partner</Button>
          </div>
        </section>
      </main>
      <Footer onToast={showToast} />
      <div className={`toast${toast ? " show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
