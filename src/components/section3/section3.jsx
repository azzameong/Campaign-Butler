import AccordionDemo from "./accordion/accordion.jsx";

function Section3() {
  return (
    <div
      style={{
        minHeight: "100vh",
        paddingTop: "100px",
        background: "#020202",
        color: "#fff",
        borderTopLeftRadius: "120px", // tambahkan lengkungan di kanan atas
        overflow: "hidden", // agar lengkungan rapi
      }}
    >
      <div className="container">
        <h1 className="col-12" style={{ textAlign: "center" }}>
          Why Winning Campaigns Choose Campaign Butler
        </h1>
        <img
          className="col-6"
          src="/images/section3.png"
          alt="Section 3 Image"
          style={{ width: "100%" }}
        />
        <div className="col-6">
          <AccordionDemo />
        </div>
      </div>
    </div>
  );
}

export default Section3;
