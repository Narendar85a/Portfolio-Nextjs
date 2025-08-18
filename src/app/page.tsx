import Contact from "@/components/layout/Contact";
import Hero from "@/components/layout/Hero";
import Hobbies from "@/components/layout/Hobbies";
import Projects from "@/components/layout/Projects";
import Resume from "@/components/layout/Resume";
import Skills from "@/components/layout/Skills";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <div>
        <Hero/>
      </div>

      <section id="projects">
        <Projects />
      </section>
      <section id="skills">
        <Skills />
      </section>
      <section id="resume">
        <Resume />
      </section>
      <section id="contact">
        <Contact 
          email={process.env.NEXT_PUBLIC_CONTACT_EMAIL} 
          phone={process.env.NEXT_PUBLIC_CONTACT_PHONE}
        />
      </section>
      <div>
        <Hobbies/>
      </div>
    </main>
  );
}

