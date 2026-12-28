import { useEffect, useRef } from "react"
import { ArrowRightIcon } from "lucide-react"
import { cn } from "cn"

import { LINKS } from "@/lib/motion"
import { useSceneMode } from "@/hooks/use-scene"
import { McpmTerminal } from "@/components/site/mcpm-terminal"
import { MusicCard } from "@/components/site/music-card"
import { useCopy } from "@/lib/i18n"

function SecHead({ id, title, children, className }: { id: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <div data-reveal className={className}>
      <h2 id={id} className="display text-[clamp(36px,5vw,72px)]">
        {title}
      </h2>
      <p className="mt-5 max-w-[40ch] text-[clamp(19px,1.6vw,22px)] leading-[1.45]">{children}</p>
    </div>
  )
}

const COPY = {
  pl: {
    studioTitle: "Technologia w\u00a0STUDIO\u00a03D",
    studioLead: "STUDIO 3D robi personalizowane prezenty. Odpowiadam za systemy, przez które przechodzi zamówienie, od pierwszego wyszukiwania do pliku dla grawera.",
    flow: [
      ["Sprzedaż", "Klient opisuje prezent własnymi słowami i dostaje pasujące produkty. Sam personalizuje produkt w sklepie i widzi podgląd, zanim zapłaci."],
      ["Zamówienia", "Zamówienie ze sklepu trafia od razu do obsługi i wysyłki. Nikt nie musi go przepisywać."],
      ["Produkcja", "Zdjęcie albo model 3D staje się plikiem gotowym do grawerowania w krysztale. Przygotowuje go Lumina, nasz własny program."],
    ],
    studioNote: "To systemy wewnętrzne, więc ich kodu nie publikuję.",
    doTitle: "Czym się zajmuję",
    doLead: "Decyduję, co kupić, a co zbudować. Potem projektuję to, wdrażam i utrzymuję.",
    areas: [
      ["Aplikacje web", "Panele, sklepy i narzędzia w przeglądarce, razem z serwerem.", "STUDIO 3D, Gwar"],
      ["Desktop i CLI", "Natywnie na macOS albo na kilka systemów. Do tego narzędzia wiersza poleceń.", "Burrow, Lumina, mcpm"],
      ["Integracje", "Łączę programy, których firma już używa, żeby nikt nie przepisywał danych ręcznie.", "STUDIO 3D"],
      ["AI i automatyzacje", "Powtarzalna praca na plikach, opisach i zestawieniach. Z modelami AI tam, gdzie mają sens.", ""],
      ["Dane", "Zbieram, czyszczę i pokazuję dane tak, żeby dało się je szybko porównać.", ""],
      ["3D", "Modele, wizualizacje i pliki gotowe do produkcji.", "Lumina"],
    ],
    examples: (ex: string) => ` Przykłady: ${ex}.`,
    projTitle: "Własne projekty",
    projLead: "Oprócz Burrowa po godzinach powstały jeszcze te dwa. Kod jest publiczny na GitHubie.",
    gwSub: "Komunikator głosowy na własny serwer. Rust, web, desktop.",
    gwNote: "Łączy się też z klientami TeamSpeaka, więc nie trzeba od razu zmieniać programu. Prace są na razie wstrzymane.",
    code: "Kod na GitHubie",
    map: {
      label: "Schemat: twój serwer w Rust połączony z przeglądarką, aplikacją desktop i klientem TeamSpeak.",
      browser: "Przeglądarka",
      desktop: "Desktop",
      ts: "Klient TeamSpeak",
      your: "Twój",
      server: "serwer",
    },
    mcSub: "Menedżer modów i launcher do Minecrafta. TypeScript, CLI.",
    mcBody:
      "Instaluje mody z Modrinth razem z zależnościami, trzyma każdy profil osobno, z własnymi zapisami i ustawieniami, a potem uruchamia grę bez oficjalnego launchera. Logowanie kontem Microsoft, z tokenem chronionym przez system: Keychain na macOS, DPAPI na Windows.",
    photo: "Miejsce na zdjęcie Macieja",
    about1:
      "Najbardziej lubię miejsca, w których jeden system musi dogadać się z drugim: sklep z magazynem, model 3D z plikiem do produkcji, człowiek z arkuszem, który od lat wypełnia ręcznie. Tam zwykle ginie najwięcej czasu.",
    about2:
      "Korzystam z agentów AI: piszą dużą część kodu, a ja decyduję, co ma powstać, i odpowiadam za wynik. Po godzinach analizuję mecze esportowe: najpierw trzeba zrozumieć dane, dopiero potem da się je komuś pokazać. Z projektami jest tak samo, a na końcu ma zostać coś, co działa beze mnie.",
  },
  en: {
    studioTitle: "Technology at STUDIO\u00a03D",
    studioLead: "STUDIO 3D makes personalised gifts. I’m responsible for the systems an order passes through, from the first search to the engraver’s file.",
    flow: [
      ["Sales", "Customers describe a gift in their own words and get matching products. They personalise it in the shop and see a preview before they pay."],
      ["Orders", "An order goes straight from the shop to handling and shipping. Nobody has to retype it."],
      ["Production", "A photo or 3D model becomes a file ready for engraving in crystal. It’s prepared in Lumina, our own software."],
    ],
    studioNote: "These are internal systems, so their code isn’t public.",
    doTitle: "What I do",
    doLead: "I decide what to buy and what to build. Then I design it, ship it and keep it running.",
    areas: [
      ["Web apps", "Dashboards, shops and browser tools, with the server behind them.", "STUDIO 3D, Gwar"],
      ["Desktop and CLI", "Native on macOS or across platforms, plus command-line tools.", "Burrow, Lumina, mcpm"],
      ["Integrations", "I connect the tools a company already uses, so nobody copies data by hand.", "STUDIO 3D"],
      ["AI and automation", "Repetitive work with files, product descriptions and reports, with AI models where they make sense.", ""],
      ["Data", "I collect, clean and present data so it’s quick to compare.", ""],
      ["3D", "Models, visualisations and production-ready files.", "Lumina"],
    ],
    examples: (ex: string) => ` Examples: ${ex}.`,
    projTitle: "My own projects",
    projLead: "Besides Burrow, I built these two in my spare time. The code is public on GitHub.",
    gwSub: "Voice chat for your own server. Rust, web, desktop.",
    gwNote: "It also works with TeamSpeak clients, so people don’t have to switch apps right away. Development is paused for now.",
    code: "Code on GitHub",
    map: {
      label: "Diagram: your Rust server connected to a browser, a desktop app and a TeamSpeak client.",
      browser: "Browser",
      desktop: "Desktop",
      ts: "TeamSpeak client",
      your: "Your",
      server: "server",
    },
    mcSub: "A mod manager and launcher for Minecraft. TypeScript, CLI.",
    mcBody:
      "It installs mods from Modrinth with their dependencies, keeps every profile separate with its own saves and settings, and launches the game without the official launcher. Sign-in with a Microsoft account, with the token protected by the system: Keychain on macOS, DPAPI on Windows.",
    photo: "Placeholder for Maciej’s photo",
    about1:
      "I’m drawn to the places where one system has to get along with another: a shop with its warehouse, a 3D model with a production file, a person with the spreadsheet they’ve been filling in by hand for years. That’s usually where most of the time goes.",
    about2:
      "I work with AI agents: they write much of the code, while I decide what gets built and take responsibility for the result. In my spare time I analyse esports matches: you have to understand the data before you can show it to anyone. Projects work the same way, and what’s left at the end should keep running without me.",
  },
}

