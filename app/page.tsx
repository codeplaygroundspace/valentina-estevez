import Image from "next/image";
import { FaLinkedinIn } from "react-icons/fa6";

export default function Home() {
  return (
    <main className="min-h-[100dvh] bg-[#fafafa] px-5 py-5 text-[#171a20] sm:px-8 sm:py-8 lg:px-12 lg:py-10">
      <div className="mx-auto grid min-h-[calc(100dvh-2.5rem)] max-w-[1440px] grid-cols-1 overflow-hidden rounded-2xl bg-white lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-[0.94fr_1.06fr]">
        <section className="flex min-h-[46dvh] flex-col justify-between px-7 py-8 sm:px-12 sm:py-12 lg:min-h-0 lg:px-16 lg:py-16 xl:px-20 xl:py-20">
          <p className="text-sm font-semibold tracking-[-0.02em] text-[#244c9a]">
            Valentina Estévez
          </p>

          <div className="max-w-xl py-12 lg:py-0">
            <h1 className="text-balance text-[clamp(3rem,4vw,4rem)] font-semibold tracking-[-0.075em] text-[#171a20]">
              Ideas que
              <br />
              dejan huella.
            </h1>
            <p className="mt-7 max-w-md text-base leading-8 text-[#59616f] sm:text-lg">
              Mentora de Liderazgo Humano y Transformación Profesional | Founder de Camino de Valientes
            </p>
          </div>

          <nav aria-label="Redes sociales">
            <a
              aria-label="LinkedIn"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#d9dce2] px-4 text-sm font-semibold text-[#171a20] transition-colors duration-200 hover:border-[#244c9a] hover:bg-[#244c9a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244c9a] active:scale-[0.97]"
              href="https://www.linkedin.com/in/valennestevez/"
              rel="noreferrer"
              target="_blank"
            >
              <FaLinkedinIn aria-hidden="true" size={18} />
              <span>Conectemos en LinkedIn</span>
            </a>
          </nav>
        </section>

        <section className="relative min-h-[54dvh] overflow-hidden bg-[#eff1f4] lg:min-h-0">
          <Image
            alt="Retrato editorial en un estudio luminoso"
            className="object-cover object-[55%_center]"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 56vw"
            src="/images/valentina-perfil.png"
          />
        </section>
      </div>
    </main>
  );
}
