import Hero from "../components/hero/Hero";
import Companies from "../components/companies/Companies";
import Business from "../components/business/Business.jsx";
import Api from "../components/api/api.jsx";
import WhyUzofin from "../components/whyuzofin/whyUzofin.jsx";
import Support from "../components/support/support.jsx";
import Future from "../components/future/future.jsx";

import { useGlobalFadeText } from "../hooks/useGlobalFadeText.js";

function Home() {
  useGlobalFadeText();
  return (
    <>
      <Hero />
      <Companies />
      <Business/>
      <Api/>
      <WhyUzofin/>
      <Support/>
      <Future/>
    </>
  );
}

export default Home;