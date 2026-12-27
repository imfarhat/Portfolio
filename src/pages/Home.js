import Header from "../components/Header.js";
import Footer from "../components/Footer.js";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaAws, FaDocker, FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import {
  SiGithubactions,
  SiGrafana,
  SiJavascript,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { DiMsqlServer } from "react-icons/di";
import { TbLoader } from "react-icons/tb";
import pngIFarhat from "../assets/images/characters/IFarhat.png";
import svgWave from "../assets/images/backgrounds/wave.svg";

function Home() {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  sessionStorage.setItem("previousPage", window.location.pathname);

  return (
    <>
      <Header />
      <main
        className="pt-4 pb-8 md:pt-8 md:pb-16 ficjc flex-col gap-8 bg-[#16181d] bg-cover"
        style={{
          backgroundImage: `url(${svgWave})`,
        }}
      >
        <section className="max-w-7xl w-full h-full flex flex-col gap-8">
          <article className="flex flex-col-reverse md:flex-row items-center justify-between gap-4 rounded-md overflow-hidden">
            <aside className="flex flex-col items-start justify-center gap-2 w-full md:w-[50%] p-2 md:p-4 h-full text-[#f5f5f5]">
              <h1 className="text-3xl font-bold">
                Software Development Engineer | DevOps, AWS & Next.js
              </h1>
              <p className="text-[#f5f5f5]/75">
                I am Imran Farhat, a Software Development Engineer with two years
                of experience. I lead the DevOps and UI teams at Indiminds
                Technologies LLP and work hands-on in both. On the DevOps side I
                work with AWS, Docker, GitHub Actions, Nginx and Grafana. On the
                UI side I build web applications with React, Next.js, TypeScript
                and Tailwind.
              </p>
              <p className="text-[#f5f5f5]/75">
                I also built Attend QR, a QR code based attendance management
                system. You can find it on the{" "}
                <Link to="/projects" className="underline hover:text-[#f5f5f5]">
                  Projects page
                </Link>
                .
              </p>
            </aside>
            <aside className="w-full md:w-[50%] p-4 md:p-6 bg-gradient-to-b from-[#16181d] to-[#f5f5f5]/5 sm:from-[#16181d] sm:to-[#16181d] rounded-full animate-spin">
              <div className="group md:cursor-pointer bg-gradient-to-t from-[#f5f5f5]/5 to-[#f5f5f5]/10 aspect-square rounded-full p-4 md:p-6 animate-reverse-spin">
                <div className="bg-gradient-to-t from-[#f5f5f5]/10 to-[#f5f5f5]/5 aspect-square rounded-full p-4 md:p-6 animate-spin">
                  <div className="bg-gradient-to-t from-[#16181d] from-80% to-[#141e28] w-full h-full aspect-square rounded-full p-4 md:p-6 animate-reverse-spin ficjc transition-all ease-in md:duration-200 z-10 overflow-hidden relative flex items-center justify-center">
                    {!imageLoaded && (
                      <TbLoader className="text-7xl h-[50%] w-[50%] text-[#f5f5f5]/25 animate-[spin_3s_ease-in-out_infinite] transition md:duration-200 ease-in" />
                    )}
                    <img
                      src={pngIFarhat}
                      alt="Imran Farhat"
                      loading="eager"
                      onLoad={handleImageLoad}
                      style={{ display: imageLoaded ? "flex" : "none" }}
                      className="group-hover:scale-105 transition md:duration-200 ease-in absolute bottom-0"
                    />
                  </div>
                </div>
              </div>
            </aside>
          </article>

          <article className="flex flex-col lg:flex-row-reverse overflow-x-auto items-center justify-center lg:justify-between gap-4 bg-gradient-to-r from-[#16181d] to-[#646674]/25 md:rounded-md overflow-hidden p-2 md:p-4">
            <h1 className="rotate-0 lg:rotate-90 text-[#f5f5f5] text-2xl md:text-3xl font-bold">
              Skills
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              <h3 className="programming-lang-card">
                <FaAws className="text-7xl md:text-9xl text-[#232f3e] bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square p-1" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  AWS
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <FaDocker className="text-7xl md:text-9xl text-[#2496ed] bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square p-1" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  Docker
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <SiGithubactions className="text-7xl md:text-9xl text-[#2088ff] bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square p-1" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  GitHub Actions
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <SiNginx className="text-7xl md:text-9xl text-[#009639] bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square p-1" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  Nginx
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <SiGrafana className="text-7xl md:text-9xl text-[#f46800] bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square p-1" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  Grafana
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <FaReact className="text-7xl md:text-9xl text-sky-400 bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square p-1" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  React
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <SiNextdotjs className="text-7xl md:text-9xl text-black bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square p-1" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  Next.js
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <SiTypescript className="text-7xl md:text-9xl text-[#3178c6] bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  TypeScript
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <SiJavascript className="text-7xl md:text-9xl text-[#f0db4f] rounded-[0.175rem] md:rounded-md aspect-square" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  JavaScript
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <SiTailwindcss className="text-7xl md:text-9xl text-sky-500 bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square p-1" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  Tailwind
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <FaNodeJs className="text-7xl md:text-9xl text-[#339933] bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square p-1" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  Node.js
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <SiNestjs className="text-7xl md:text-9xl text-[#e0234e] bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square p-1" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  NestJS
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <FaPython className="text-7xl md:text-9xl text-[#3776ab] bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square p-1" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  Python
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <DiMsqlServer className="text-7xl md:text-9xl text-[#cc2927] bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square p-1" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  MS SQL
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <SiMongodb className="text-7xl md:text-9xl text-[#47a248] bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square p-1" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  MongoDB
                </span>
              </h3>
              <h3 className="programming-lang-card">
                <SiRedis className="text-7xl md:text-9xl text-[#dc382d] bg-[#f5f5f5] rounded-[0.175rem] md:rounded-md aspect-square p-1" />
                <span className="text-xs md:font-semibold md:text-base pt-0.5">
                  Redis
                </span>
              </h3>
            </div>
          </article>

          <article className="w-full items-center justify-center grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 p-2 md:p-4">
            <div className="about-details-card">
              <h3>Cloud (AWS)</h3>
              <ul>
                <li>ECS, EC2, ECR, Lambda</li>
                <li>S3, CloudFront, VPC</li>
                <li>SQS, SNS, SES, SSM</li>
              </ul>
            </div>

            <div className="about-details-card">
              <h3>DevOps</h3>
              <ul>
                <li>CI/CD (GitHub Actions)</li>
                <li>Docker, Nginx</li>
                <li>Grafana, PowerShell</li>
              </ul>
            </div>

            <div className="about-details-card">
              <h3>Frontend</h3>
              <ul>
                <li>React, Next.js</li>
                <li>TypeScript, JavaScript</li>
                <li>Tailwind</li>
              </ul>
            </div>

            <div className="about-details-card">
              <h3>Backend</h3>
              <ul>
                <li>Node.js</li>
                <li>NestJS</li>
                <li>Python</li>
              </ul>
            </div>

            <div className="about-details-card">
              <h3>Databases</h3>
              <ul>
                <li>MS SQL</li>
                <li>MongoDB, DynamoDB</li>
                <li>Redis</li>
              </ul>
            </div>

            <div className="about-details-card">
              <h3>Currently Learning</h3>
              <ul>
                <li>Kubernetes</li>
                <li>Terraform</li>
                <li>AWS Solutions Architect (SAA-C03)</li>
              </ul>
            </div>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
export default Home;
