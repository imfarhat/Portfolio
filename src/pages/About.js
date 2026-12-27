import Header from "../components/Header.js";
import Footer from "../components/Footer.js";
import svgWave from "../assets/images/backgrounds/wave.svg";

function About() {
  sessionStorage.setItem("previousPage", window.location.pathname);

  return (
    <>
      <Header />
      <main
        className="py-4 md:pt-8 pb-16 ficjc flex-col gap-8 bg-[#16181d] bg-cover"
        style={{
          backgroundImage: `url(${svgWave})`,
        }}
      >
        <section className="w-full flex flex-col ficjc gap-8">
          <article className="max-w-7xl flex flex-col items-center justify-center gap-4 text-[#f5f5f5] md:rounded-md overflow-hidden p-2 md:p-4">
            <h1 className="font-semibold px-2 text-center text-3xl">
              About Me
            </h1>
            <p className="px-2 md:px-4 text-justify text-[#f5f5f5]/75 drop-shadow shadow-black flex flex-wrap gap-x-1">
              I am Imran Farhat, a Software Development Engineer at Indiminds
              Technologies LLP in Kolkata, with two years of experience. I lead
              the DevOps team, which covers cloud, CI/CD and monitoring, and the
              UI team, and I work hands-on in both.
              I also build my own products. I built Attend QR, a QR code based
              attendance management system, and designed the IoT device that
              works with it.
            </p>
          </article>
        </section>
        <section className="md:rounded-md overflow-hidden p-2 md:p-4 w-full ficjc">
          <article className="max-w-7xl w-full items-center justify-center grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="about-details-card">
              <h3>Experience</h3>
              <ul>
                <li className="whitespace-normal text-start">
                  Software Development Engineer, Indiminds Technologies LLP,
                  Kolkata (Apr 2026 - Present)
                </li>
                <li className="whitespace-normal text-start">
                  Assistant Junior Developer, Indiminds Technologies LLP, Kolkata
                  (Dec 2024 - Apr 2026)
                </li>
                <li className="whitespace-normal text-start">
                  Programmer Analyst Intern, BK Enterprises (Aug 2024 - Oct 2024)
                </li>
              </ul>
            </div>

            <div className="about-details-card">
              <h3>Education</h3>
              <ul>
                <li className="whitespace-normal text-start">
                  MCA, BP Poddar Institute of Management & Technology (MAKAUT)
                  (Oct 2026 - Present)
                </li>
                <li className="whitespace-normal text-start">
                  BCA, The Calcutta Anglo Gujarati College (MAKAUT), CGPA 8.55
                  (2023 - 2026)
                </li>
                <li className="whitespace-normal text-start">
                  Class XII, Shree Jain Vidyalaya (2022 - 2023)
                </li>
              </ul>
            </div>

            <div className="about-details-card">
              <h3>What I Work On</h3>
              <ul>
                <li className="whitespace-normal text-start">
                  AWS cloud infrastructure
                </li>
                <li className="whitespace-normal text-start">
                  CI/CD pipelines and monitoring
                </li>
                <li className="whitespace-normal text-start">
                  Frontend development with React and Next.js
                </li>
                <li className="whitespace-normal text-start">
                  Currently learning Kubernetes and Terraform
                </li>
              </ul>
            </div>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
export default About;
