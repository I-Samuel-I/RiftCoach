import { Gamepad, Image, Send } from "lucide-react";
import NavBar from "./components/navbar";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <NavBar />

      {/* Hero Section */}
      <section className="relative mx-auto flex w-full max-w-6xl mt-30 mb-50 flex-col gap-10 px-6 pb-14 pt-10 md:min-h-[70vh] md:flex-row md:items-center md:gap-16 md:pb-16">
        <div className="flex-1 text-center md:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rift-purple/30 bg-rift-purple/10 px-4 py-2 
          text-xs font-medium uppercase tracking-wide text-rift-purple ">
            IA treinada para o patch atual
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-slate-100 md:text-6xl lg:text-7xl">
            Seu coach de
            <span className="block text-rift-purple">League of Legends</span>
            com IA.
          </h1>
          <div className="flex justify-center">
            <p className="mt-6 max-w-xl text-base text-slate-300  md:text-lg md:max-w-none">
              Descubra a melhor build, runas e estratégia para cada partida em
              segundos. Analise seus drafts e domine Summoner&apos;s Rift.
            </p>
          </div>


          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <Link href="/chat" className="inline-flex items-center justify-center rounded-xl bg-rift-purple px-8 py-4 text-sm font-semibold 
            text-white shadow-[0_8px_24px_rgba(109,40,217,0.45)] ">
              Testar Chatbot
            </Link>
            <a href="#example-bot" className=" cursor-pointer inline-flex items-center justify-center rounded-xl border 
            border-white/10 hover:bg-white/5 px-8 py-4 text-sm font-semibold text-slate-200 transition-all">
              Ver como funciona
            </a>
          </div>
        </div>
        <div className="flex-1 shadow-[0_8px_24px_rgba(109,40,217,0.45)]">
          <div className="mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.45)] md:max-w-none">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-900" />
                <div>
                  <p className="text-sm font-semibold text-slate-100">
                    Yasuo vs Zed
                  </p>
                  <p className="text-xs text-slate-400">Mid Lane Matchup</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                Favorável
              </span>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Build recomendada
              </p>
              <div className="mt-3 flex gap-3">
                <div className="h-10 w-10 rounded-lg bg-slate-800" />
                <div className="h-10 w-10 rounded-lg bg-slate-800" />
                <div className="h-10 w-10 rounded-lg bg-slate-800" />
                <div className="h-10 w-10 rounded-lg bg-slate-800" />
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Dica estratégica
              </p>
              <p className="mt-2 text-sm text-slate-200">
                “Use seu W para bloquear o Q do Zed durante o combo dele.
                Guarde o E para desviar do ultimate.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Site */}
      <section className="relative mb-30  mx-auto w-full max-w-6xl px-6 pb-20 pt-6">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-semibold text-slate-100 md:text-3xl">
            Como Funciona
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-rift-purple" />
        </div>

        <div className="relative grid gap-10 md:grid-cols-3">


          <div className="text-center">
            <div className="relative mx-auto mb-5 flex h-25 w-25 items-center justify-center rounded-full border border-white/10 
            hover:bg-white/5 shadow-[0_8px_24px_rgba(109,40,217,0.45)] hover:scale-110 hover:rotate-6 
            transition-all  duration-200">
              <Image color="#6d29d9" size={40} />
              <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-rift-purple text-xs font-semibold text-white">
                1
              </span>
            </div>
            <h3 className="text-lg font-semibold text-slate-100">
              Tire um Print
            </h3>
            <p className="mt-3 text-sm text-slate-400 ">
              Capture a tela de carregamento ou o lobby da partida.
            </p>
          </div>

          <div className="text-center">
          
              
         
            <div className=" relative mx-auto mb-5 flex h-25 w-25 items-center justify-center rounded-full border border-white/10 hover:bg-white/5
            hover:scale-110 hover:rotate-6 transition-all
            before:absolute before:right-full before:h-0.5 before:w-60 before:bg-gradient-to-l before:from-[#2D1D62] before:to-transparent
            after:absolute after:left-full  after:h-0.5 after:w-60 after:bg-gradient-to-r after:from-[#2D1D62] after:to-transparent
            ">
              <Send color="#6d29d9" size={40} />
              <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-rift-purple text-xs font-semibold text-white">
                2
              </span>
            </div>

            <h3 className="text-lg font-semibold text-slate-100">
              Envie para o Bot
            </h3>

            <p className="mt-3 text-sm text-slate-400">
              Arraste a imagem ou descreva o seu campeão e oponente.
            </p>
          </div>

          <div className="text-center">
            <div className="relative mx-auto mb-5 flex h-25 w-25 items-center justify-center rounded-full border 
            border-white/10 hover:bg-white/5 shadow-[0_8px_24px_rgba(109,40,217,0.45)] hover:scale-110 hover:rotate-6 
            transition-all  duration-200">
              <Gamepad color="#6d29d9" size={40} />
              <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-rift-purple text-xs font-semibold text-white">
                3
              </span>
            </div>
            <h3 className="text-lg font-semibold text-slate-100">
              Receba a Build
            </h3>
            <p className="mt-3 text-sm text-slate-400">
              Runas, itens e dicas estratégicas instantaneamente.
            </p>
          </div>
        </div>
      </section>

      {/* Example Bot */}
      <section id="example-bot" className="relative mb-30 mx-auto w-full max-w-6xl px-6 pb-24 pt-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold text-slate-100 md:text-4xl">
              Recursos do RiftCoach
            </h2>
            <p className="mt-4 max-w-xl text-base text-slate-300">
              Nossa IA é treinada com milhões de partidas de alto nível para
              entregar recomendações em tempo real, com análise de matchup,
              builds e estratégia.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-rift-purple/15 text-rift-purple">
                  01
                </div>
                <h3 className="text-base font-semibold text-slate-100">
                  Análise de Prints
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Envie capturas da seleção ou loading para análise instantânea.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-rift-purple/15 text-rift-purple">
                  02
                </div>
                <h3 className="text-base font-semibold text-slate-100">
                  Matchup Strategy
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Dicas específicas para vencer seu oponente direto na lane.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-rift-purple/15 text-rift-purple">
                  03
                </div>
                <h3 className="text-base font-semibold text-slate-100">
                  Builds Otimizadas
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Itens e runas dinâmicos conforme a composição inimiga.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-rift-purple/15 text-rift-purple">
                  04
                </div>
                <h3 className="text-base font-semibold text-slate-100">
                  Draft Intelligence
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Sugestões de counter-picks e sinergias para dominar o draft.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_70px_rgba(2,6,23,0.55)]">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 text-xs uppercase tracking-[0.2em] text-slate-500">
              <span className="flex gap-2">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              RiftCoach AI Terminal
            </div>

            <div className="mt-6 flex flex-col gap-6">
              <div className="self-end rounded-2xl border border-rift-purple/40 bg-rift-purple/15 px-4 py-3 text-sm text-slate-100">
                Peguei Yasuo contra Malphite, o que buildar?
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-rift-purple/20 text-rift-purple">
                    RC
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase text-rift-purple">
                      RiftCoach
                    </p>
                    <p className="text-sm text-slate-300">
                      Contra Malphite, foque em sustain e penetração.
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-xs font-semibold uppercase text-rift-purple">
                      Build inicial
                    </p>
                    <ul className="mt-2 text-sm text-slate-200">
                      <li>Kraken Slayer</li>
                      <li>Blade of the Ruined King</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-xs font-semibold uppercase text-rift-purple">
                      Runas
                    </p>
                    <ul className="mt-2 text-sm text-slate-200">
                      <li>Lethal Tempo</li>
                      <li>Legend: Alacrity</li>
                    </ul>
                  </div>
                </div>

                <p className="mt-3 text-xs text-slate-400">
                  Dica: foque em trocas curtas até fechar o Rei Destruído.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative mx-auto w-full mb-20 max-w-6xl px-6 pb-10 pt-8">
        <div className="rounded-[32px] border border-rift-purple/20 bg-gradient-to-br from-white/5 via-white/5 to-rift-purple/10 px-8 py-12 text-center shadow-[0_30px_80px_rgba(2,6,23,0.6)] md:px-16">
          <h2 className="text-3xl font-semibold text-slate-100 md:text-4xl">
            Pronto para subir de elo?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            Junte-se a milhares de jogadores que já estão usando o RiftCoach
            para dominar Summoner&apos;s Rift.
          </p>
          <button className="mt-8 inline-flex items-center justify-center rounded-2xl bg-white px-8 py-3 text-sm font-semibold uppercase tracking-wide text-slate-900">
            Começar agora
          </button>
        </div>
      </section>
      <footer className="w-full border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-6 py-6 text-sm text-slate-400 md:flex-row">
          <div className="flex items-center gap-3 text-slate-200">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rift-purple/20 text-xs font-semibold text-rift-purple">
              RC
            </span>
            RIFTCOACH
          </div>
          <div className="flex items-center gap-6 text-slate-500">
            <span>Termos</span>
            <span>Privacidade</span>
            <span>Suporte</span>
          </div>
          <div className="text-slate-500">
            © 2024 RiftCoach AI. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </main>
  );
}