/** The company's order path: one line through three stages, sideways on desktop and down on phones. */
export function Studio() {
  const t = useCopy(COPY)
  return (
    <section id="studio-3d" aria-labelledby="studio-h" className="pt-[clamp(80px,9.5vw,140px)]">
      <div className="wrap">
        <div className="rounded-scene bg-surface p-[clamp(26px,4.4vw,64px)]">
          <div data-reveal className="grid items-end gap-x-14 gap-y-5 min-[901px]:grid-cols-[1.25fr_1fr]">
            <h2 id="studio-h" className="display text-[clamp(36px,5vw,72px)]">
              {t.studioTitle}
            </h2>
            <p className="max-w-[44ch] text-[clamp(19px,1.6vw,22px)] leading-[1.45]">{t.studioLead}</p>
          </div>
          <ol className="flow mt-[clamp(44px,5.5vw,80px)] grid min-[901px]:grid-cols-3">
            {t.flow.map(([title, body]) => (
              <li key={title} data-reveal className="relative pb-10 pl-9 last:pb-0 min-[901px]:pt-11 min-[901px]:pr-10 min-[901px]:pb-0 min-[901px]:pl-0">
                <h3 className="display text-[clamp(26px,2.3vw,34px)] leading-[1.1] tracking-[-0.03em]">{title}</h3>
                <p className="mt-2.5 max-w-[36ch] text-lg leading-[1.45]">{body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-[clamp(32px,3.6vw,52px)] text-[15px] text-muted-foreground">{t.studioNote}</p>
        </div>
      </div>
    </section>
  )
}

export function Services() {
  const t = useCopy(COPY)
  return (
    <section id="co-robie" aria-labelledby="do-h" className="py-[clamp(80px,9.5vw,140px)]">
      <div className="wrap grid items-start gap-x-[72px] gap-y-12 min-[901px]:grid-cols-[0.9fr_1.4fr]">
        <SecHead id="do-h" title={t.doTitle} className="min-[901px]:sticky min-[901px]:top-[100px]">
          {t.doLead}
        </SecHead>
        <ul className="grid gap-x-14 gap-y-[52px] pt-2 sm:grid-cols-2">
          {t.areas.map(([title, body, ex]) => (
            <li key={title} data-reveal className="flex flex-col">
              <h3 className="display text-[clamp(26px,2.3vw,34px)] leading-[1.1] tracking-[-0.03em]">{title}</h3>
              <p className="mt-2.5 max-w-[34ch] text-lg leading-[1.45]">
                {body}
                {ex && <span className="text-muted-foreground">{t.examples(ex)}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function GwarMap() {
  const ref = useRef<SVGSVGElement>(null)
  const { reduce } = useSceneMode()
  const t = useCopy(COPY).map
  // SMIL signals only run while the diagram is on screen
  useEffect(() => {
    const svg = ref.current!
    const play = (on: boolean) => (on && !reduce ? svg.unpauseAnimations() : svg.pauseAnimations())
    play(false)
    const io = new IntersectionObserver((es) => play(es[0].isIntersecting && !document.hidden))
    io.observe(svg)
    return () => io.disconnect()
  }, [reduce])
  const pulse = (path: string, dur: string, begin: string, back: boolean) => (
    <circle r={back ? 3 : 4} className={back ? "fill-foreground" : "fill-primary"}>
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite" {...(back ? {} : { keyPoints: "1;0", keyTimes: "0;1", calcMode: "linear" })}>
        <mpath href={path} />
      </animateMotion>
    </circle>
  )
  return (
    <svg
      ref={ref}
      viewBox="0 0 420 230"
      role="img"
      aria-label={t.label}
      className="-mx-2 [&_text]:fill-foreground [&_text]:text-[13px]"
    >
      <g className="fill-none stroke-white/18 [stroke-width:1.5]">
        <path id="w1" d="M210 120 C150 120 120 48 70 48" />
        <path id="w2" d="M210 120 C270 120 300 48 350 48" />
        <path id="w3" d="M210 120 L210 196" />
      </g>
      {pulse("#w1", "2.4s", "0s", false)}
      {pulse("#w1", "2.4s", "-1.2s", true)}
      {pulse("#w2", "2.8s", "-0.5s", false)}
      {pulse("#w2", "2.8s", "-1.8s", true)}
      {pulse("#w3", "2s", "-0.9s", false)}
      <g className="fill-[#1c1c1f]">
        <rect x="10" y="26" width="120" height="44" rx="22" />
        <rect x="290" y="26" width="120" height="44" rx="22" />
        <rect x="135" y="178" width="150" height="44" rx="22" />
      </g>
      <text x="70" y="53" className="[text-anchor:middle]">
        {t.browser}
      </text>
      <text x="350" y="53" className="[text-anchor:middle]">
        {t.desktop}
      </text>
      <text x="210" y="205" className="[text-anchor:middle]">
        {t.ts}
      </text>
      <circle cx="210" cy="120" r="30" className="fill-primary" />
      <text x="210" y="116" className="fill-primary-foreground! font-semibold [text-anchor:middle]">
        {t.your}
      </text>
      <text x="210" y="131" className="fill-primary-foreground! font-semibold [text-anchor:middle]">
        {t.server}
      </text>
    </svg>
  )
}

const tile = "relative overflow-clip rounded-scene p-[clamp(26px,3vw,44px)]"
const tileTitle = "display text-[clamp(30px,3.2vw,44px)] leading-[1.05] tracking-[-0.03em]"

export function Projects() {
  const t = useCopy(COPY)
  return (
    <section id="projekty" aria-labelledby="proj-h" className="pt-[clamp(48px,5vw,72px)] pb-[clamp(80px,9.5vw,140px)]">
      <div className="wrap">
        <SecHead id="proj-h" title={t.projTitle}>
          {t.projLead}
        </SecHead>
        <div className="mt-14 grid grid-cols-12 gap-4">
          <article
            data-reveal
            aria-labelledby="mc-h"
            className={cn(tile, "col-span-12 grid items-center gap-x-14 gap-y-8 bg-muted min-[901px]:grid-cols-[1fr_1.1fr]")}
          >
            <div>
              <h3 id="mc-h" className={tileTitle}>
                mcpm
              </h3>
              <p className="mt-1.5 text-[17px] text-muted-foreground">{t.mcSub}</p>
              <p className="mt-4 max-w-[48ch] text-[17px]">
                {t.mcBody}
              </p>
              <p className="mt-[22px] text-base">
                <a className="text-link" href={LINKS.mcpm}>
                  {t.code} <ArrowRightIcon aria-hidden className="arr inline size-4 align-[-3px]" />
                </a>
              </p>
            </div>
            <McpmTerminal />
          </article>

          <article
            data-reveal
            aria-labelledby="gw-h"
            className={cn(tile, "dark col-span-12 grid items-center gap-x-14 gap-y-7 bg-surface text-foreground min-[701px]:grid-cols-[1fr_minmax(0,320px)]")}
          >
            <div>
              <h3 id="gw-h" className={tileTitle}>
                Gwar
              </h3>
              <p className="mt-1.5 text-[17px] text-muted-foreground">{t.gwSub}</p>
              <p className="mt-4 max-w-[48ch] text-[17px]">{t.gwNote}</p>
              <p className="mt-[22px] text-base">
                <a className="text-link" href={LINKS.gwar}>
                  {t.code} <ArrowRightIcon aria-hidden className="arr inline size-4 align-[-3px]" />
                </a>
              </p>
            </div>
            <GwarMap />
          </article>
        </div>
      </div>
    </section>
  )
}

export function About() {
  const t = useCopy(COPY)
  return (
    <section id="o-mnie" aria-labelledby="me-h" className="py-[clamp(80px,9.5vw,140px)]">
      {/* photo and text share one height: the photo stretches to the column, the music card closes it at the bottom */}
      <div className="wrap grid gap-x-[clamp(40px,5vw,72px)] gap-y-10 *:min-w-0 min-[901px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div data-reveal="scale" className="max-[900px]:max-w-[360px]">
          <div
            role="img"
            aria-label={t.photo}
            className="grid h-full place-items-center rounded-scene bg-muted max-[900px]:aspect-[4/5] min-[901px]:min-h-[520px]"
          >
            <span className="display text-[clamp(64px,9vw,132px)] tracking-[-0.04em] text-foreground/15">MW</span>
          </div>
        </div>
        <div data-reveal className="flex flex-col">
          <h2 id="me-h" className="display text-[clamp(36px,5vw,72px)]">
            Maciej Włodarski
          </h2>
          <div className="mt-6 max-w-[46ch] space-y-4 text-pretty">
            <p className="text-xl leading-normal">
              {t.about1}
            </p>
            <p className="text-lg leading-normal text-muted-foreground">
              {t.about2}
            </p>
          </div>
          <div className="mt-auto pt-10">
            <MusicCard />
          </div>
        </div>
      </div>
    </section>
  )
}
