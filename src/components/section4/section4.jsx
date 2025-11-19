import EmblaCarousel from "./carousel/carousel";
import EmblaCarouselVideo from "./carousel-video/EmblaCarousel";
import MarqueeComponent from "./Marquee/Marquee";

function Section4() {
  const slides = [
    {
      left: (
        <>
          <h2>Digital Presence</h2>
          <ul>
            <li>Official .Vote Domain - Secure instant credibility with a trusted .vote domain that voters recognize and trust</li>
            <li>Professional Campaign Website - Launch a mobile-friendly, conversion-focused site that tells your story and driven actions.</li>
            <li>Official Campaign Email - Create a professional, branded email address that enhances your campaign's legitimacy</li>
          </ul>
        </>
      ),
      right: "/images/section4-1.png"
    },
    {
      left: (
        <>
          <h2>Lorem Ipsum</h2>
          <ul>
            <li>Secure Donation System</li>
            <li>Track Performance Easily</li>
            <li>Increase Conversion Rates</li>
          </ul>
        </>
      ),
      right: "/images/section4-1.png"
    },
     {
      left: (
        <>
          <h2>Lorem Ipsum</h2>
          <ul>
            <li>Secure Donation System</li>
            <li>Track Performance Easily</li>
            <li>Increase Conversion Rates</li>
          </ul>
        </>
      ),
      right: "/images/section4-1.png"
    },
     {
      left: (
        <>
          <h2>Lorem Ipsum</h2>
          <ul>
            <li>Secure Donation System</li>
            <li>Track Performance Easily</li>
            <li>Increase Conversion Rates</li>
          </ul>
        </>
      ),
      right: "/images/section4-1.png"
    }
  ];

  return (
    <div style={{ marginTop: "60px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>
        Trusted By Winning Candidates
      </h1>

      <div
        style={{
          background: "linear-gradient(to bottom, #fff 0%, #fff 50%, #001F3F 50%, #001F3F 100%)",
        }}
      >
        <EmblaCarouselVideo
          slides={[
            "https://www.youtube.com/embed/F_7ZoAQ3aJM",
            "https://www.youtube.com/embed/1n2Z2YeKj7M",
            "https://www.youtube.com/embed/RK1RRVR9A2g",
          ]}
          options={{ loop: true }}
        />
        <div style={{ padding: "50px" }}> </div>
        <MarqueeComponent />
        <div style={{ paddingBottom: "100px" }}> </div>
      </div>

      <EmblaCarousel slides={slides} options={{ loop: true }} />
      <div style={{ paddingBottom: "100px" }}> </div>
    </div>
  );
}

export default Section4;
