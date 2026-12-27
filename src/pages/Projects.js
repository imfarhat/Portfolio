import Header from "../components/Header.js";
import Footer from "../components/Footer.js";
import { IoGlobeOutline } from "react-icons/io5";
import { MdInstallDesktop } from "react-icons/md";
import { BsGithub } from "react-icons/bs";
import { Link } from "react-router-dom";
import pngTISLogo from "../assets/images/icons/TIS.png";
import pngSkipPiLogo from "../assets/images/icons/SkipPi.png";
import pngFeSALogo from "../assets/images/icons/FeSA.png";
import pngAttendQRLogo from "../assets/images/icons/AttendQR.png";
import pngSyncShoreLogo from "../assets/images/icons/SyncShore.png";
import svgWave from "../assets/images/backgrounds/wave.svg";

function Projects() {
  sessionStorage.setItem("previousPage", window.location.pathname);

  return (
    <>
      <Header />
      <main
        className="py-4 md:pt-8 ficjc flex-col bg-[#16181d] bg-cover"
        style={{
          backgroundImage: `url(${svgWave})`,
        }}
      >
        <section className="w-full flex flex-col ficjc gap-8">
          <article className="max-w-7xl flex flex-col items-center justify-center gap-4 text-[#f5f5f5] md:rounded-md overflow-hidden p-2 md:p-4">
            <h1 className="font-semibold px-2 text-center text-3xl">
              Projects
            </h1>
            <p className="px-2 md:px-4 text-justify text-[#f5f5f5]/75 drop-shadow shadow-black flex flex-wrap gap-x-1">
              Products and websites I have built.
            </p>
          </article>
        </section>
        <section className="md:rounded-md overflow-hidden px-2 py-8 md:px-4 md:py-12 w-full ficjc">
          <article className="max-w-7xl w-full items-center justify-center ffwicjc gap-4 md:gap-6">
            <div className="projects-card">
              <figure onClick={() => window.open("https://www.attendqr.in")}>
                <img
                  src={pngAttendQRLogo}
                  alt="Attend QR Logo"
                  loading="lazy"
                />
              </figure>

              <h3>
                Attend QR
                <span>
                  <Link
                    to="https://www.attendqr.in"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IoGlobeOutline />
                  </Link>
                </span>
              </h3>
              <p>
                <em>
                  QR Attendance System <code>Mar'24</code>
                </em>
                <span>
                  <strong>Next.js</strong>
                  <strong>NestJS</strong>
                  <strong>AWS</strong>
                </span>
              </p>
            </div>

            <div className="projects-card">
              <figure onClick={() => window.open("https://syncshore.in")}>
                <img
                  src={pngSyncShoreLogo}
                  alt="Sync Shore Logo"
                  loading="lazy"
                />
              </figure>

              <h3>
                Sync Shore
                <span>
                  <Link
                    to="https://syncshore.in"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IoGlobeOutline />
                  </Link>
                </span>
              </h3>
              <p>
                <em>
                  Bulk Email Platform <code>Jun'24</code>
                </em>
                <span>
                  <strong>Next.js</strong>
                  <strong>Tailwind CSS</strong>
                </span>
              </p>
            </div>

            <div className="projects-card">
              <figure
                onClick={() =>
                  window.open("https://github.com/imfarhat/SkipPi")
                }
              >
                <img src={pngSkipPiLogo} alt="SkipPi Logo" loading="lazy" />
              </figure>
              <h3>
                SkipPi
                <span>
                  <Link
                    to="https://github.com/imfarhat/SkipPi?tab=readme-ov-file#installation"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MdInstallDesktop />
                  </Link>
                  <Link
                    to="https://github.com/imfarhat/SkipPi"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BsGithub />
                  </Link>
                </span>
              </h3>
              <p>
                <em>
                  YouTube Ad Skipper <code>Feb'24</code>
                </em>
                <span>
                  <strong>JavaScript</strong>
                  <strong>Tailwind CSS</strong>
                </span>
              </p>
            </div>

            <div className="projects-card">
              <figure onClick={() => window.open("https://tis.pages.dev")}>
                <img src={pngTISLogo} alt="TIS Logo" loading="lazy" />
              </figure>

              <h3>
                T.I.S.
                <span>
                  <Link
                    to="https://tis.pages.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IoGlobeOutline />
                  </Link>
                  <Link
                    to="https://github.com/imfarhat/The-International-School"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BsGithub />
                  </Link>
                </span>
              </h3>
              <p>
                <em>
                  School Website <code>Nov'23</code>
                </em>
                <span>
                  <strong>JavaScript</strong>
                  <strong>Tailwind CSS</strong>
                </span>
              </p>
            </div>

            <div className="projects-card">
              <figure
                onClick={() => window.open("https://farhateservices.pages.dev")}
              >
                <img src={pngFeSALogo} alt="FeSA Logo" loading="lazy" />
              </figure>
              <h3>
                FeSA
                <span>
                  <Link
                    to="https://farhateservices.pages.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IoGlobeOutline />
                  </Link>
                  <Link
                    to="https://github.com/farhateservices/fesa/tree/main/eCommerce"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BsGithub />
                  </Link>
                </span>
              </h3>
              <p>
                <em>
                  Business Website <code>Aug'23</code>
                </em>
                <span>
                  <strong>JavaScript</strong>
                  <strong>CSS</strong>
                </span>
              </p>
            </div>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
export default Projects;
