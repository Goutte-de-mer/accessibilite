import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Carousel from "@/components/landing/Carousel";
import Footer from "@/components/landing/Footer";
import ContactForm from "@/components/landing/ContactForm";

export default function Home() {
  return (
    <>
      <Header />

      <Hero />

      <section className="py-16 px-12 bg-white">
        <h2 className="text-center mb-12 text-slate-800">
          Nos fonctionnalités
        </h2>

        <Carousel />
      </section>

      <section className="py-16 px-12 bg-linear-to-br from-slate-50 to-slate-100">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-center mb-10 text-slate-800">Contactez-nous</h2>

          <ContactForm />
        </div>
      </section>

      <Footer />
    </>
  );
}
