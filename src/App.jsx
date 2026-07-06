import { useEffect, useState } from "react";
import gkImage from "./assets/gk-photo.jpg";
import webDesign from "./assets/web-tasarim.jpg";
import webDevelopment from "./assets/web-yazilim.jpg";
import cms from "./assets/icerik-yonetim-sistemi-cms.jpg";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 px-2">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between h-16">
            <div className="shrink-0">
              <a href="">
                <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-500 tracking-tight">
                  Developer
                </span>
              </a>
            </div>
            {/* desktop menu */}
            <div className="hidden md:block">
              <div className="flex items-baseline space-x-4">
                <a
                  href="#home"
                  className="px-3 py-2 rounded-md text-sm font-medium transition text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                >
                  Anasayfa
                </a>

                <a
                  href="#about"
                  className="px-3 py-2 rounded-md text-sm font-medium transition text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                >
                  Hakkımda
                </a>

                <a
                  href="#projects"
                  className="px-3 py-2 rounded-md text-sm font-medium transition text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                >
                  Projeler
                </a>

                <a
                  href="#contact"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-md text-sm font-medium transition"
                >
                  İletişim
                </a>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition  cursor-pointer"
                  type="button"
                >
                  {darkMode ? "☀️" : "🌙"}
                </button>
              </div>
            </div>

            {/* Mobile Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 "
                type="button"
              >
                {darkMode ? "☀️" : "🌙"}
              </button>

              <button
                type="button"
                data-collapse-toggle="mobile-menu"
                className="bg-slate-800 p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-700"
              >
                <svg
                  viewBox="0 0 100 80"
                  width="40"
                  height="40"
                  className="block size-6 text-slate-400"
                >
                  <rect width="100" height="20" fill="currentColor"></rect>
                  <rect
                    y="30"
                    width="100"
                    height="20"
                    fill="currentColor"
                  ></rect>
                  <rect
                    y="60"
                    width="100"
                    height="20"
                    fill="currentColor"
                  ></rect>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* mobile menu */}

        <div className="hidden md:hidden" id="mobile-menu">
          <div>
            <a
              href="#home"
              className="px-3 py-2 rounded-md text-sm font-medium transition text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 block"
            >
              Anasayfa
            </a>

            <a
              href="#about"
              className="px-3 py-2 rounded-md text-sm font-medium transition text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 block"
            >
              Hakkımda
            </a>

            <a
              href="#projects"
              className="px-3 py-2 rounded-md text-sm font-medium transition text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 block"
            >
              Projeler
            </a>

            <a
              href="#contact"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-md text-sm font-medium transition block"
            >
              İletişim
            </a>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section
        id="header"
        className="pt-32 pb-20 px-4 border-b border-slate-200 dark:border-slate-800"
      >
        <div className="max-w-6xl mx-auto flex items-center flex-col-reverse md:flex-row">
          <div className="md:w-1/2 text-center md:text-left mt-10 md:mt-0">
            <h2 className="text-indigo-600 dark:text-indigo-400 font-semibold tracking-wide uppercase text-sm">
              Merhaba, Ben Gökhan
            </h2>
            <h1 className="mt-4 text-4xl md:text-6xl font-bold text-slate-800 dark:text-white leading-tight">
              Fikirleri
              <span className="ms-2 text-transparent bg-clip-text bg-linear-to-r from-indigo-600 to-cyan-600 dark:from-indigo-400 dark:to-cyan-400">
                Koda
              </span>
              <br />
              Dönüştürüyorum.
            </h1>

            <p className="mt-4 text-slate-500 dark:text-slate-400 text-lg max-w-lg mx-auto md:mx-0">
              Modern web teknolojileri ile kullanıcı dostu, hızlı ve estetik
              arayüzler tasarlayan bir Full-Stack Geliştiriciyim.
            </p>

            <div className="mt-8 flex justify-center md:justify-start gap-4">
              <a
                href="#projects"
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition shadow-lg shadow-indigo-500/30"
              >
                Projelerimi Gör
              </a>

              <a
                href="#contact"
                className="px-8 py-3 border border-slate-800 dark:border-slate-600  hover:border-indigo-600 dark:hover-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-500 text-slate-800  dark:text-white rounded-lg font-semibold transition"
              >
                Bana Ulaş
              </a>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img
              className="rounded-2xl shadow-2xl w-64 md:w-96 border-4 border-slate-200 dark:border-slate-800 rotate-3 hover:rotate-0 transition duration-500"
              src={gkImage}
              alt="Gökhan SAĞLI"
            />
          </div>
        </div>
      </section>

      {/* Yetkinlikler */}

      <section className="py-20 bg-slate-50 border-slate-200 dark:bg-slate-900 border-b dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white">
              Kullandığım Teknolojiler
            </h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Projelerimde aktif olarak kullandığım araçlar ve diller
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/50 transition duration-300 flex flex-col items-center justify-center gap-4 group">
              <span>
                <svg
                  className="size-12 text-slate-600 group-hover:text-orange-500 transition duration-300"
                  fill="currentColor"
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" />
                </svg>
              </span>
              <span className="font-semibold text-slate-600 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-white">
                HTML5
              </span>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/50 transition duration-300 flex flex-col items-center justify-center gap-4 group">
              <span>
                <svg
                  className="size-12 text-slate-600 group-hover:text-blue-500 transition duration-300"
                  fill="currentColor"
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63" />
                </svg>
              </span>
              <span className="font-semibold text-slate-600 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-white">
                CSS3
              </span>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-500/50 transition duration-300 flex flex-col items-center justify-center gap-4 group">
              <span>
                <svg
                  className="size-12 text-slate-600 group-hover:text-yellow-500 transition duration-300"
                  fill="currentColor"
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" />
                </svg>
              </span>
              <span className="font-semibold text-slate-600 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-white">
                Javascript
              </span>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/50 transition duration-300 flex flex-col items-center justify-center gap-4 group">
              <span>
                <svg
                  className="size-12 text-slate-600 group-hover:text-cyan-500 transition duration-300"
                  fill="currentColor"
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <title>Tailwind CSS</title>
                  <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
                </svg>
              </span>
              <span className="font-semibold text-slate-600 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-white">
                Tailwind CSS
              </span>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/50 transition duration-300 flex flex-col items-center justify-center gap-4 group">
              <span>
                <svg
                  className="size-12 text-slate-600 group-hover:text-sky-500 transition duration-300"
                  fill="currentColor"
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <title>React</title>
                  <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" />
                </svg>
              </span>
              <span className="font-semibold text-slate-600 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-white">
                React
              </span>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-orange-700/50 hover:shadow-lg hover:shadow-orange-700/50 transition duration-300 flex flex-col items-center justify-center gap-4 group">
              <span>
                <svg
                  className="size-12 text-slate-600 group-hover:text-orange-700 transition duration-300"
                  fill="currentColor"
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <title>Git</title>
                  <path d="M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z" />
                </svg>
              </span>
              <span className="font-semibold text-slate-600 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-white">
                Git & Github
              </span>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-green-400/50 hover:shadow-lg hover:shadow-green-400/50 transition duration-300 flex flex-col items-center justify-center gap-4 group">
              <span>
                <svg
                  className="size-12 text-slate-600 group-hover:text-green-400 transition duration-300"
                  fill="currentColor"
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <title>Node.js</title>
                  <path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z" />
                </svg>
              </span>
              <span className="font-semibold text-slate-600 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-white">
                Node JS
              </span>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/50 transition duration-300 flex flex-col items-center justify-center gap-4 group">
              <span>
                <svg
                  className="size-12 text-slate-600 group-hover:text-purple-500 transition duration-300"
                  fill="currentColor"
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <title>Bootstrap</title>
                  <path d="M11.77 11.24H9.956V8.202h2.152c1.17 0 1.834.522 1.834 1.466 0 1.008-.773 1.572-2.174 1.572zm.324 1.206H9.957v3.348h2.231c1.459 0 2.232-.585 2.232-1.685s-.795-1.663-2.326-1.663zM24 11.39v1.218c-1.128.108-1.817.944-2.226 2.268-.407 1.319-.463 2.937-.42 4.186.045 1.3-.968 2.5-2.337 2.5H4.985c-1.37 0-2.383-1.2-2.337-2.5.043-1.249-.013-2.867-.42-4.186-.41-1.324-1.1-2.16-2.228-2.268V11.39c1.128-.108 1.819-.944 2.227-2.268.408-1.319.464-2.937.42-4.186-.045-1.3.968-2.5 2.338-2.5h14.032c1.37 0 2.382 1.2 2.337 2.5-.043 1.249.013 2.867.42 4.186.409 1.324 1.098 2.16 2.226 2.268zm-7.927 2.817c0-1.354-.953-2.333-2.368-2.488v-.057c1.04-.169 1.856-1.135 1.856-2.213 0-1.537-1.213-2.538-3.062-2.538h-4.16v10.172h4.181c2.218 0 3.553-1.086 3.553-2.876z" />
                </svg>
              </span>
              <span className="font-semibold text-slate-600 dark:text-slate-300 group-hover:text-slate-800 dark:group-hover:text-white">
                Bootstrap
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Projeler */}

      <section
        id="projects"
        className="py-20 px-20 border-b border-slate-200 dark:border-slate-800"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white">
              Seçilmiş Projeler
            </h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Son zamanlarda üzerinde çalıştığım bazı işler.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl hover:-translate-y-2 transition duration-300 shadow-xl group">
              <div className="relative overflow-hidden">
                <img
                  src={webDesign}
                  alt="Web Tasarım"
                  className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition  flex items-center justify-center">
                  <span className="text-white font-semibold border border-white px-4 py-2 rounded cursor-pointer">
                    İncele
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-600 dark:text-white mb-2">
                  E-Ticaret Dashboard
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
                  React ve Tailwind kullanılarak hazırlanmış, detaylı veri
                  analizi sunan bir yönetim paneli.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-slate-500 dark:bg-slate-700 text-sm rounded-full text-indigo-100 dark:text-indigo-300">
                    React
                  </span>
                  <span className="px-3 py-1 bg-slate-500 dark:bg-slate-700 text-sm rounded-full text-indigo-100 dark:text-indigo-300">
                    Tailwind
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl hover:-translate-y-2 transition duration-300 shadow-xl group">
              <div className="relative overflow-hidden">
                <img
                  src={webDevelopment}
                  alt="Web Tasarım"
                  className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition  flex items-center justify-center">
                  <span className="text-white font-semibold border border-white px-4 py-2 rounded cursor-pointer">
                    İncele
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-600 dark:text-white mb-2">
                  E-Ticaret Dashboard
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
                  React ve Tailwind kullanılarak hazırlanmış, detaylı veri
                  analizi sunan bir yönetim paneli.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-slate-500 dark:bg-slate-700 text-sm rounded-full text-indigo-100 dark:text-indigo-300">
                    React
                  </span>
                  <span className="px-3 py-1 bg-slate-500 dark:bg-slate-700 text-sm rounded-full text-indigo-100 dark:text-indigo-300">
                    Tailwind
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl hover:-translate-y-2 transition duration-300 shadow-xl group">
              <div className="relative overflow-hidden">
                <img
                  src={cms}
                  alt="Web Tasarım"
                  className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition  flex items-center justify-center">
                  <span className="text-white font-semibold border border-white px-4 py-2 rounded cursor-pointer">
                    İncele
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-600 dark:text-white mb-2">
                  E-Ticaret Dashboard
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
                  React ve Tailwind kullanılarak hazırlanmış, detaylı veri
                  analizi sunan bir yönetim paneli.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-slate-500 dark:bg-slate-700 text-sm rounded-full text-indigo-100 dark:text-indigo-300">
                    React
                  </span>
                  <span className="px-3 py-1 bg-slate-500 dark:bg-slate-700 text-sm rounded-full text-indigo-100 dark:text-indigo-300">
                    Tailwind
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* İletişim */}
      <section
        id="contact"
        className="py-20 bg-slate-50 dark:bg-slate-900 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-6xl mx-auto z-10 relative px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-600 dark:text-white pb-6">
                Bir sonraki projenizi <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-600 dark:from-indigo-400 to-cyan-600 dark:to-cyan-400 ">
                  Birlikte hayata geçirelim.
                </span>
              </h2>
              <p className=" text-slate-500 dark:text-slate-400 text-lg mb-8 leading-relaxed">
                İster yeni bir fikir, ister mevcut bir projenin iyileştirilmesi
                olsun; teknik deneyimim ile size yardımcı olmaya hazırım.
                Aşağıdaki formdan veya sosyal medyadan bana ulaşabilirsiniz.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-4 text-slate-500 dark:text-slate-300">
                  <div className="w-10 h-10 bg-slate-600 dark:bg-slate-800 rounded-full flex items-center justify-center text-indigo-100 dark:text-indigo-400">
                    <svg
                      className="w-5 h-5 "
                      fill="none"
                      stroke="currentColor"
                      role="img"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <title>Email</title>
                      <path d="M15.61 12c0 1.99-1.62 3.61-3.61 3.61-1.99 0-3.61-1.62-3.61-3.61 0-1.99 1.62-3.61 3.61-3.61 1.99 0 3.61 1.62 3.61 3.61M12 0C5.383 0 0 5.383 0 12s5.383 12 12 12c2.424 0 4.761-.722 6.76-2.087l.034-.024-1.617-1.879-.027.017A9.494 9.494 0 0 1 12 21.54c-5.26 0-9.54-4.28-9.54-9.54 0-5.26 4.28-9.54 9.54-9.54 5.26 0 9.54 4.28 9.54 9.54a9.63 9.63 0 0 1-.225 2.05c-.301 1.239-1.169 1.618-1.82 1.568-.654-.053-1.42-.52-1.426-1.661V12A6.076 6.076 0 0 0 12 5.93 6.076 6.076 0 0 0 5.93 12 6.076 6.076 0 0 0 12 18.07a6.02 6.02 0 0 0 4.3-1.792 3.9 3.9 0 0 0 3.32 1.805c.874 0 1.74-.292 2.437-.821.719-.547 1.256-1.336 1.553-2.285.047-.154.135-.504.135-.507l.002-.013c.175-.76.253-1.52.253-2.457 0-6.617-5.383-12-12-12" />
                    </svg>
                  </div>
                  <span>info@gkcode.net</span>
                </div>
                <div className="flex items-center space-x-4 text-slate-500 dark:text-slate-300">
                  <div className="w-10 h-10 bg-slate-600 dark:bg-slate-800 rounded-full flex items-center justify-center text-indigo-100 dark:text-indigo-400">
                    <svg
                      className="w-5 h-5 "
                      fill="none"
                      stroke="currentColor"
                      role="img"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <title>Konum</title>
                      <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm0 3.19c2.937 0 5.371 2.265 5.371 5.035 0 4.111-4.364 7.635-5.035 8.138-.084 0-.084.084-.084.084-.084.084-.168.084-.168.084s-.168 0-.168-.084l-.084-.084c-.84-.503-5.203-3.943-5.203-8.138 0-2.77 2.434-5.036 5.371-5.036zm0 2.601c-1.427 0-2.602 1.173-2.602 2.684 0 1.51 1.175 2.685 2.602 2.685 1.427 0 2.602-1.175 2.602-2.685S13.427 5.79 12 5.79zM8.979 17.287h6.042a.66.66 0 0 1 .67.672v2.014a.66.66 0 0 1-.67.67H8.98a.66.66 0 0 1-.67-.67v-2.014a.66.66 0 0 1 .67-.672zm.755 1.258v.924h4.448v-.924H9.734z" />
                    </svg>
                  </div>
                  <span>Bursa, Türkiye</span>
                </div>
              </div>

              <div className="flex space-x-4 ">
                <a
                  href=""
                  className="w-12 h-12 bg-slate-600 dark:bg-slate-800 hover:bg-indigo-600 rounded-lg flex items-center justify-center text-slate-50 dark:text-slate-400 hover:text-white transition duration-300 group"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    role="img"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <title>Instagram</title>
                    <path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" />
                  </svg>
                </a>
                <a
                  href=""
                  className="w-12 h-12 bg-slate-600 dark:bg-slate-800 hover:bg-purple-600 rounded-lg flex items-center justify-center text-slate-50 dark:text-slate-400 hover:text-white transition duration-300 group"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    role="img"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <title>X</title>
                    <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z" />
                  </svg>
                </a>

                <a
                  href=""
                  className="w-12 h-12 bg-slate-600 dark:bg-slate-800 hover:bg-red-600 rounded-lg flex items-center justify-center text-slate-50 dark:text-slate-400 hover:text-white transition duration-300 group"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    role="img"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <title>YouTube</title>
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 shadow-2xl">
              <form action="" className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-500 dark:text-slate-300 mb-2"
                  >
                    Adınız Soyadınız
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-500 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                    placeholder="Örn. Gökhan SAĞLI"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-500 dark:text-slate-300 mb-2"
                  >
                    E-posta Adresiniz
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-500 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                    placeholder="Örn. info@gkcode.net"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-500 dark:text-slate-300 mb-2"
                  >
                    Mesajınız
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-500 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
                    placeholder="Örn. Projenizden kısaca bahsedin."
                    rows={4}
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-linear-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 to-cyan-700 text-white font-bold py-3 px-4 rounded-lg transition transform hover: -translate-y-1 shadow-lg shadow-indigo-500/25 cursor-pointer  tracking-wide"
                >
                  Mesajı Gönder
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <div className="mb-4 md:mb-0">
            <span>&copy; 2026</span>
            <span className="text-indigo-600 dark:text-indigo-500 font-semibold">
              {" "}
              Developer{" "}
            </span>
            Tüm hakları saklıdır.
          </div>
          <div className="flex space-x-6">
            <a
              href=""
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            >
              Gizlilik Sözleşmesi
            </a>
            <a
              href=""
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            >
              Kullanım Şartları
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
