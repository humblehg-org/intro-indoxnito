import { Districts } from "@/components/Districts";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Quiz } from "@/components/Quiz";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { WhatIs } from "@/components/WhatIs";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <section id="quiz" className="poster-rule">
          <div className="wrap">
            <div className="kick rv">Help shape Indoxnito</div>
            <h2 className="sec rv">Tell us about your feed</h2>
            <p className="sec-lead rv">
              We are building the social platform we actually want to use. Five quick questions, no
              sign-up. Your answers shape what we build.
            </p>
            <Quiz />
          </div>
        </section>
        <WhatIs />
        <Districts />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  );
}
