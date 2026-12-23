"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { TrendingCarousel } from "./TrendingCarousel";
import { CinematchTypewriter } from "./CinematchTypewriter";
import { WavyBackground } from "@/components/ui/wavy-background";

export function LandingHero() {
  return (
    <section className="relative w-full overflow-hidden">
      <WavyBackground
        colors={[
          "hsl(142 76% 36%)",
          "hsl(142 70% 45%)",
          "hsl(142 60% 55%)",
          "hsl(158 70% 40%)",
        ]}
        waveOpacity={0.3}
        blur={12}
        speed="fast"
        waveVerticalPosition={0.45}
        containerClassName="w-full flex flex-col"
        className="flex flex-col items-center"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 pt-4 pb-10 text-center sm:px-6 md:pt-4 lg:px-8">
          
          <div className="cinematch-typewriter-wrapper mb-4">
            <CinematchTypewriter />
          </div>

        <div className="mt-2">
          <div className="flex flex-col items-center rounded-full border border-primary/20 bg-primary/5 px-6 py-4 text-2xl font-semibold tracking-wide leading-relaxed text-primary shadow-sm backdrop-blur-md dark:border-white/20 dark:bg-white/10 dark:text-foreground/90 sm:text-2xl md:text-3xl">
           <span>
             Importa tus películas y descubre tu identidad cinematográfica.
           </span>
           <span>
             Explora tus rankings de directores, actores, guionistas, fotografía, música, años y géneros.
          </span>
          <span>
             Revela las conexiones entre tus películas favoritas y sus creadores.
          </span>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
          
        </p>

          
          {/*
          <div className="mt-10 flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
            <Button
              size="lg"
              className="w-full gap-2 px-8 text-base font-semibold sm:w-auto md:h-12 md:text-lg shadow-lg shadow-primary/20"
              asChild
            >
              <Link href="/explore">
                <Play className="fill-current size-4" />
                Explorar Películas
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="w-full gap-2 border-primary/30 px-8 text-base font-semibold text-primary hover:bg-primary/5 hover:text-foreground sm:w-auto md:h-12 md:text-lg"
              asChild
            >
              <Link href="/demo">
                Ver Demo
                <ArrowRight className="size-5" />
              </Link>
            </Button>
          </div>
*/}
        </div>
        {/*
        <div className="w-full mt-auto pb-12 md:pb-20">
          <TrendingCarousel />
        </div>
        */}
            </WavyBackground>

      {/* Mensaje sobre importación de listas */}
      <div className="mx-4 mb-8 rounded-2xl bg-[#090b0a] px-6 py-4 text-center sm:mx-6 md:mx-8">
        
        <p className="mt-2 text-sm text-white/75 sm:text-base">
          Importa tus listas de IMDb, TMDb o Letterboxd y empezá a descubrir tu cinefilia.
        </p>
      </div>
    </section>
  );
}

