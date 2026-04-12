import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Process } from "@/components/process";
import { Bottom } from "@/components/bottom";

export default function Home() {
  return (
    <>
      <main className="relative h-[100dvh] overflow-hidden">
        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col px-4 py-4 sm:px-6 lg:px-10 lg:py-6">
          <Header />
          <Hero />
        </div>
      </main>
      <Process />
      <Bottom />
    </>
  );
}
