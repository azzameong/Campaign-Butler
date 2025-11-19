import { useState } from "react";
import Header from "./components/header/header";
import Section1 from "./components/section1/section1";
import Section2 from "./components/section2/section2";
import Section3 from "./components/section3/section3";
import Section4 from "./components/section4/section4";
import Section6 from "./components/section6/section6";
import Footer from "./components/footer/footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
        <Section6 />
      </main>
      <Footer />
    </>
  );
}

export default App;
