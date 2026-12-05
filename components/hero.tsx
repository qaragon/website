import Image from 'next/image'
import Particles from './particles'
import WordRotator from './word-rotator'
import Illustration from '@/public/images/glow-bottom.svg'
import FansContestLogo from '@/public/images/logo.png'

export default function Hero() {
  return (
    <section>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">

        {/* Particles animation */}
        <Particles className="absolute inset-0 -z-10" />

        {/* Illustration */}
        <div className="absolute inset-0 -z-10 -mx-28 rounded-b-[3rem] pointer-events-none overflow-hidden opacity-50" aria-hidden="true">
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 -z-10">
            <Image src={Illustration} className="max-w-none" width={2146} priority alt="Hero Illustration" />
          </div>
        </div>

        <div className="pt-[129px] pb-[62px] md:pt-[145px] md:pb-[94px]">

          {/* Hero content */}
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-10" data-aos="fade-down">
              <div className="inline-flex relative before:absolute before:inset-0 before:bg-purple-500 before:blur-2xl before:opacity-40 before:rounded-full">
                <a className="relative inline-flex items-center gap-3 pl-4 pr-6 py-2.5 rounded-full text-base font-medium text-slate-100 hover:text-white transition duration-150 ease-in-out group border border-transparent shadow-xl shadow-purple-500/30 [background:linear-gradient(var(--color-slate-900),var(--color-slate-900))_padding-box,linear-gradient(var(--color-purple-400),var(--color-purple-300)_50%,var(--color-purple-500)_100%)_border-box]" href="https://fanscontest.com" target="_blank" rel="noopener noreferrer">
                  <Image src={FansContestLogo} width={32} height={32} alt="" className="rounded-lg" />
                  <span>Now powering Fans Contest</span>
                  <span aria-hidden="true" className="tracking-normal text-purple-300 group-hover:translate-x-1 transition-transform duration-150 ease-in-out">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
            <h1 className="h1 pb-8" data-aos="fade-down">
              <span className="block text-balance leading-[1.16] text-slate-200">Social contests and live game shows</span>
              <span className="block text-[clamp(1.75rem,8vw,3.75rem)]">
                <WordRotator
                  words={['in your app', 'in your shop', 'at your event', 'in your community']}
                  className="whitespace-nowrap bg-clip-text text-transparent bg-linear-to-r from-purple-400 via-purple-300 to-purple-500"
                />
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-slate-300 mb-8" data-aos="fade-down" data-aos-delay="200">Build games around your community’s interests with AI-assisted word boards. Qaragon handles schedules, scoring and standings inside your product.</p>
            <div className="max-w-xs mx-auto sm:max-w-none sm:inline-flex sm:items-center sm:justify-center gap-3 space-y-4 sm:space-y-0" data-aos="fade-down" data-aos-delay="400">
              <div>
                <a className="btn text-slate-900 bg-linear-to-r from-white/80 via-white to-white/80 hover:bg-white w-full transition duration-150 ease-in-out group" href="#contact">
                  Apply for keys <span className="tracking-normal text-purple-500 group-hover:translate-x-0.5 transition-transform duration-150 ease-in-out ml-1">-&gt;</span>
                </a>
              </div>
              <div>
                <a className="btn text-slate-200 hover:text-white bg-slate-900/25 hover:bg-slate-900/30 w-full transition duration-150 ease-in-out" href="https://api.qaragon.com/" target="_blank" rel="noopener noreferrer">
                  <svg className="shrink-0 mr-2 text-slate-300" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 2H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7z" />
                    <path d="M9 2v5h5M6 9.5 4.5 11 6 12.5M10 9.5l1.5 1.5-1.5 1.5" />
                  </svg>
                  <span>Read the docs</span>
                </a>
              </div>
              <div>
                <a className="btn text-slate-200 hover:text-white bg-slate-900/25 hover:bg-slate-900/30 w-full transition duration-150 ease-in-out" href="#developers">
                  <svg className="shrink-0 mr-2 text-purple-300" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="8" cy="3" r="2" />
                    <circle cx="3" cy="12" r="2" />
                    <circle cx="13" cy="12" r="2" />
                    <path d="m7 4.8-3 5.4m5-5.4 3 5.4M5 12h6" />
                  </svg>
                  <span>Build with MCP</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
