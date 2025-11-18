function Section2() {
  return (
    <div className="container">
      <img
        className="col-6"
        src="/images/section2-1.png"
        alt="Section 2 Image"
      />
      <div className="col-6">
        <h1> The Campaign Challenge</h1>
        <p>
          From digital presence to boots on the ground, we deliver the tools,
          technology, and expertise that modern campaigns need to connect with
          voters and secure victory.
        </p>
      </div>
      
      <div className="col-6">
        <h1> The Campaign Butler Solution</h1>
        <p>
          {" "}
          We've created the first truly integrated campaign platform that
          handles everything from your domain name to your door-knocking
          strategy. Our unified approach eliminates communication gaps, reduces
          costs, and dramatically increases your campaign's effectiveness.
        </p>
        <img
        className="col-6"
        src="/images/section2-2.png"
        alt="Section 2 Image"
      />
      </div>
    </div>
  );
}

export default Section2;
