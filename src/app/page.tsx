import Contact from "@/components/layout/Contact";
import { Header } from "@/components/layout/Header";
import Hero from "@/components/layout/Hero";
import Hobbies from "@/components/layout/Hobbies";
import Projects from "@/components/layout/Projects";
import Resume from "@/components/layout/Resume";
import Skills from "@/components/layout/Skills";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="flex flex-col w-full min-h-screen">
      {/* Header */}
      <header className="w-full">
        <Header />
      </header>

      {/* Hero */}
      <section className="w-full flex justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl w-full text-center">
          <Hero />
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="w-full flex justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl w-full text-center">
          <Projects />
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="w-full flex justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl w-full text-center">
          <Skills />
        </div>
      </section>

      {/* Resume */}
      <section id="resume" className="w-full flex justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl w-full text-center">
          <Resume />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="w-full flex justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl w-full text-center">
          <Contact 
            email={process.env.NEXT_PUBLIC_CONTACT_EMAIL} 
            phone={process.env.NEXT_PUBLIC_CONTACT_PHONE}
          />
        </div>
      </section>

      {/* Hobbies */}
      <section className="w-full flex justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl w-full text-center">
          <Hobbies />
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full">
        <Footer
          linkedin="https://www.linkedin.com/in/narendar-banothu-897992260/"
          github="https://github.com/Narendar85a"
          instagram="https://www.instagram.com/narendar__banothu_/"
          naukari="https://www.naukri.com/mnjuser/profile"
        />
      </footer>
    </main>
  );
}
