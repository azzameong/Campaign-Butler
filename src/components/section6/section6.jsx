import style from "./section6.module.scss";

function Section6() {
  return (
    <div className={style.section6}>
      <div className={style.heroContainer}>
        <div className="container">
          <div className="col-8">
            <h1>
              {" "}
              <span style={{ color: "#D42E4A" }}>30+ </span>Years of Campaign
              Victory Experience
            </h1>
            <p>
              <span style={{ color: "#D42E4A" }}>Campaign Butler </span>{" "}
              combines decades of political expertise with cutting-edge
              marketing technology. We've helped candidates at every level—from
              school board to statewide office—connect with voters and win
              elections. Our team understands that exposure wins elections, but
              only when it's strategic, consistent, and targeted. That's why
              we've built the only truly integrated campaign marketing platform
              that unites traditional outreach with digital essentials.
            </p>
          </div>
          <img
            className="col-4"
            src="/images/section6-1.png"
            alt="Section 6 Image"
            style={{ width: "60%" }}
          />
        </div>
      </div>
      <div className={`${style.heroContainer2} ${style.heroContainer2BlackText}`}>
        <div className="container">
          <h1 className="col-12" style={{ textAlign: "center" }}>Serving Campaigns Nationwide</h1>
          <div className="col-3">
            <img
              src="/images/section6-2.png"
              alt="Section 6 Image"
              style={{ width: "90px" }}
            />
            <h2>All 50 States</h2>
            <p> Compliant solutions for campaigns anywhere in America</p>
          </div>
          <div className="col-3">
            <img
              src="/images/section6-3.png"
              alt="Section 6 Image"
              style={{ width: "90px" }}
            />
            <h2>Every Race Level</h2>
            <p> From city council to congressional campaigns</p>
          </div>
          <div className="col-3">
            <img
              src="/images/section6-4.png"
              alt="Section 6 Image"
              style={{ width: "90px" }}
            />
            <h2> Specialized Knowledge</h2>
            <p>
              Expertise in school board, judicial, and other specialized races
            </p>
          </div>
          <div className="col-3">
            <img
              src="/images/section6-5.png"
              alt="Section 6 Image"
              style={{ width: "90px" }}
            />
            <h2>Partisan & Non-Pasrtisan</h2>
            <p>Solution of every campaign.</p>
          </div>
        </div>
      </div>

      <div className={style.heroContainer3}>
        <div className="container">
          <h1 className="col-12">Campaign Solutions for Every Budget</h1>
          <div className={`col-4 ${style.card} ${style.cardBlue}`}>
            <div className={style.cardImg}>
              <img
                src="/images/section6-6.png"
                alt="Section 6 Image"
                style={{ width: "90px" }}
              />
            </div>
            <div className={style.cardContent}>
              <h2> À La Carte Services</h2>
              <p> Build your custom campaign toolkit Starting at $99/month</p>
              <button className="button-outline-black"> See Option</button>
            </div>
          </div>
          <div className={`col-4 ${style.card} ${style.cardBlack}`}>
            <div className={style.cardImg}>
              <img
                src="/images/section6-7.png"
                alt="Section 6 Image"
                style={{ width: "90px" }}
              />
            </div>
            <div className={style.cardContent}>
              <h2> Full Suite Package</h2>
              <p>
                Everything you need to launch and run a professional campaign
                $500/month
              </p>
              <button className="button-primary">Get Started</button>
            </div>
          </div>
          <div className={`col-4 ${style.card} ${style.cardBlue}`}>
            <div className={style.cardImg}>
              <img
                src="/images/section6-8.png"
                alt="Section 6 Image"
                style={{ width: "100px" }}
              />
            </div>
            <div className={style.cardContent}>
              <h2>Custom Solutions</h2>
              <p>For larger campaigns with specialized needs</p>
              <button className="button-outline-black">Request Quote</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Section6;
