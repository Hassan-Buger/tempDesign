import { useEffect } from "react";
import { useAddress } from "./hooks/useAddress.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Steps from "./components/Steps.jsx";
import Ledger from "./components/Ledger.jsx";
import UseCases from "./components/UseCases.jsx";
import Privacy from "./components/Privacy.jsx";
import Faq from "./components/Faq.jsx";
import FinalCta from "./components/FinalCta.jsx";
import Footer from "./components/Footer.jsx";
import MessageSheet from "./components/MessageSheet.jsx";

export default function App() {
  const address = useAddress();
  const onNew = () => address.create.mutate();
  const busy = address.create.isPending;

  // Give a first-time visitor an address straight away
  useEffect(() => {
    if (!address.current) onNew();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen">
      <Header onNew={onNew} busy={busy} />
      <main>
        <Hero address={address} onNew={onNew} />
        <Steps />
        <Ledger />
        <UseCases />
        <Privacy />
        <Faq />
        <FinalCta onNew={onNew} busy={busy} />
      </main>
      <Footer />
      <MessageSheet
        openId={address.openId}
        message={address.message}
        onClose={() => address.setOpenId(null)}
      />
    </div>
  );
}
