import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import PortfolioSection from "@/components/PortfolioSection";
import Skills from "@/components/Skills";
import BlogList from "@/components/BlogList";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <Hero />
      <About />
      <PortfolioSection />
      <Skills />
      <BlogList />
      <ContactForm />
      <Footer />
    </div>
  );
}
