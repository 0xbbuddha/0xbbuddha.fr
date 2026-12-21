import { Terminal, Shield, Cpu, Zap, Bug, Eye, Lock, Binary, Heart } from "lucide-react";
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
  title: "Insomni'hack 2026 - Escape (pwn) | 0xbbuddha",
  description:
    "Writeup du challenge Escape à Insomni'hack 2026 : exploitation d'un binaire avec seccomp, fuite mémoire, ROP ret2csu et oracle aveugle sans write.",
};

export default function ArticleEscapePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <PageHeader
        eyebrow="Writeup"
        title="Escape / Insomni'hack 2026"
        description={<T fr="Challenge par drp3ab0dy. Un binaire qui te donne une fuite mémoire, un overflow, et absolument aucun moyen d'afficher quoi que ce soit. Le genre de situation où il faut devenir créatif." en="Challenge by drp3ab0dy. A binary that gives you a memory leak, an overflow, and absolutely no way to print anything. The kind of situation where you have to get creative." />}
        breadcrumbs={[
          { label: "README", href: "/" },
          { label: "Writeups", href: "/writeups" },
          { label: "Escape" },
        ]}
        stats={[
          { label: <T fr="Plateforme" en="Platform" />, value: "Insomni'hack 2K26" },
          { label: "Focus", value: "Pwn / seccomp" },
          { label: "Date", value: "2026-03-21" },
        ]}
      />

      <article className="mt-8 space-y-12">

        {/* Intro personnelle */}
        <section className="rounded-lg border border-primary/20 bg-primary/5 p-6">
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Heart className="size-5 text-primary" />
            Contexte
          </>} en={<><Heart className="size-5 text-primary" /> Context</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Premier Insomni&apos;hack pour moi. En arrivant sur ce challenge,
            j&apos;ai tout de suite vu que le seccomp bloquait{" "}
            <code className="rounded bg-muted px-1">write</code>. Du coup
            impossible d&apos;exfiltrer le flag de manière classique. Pendant un
            moment j&apos;ai tourné en rond en cherchant un bypass seccomp, avant
            de réaliser que la vraie question n&apos;était pas{" "}
            <em>&quot;comment afficher le flag ?&quot;</em> mais{" "}
            <em>&quot;comment savoir si j&apos;ai le bon caractère sans rien
            afficher ?&quot;</em>.
          </>} en={<>My first Insomni&apos;hack. When I got to this challenge, I saw right away that seccomp blocked{" "} <code className="rounded bg-muted px-1">write</code>. So no way to exfiltrate the flag the usual way. For a while I went round in circles looking for a seccomp bypass, before realising the real question wasn&apos;t{" "} <em>&quot;how do I print the flag?&quot;</em> but{" "} <em>&quot;how do I know I have the right character without printing anything?&quot;</em>.</>} /></p>
          <p className="text-muted-foreground"><T fr={<>
            C&apos;est là que l&apos;idée de l&apos;oracle aveugle est apparue :
            transformer un{" "}
            <code className="rounded bg-muted px-1">timeout</code> en{" "}
            <em>&quot;oui&quot;</em> et un{" "}
            <code className="rounded bg-muted px-1">crash</code> en{" "}
            <em>&quot;non&quot;</em>. Le reste, c&apos;est de la plomberie ROP.
          </>} en={<>That&apos;s when the blind oracle idea came up: turn a{" "} <code className="rounded bg-muted px-1">timeout</code> into a{" "} <em>&quot;yes&quot;</em> and a{" "} <code className="rounded bg-muted px-1">crash</code> into a{" "} <em>&quot;no&quot;</em>. The rest is ROP plumbing.</>} /></p>
        </section>

        {/* Flag */}
        <section className="rounded-lg border border-primary/20 bg-primary/5 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="size-5 text-primary" />
            <span className="font-mono text-sm font-semibold text-primary">
              Flag
            </span>
          </div>
          <CodeBlock>
{`INS{No_wr1te!?_n0_Str3ss_g4dGet_3verywh3re!}`}
          </CodeBlock>
        </section>

        {/* Sommaire */}
        <section className="rounded-lg border border-border bg-card p-6">
          <h2 className="mb-3 font-mono text-sm font-semibold text-primary tracking-wide"><T fr={<>
            Sommaire
          </>} en={<>Contents</>} /></h2>
          <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground font-mono">
            <li><T fr={<>Recon</>} en={<>Recon</>} /></li>
            <li><T fr={<>Seccomp, le mur</>} en={<>Seccomp, the wall</>} /></li>
            <li><T fr={<>Le plan d&apos;attaque</>} en={<>The plan of attack</>} /></li>
            <li><T fr={<>Leak libc</>} en={<>Libc leak</>} /></li>
            <li><T fr={<>Les gadgets qui font tout</>} en={<>The gadgets that do everything</>} /></li>
            <li><T fr={<>Pourquoi __strverscmp et pas strcmp</>} en={<>Why __strverscmp and not strcmp</>} /></li>
            <li><T fr={<>La chaîne ROP complète</>} en={<>The full ROP chain</>} /></li>
            <li><T fr={<>Le cauchemar du bruit réseau</>} en={<>The network noise nightmare</>} /></li>
            <li><T fr={<>Conclusion</>} en={<>Conclusion</>} /></li>
          </ol>
        </section>

        {/* 1. Recon */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Bug className="size-5 text-primary" />
            1. Recon
          </>} en={<><Bug className="size-5 text-primary" /> 1. Recon</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            On commence par les classiques. Le binaire est assez permissif côté
            protections :
          </>} en={<>We start with the basics. The binary is fairly lax on protections:</>} /></p>
          <CodeBlock title="checksec">
{`Arch:     amd64
NX:       enabled
PIE:      disabled (non-PIE)
Canary:   disabled
RELRO:    partial`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Pas de PIE, pas de canary, RELRO partiel : on va pouvoir écrire dans
            la GOT et utiliser des adresses fixes. Bon début.
          </>} en={<>No PIE, no canary, partial RELRO: we can write to the GOT and use fixed addresses. Good start.</>} /></p>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Le programme se décompose en deux phases bien distinctes :
          </>} en={<>The program splits into two distinct phases:</>} /></p>
          <ol className="list-decimal list-inside space-y-3 text-sm text-muted-foreground mb-4">
            <li><T fr={<>
              <strong>Avant le seccomp</strong> : il lit un entier avec{" "}
              <code className="rounded bg-muted px-1">{"scanf(\"%lld\", &ptr)"}</code>{" "}
              puis affiche la valeur à cette adresse. Autrement dit, on a une{" "}
              <strong>lecture arbitraire de 8 octets</strong>. Un seul tir, mais
              c&apos;est suffisant.
            </>} en={<><strong>Before seccomp</strong>: it reads an integer with{" "} <code className="rounded bg-muted px-1">{"scanf(\"%lld\", &ptr)"}</code>{" "} then prints the value at that address. In other words, we have an{" "} <strong>arbitrary 8-byte read</strong>. One shot, but that&apos;s enough.</>} /></li>
            <li><T fr={<>
              <strong>Après le seccomp</strong> : il appelle{" "}
              <code className="rounded bg-muted px-1">{"read(0, buf, 0x1000)"}</code>{" "}
              sur un buffer de pile ridiculement petit. L&apos;offset
              jusqu&apos;au RIP sauvegardé est de <strong>40 octets</strong>.
              Overflow trivial.
            </>} en={<><strong>After seccomp</strong>: it calls{" "} <code className="rounded bg-muted px-1">{"read(0, buf, 0x1000)"}</code>{" "} on a ridiculously small stack buffer. The offset to the saved RIP is <strong>40 bytes</strong>. A trivial overflow.</>} /></li>
          </ol>
          <InfoBox><T fr={<>
            En résumé : on a <strong>un leak</strong> avant le filtre et{" "}
            <strong>un overflow</strong> après. Deux primitives simples, mais
            le seccomp va sérieusement compliquer les choses.
          </>} en={<>In short: we have <strong>a leak</strong> before the filter and{" "} <strong>an overflow</strong> after it. Two simple primitives, but seccomp is going to make things seriously harder.</>} /></InfoBox>
        </section>

        {/* 2. Seccomp */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Lock className="size-5 text-primary" />
            2. Seccomp, le mur
          </>} en={<><Lock className="size-5 text-primary" /> 2. Seccomp, the wall</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Le filtre est brutal. Voici la liste complète de ce qu&apos;on a le
            droit de faire :
          </>} en={<>The filter is brutal. Here&apos;s the full list of what we&apos;re allowed to do:</>} /></p>
          <CodeBlock title={<T fr="syscalls autorisés" en="allowed syscalls" />}>
{`read     (0)
open     (2)
openat   (257)
exit     (60)`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Vous avez bien lu : pas de{" "}
            <code className="rounded bg-muted px-1">write</code>, pas de{" "}
            <code className="rounded bg-muted px-1">sendto</code>, pas de{" "}
            <code className="rounded bg-muted px-1">mmap</code>. On peut ouvrir
            le fichier flag, on peut le lire en mémoire, mais on n&apos;a
            strictement aucun moyen de renvoyer son contenu.
          </>} en={<>You read that right: no{" "} <code className="rounded bg-muted px-1">write</code>, no{" "} <code className="rounded bg-muted px-1">sendto</code>, no{" "} <code className="rounded bg-muted px-1">mmap</code>. We can open the flag file and read it into memory, but we have strictly no way to send its contents back.</>} /></p>
          <InfoBox><T fr={<>
            C&apos;est la contrainte centrale du challenge : il faut trouver un
            canal de communication <strong>sans écriture</strong>. Un side-channel.
          </>} en={<>That&apos;s the central constraint of the challenge: we need a communication channel <strong>without writing</strong>. A side channel.</>} /></InfoBox>
        </section>

        {/* 3. Plan d'attaque */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Eye className="size-5 text-primary" />
            3. Le plan d&apos;attaque
          </>} en={<><Eye className="size-5 text-primary" /> 3. The plan of attack</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            L&apos;idée est de ne jamais essayer d&apos;afficher le flag, mais de
            le <strong>deviner caractère par caractère</strong> en observant le
            comportement du programme :
          </>} en={<>The idea is to never try to print the flag, but to <strong>guess it one character at a time</strong> by watching how the program behaves:</>} /></p>
          <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground mb-4">
            <li><T fr={<>
              Fuiter l&apos;adresse de{" "}
              <code className="rounded bg-muted px-1">puts</code> via la GOT
              pour calculer la base libc
            </>} en={<>Leak the address of{" "} <code className="rounded bg-muted px-1">puts</code> through the GOT to compute the libc base</>} /></li>
            <li><T fr={<>
              Construire une ROP chain avec{" "}
              <code className="rounded bg-muted px-1">ret2csu</code>
            </>} en={<>Build a ROP chain with{" "} <code className="rounded bg-muted px-1">ret2csu</code></>} /></li>
            <li><T fr={<>
              Ouvrir le flag avec{" "}
              <code className="rounded bg-muted px-1">{"syscall(SYS_open, ...)"}</code>
            </>} en={<>Open the flag with{" "} <code className="rounded bg-muted px-1">{"syscall(SYS_open, ...)"}</code></>} /></li>
            <li><T fr={<>Lire le flag en mémoire</>} en={<>Read the flag into memory</>} /></li>
            <li><T fr={<>
              Comparer un octet du flag avec un caractère deviné en utilisant{" "}
              <code className="rounded bg-muted px-1">__strverscmp</code>
            </>} en={<>Compare one byte of the flag with a guessed character using{" "} <code className="rounded bg-muted px-1">__strverscmp</code></>} /></li>
            <li><T fr={<>
              Si <strong>égal</strong> : le programme reste en vie (timeout).
              Si <strong>différent</strong> : le programme crash.
            </>} en={<>If <strong>equal</strong>: the program stays alive (timeout). If <strong>different</strong>: the program crashes.</>} /></li>
          </ol>
          <InfoBox><T fr={<>
            Un oracle aveugle, caractère par caractère. C&apos;est lent, c&apos;est
            bruyant, mais ça marche.
          </>} en={<>A blind oracle, one character at a time. It&apos;s slow, it&apos;s noisy, but it works.</>} /></InfoBox>
        </section>

        {/* 4. Leak libc */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Binary className="size-5 text-primary" />
            4. Leak libc
          </>} en={<><Binary className="size-5 text-primary" /> 4. Libc leak</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            La primitive de lecture avant le seccomp nous donne un seul coup. On
            le dépense sur{" "}
            <code className="rounded bg-muted px-1">puts@got</code> :
          </>} en={<>The read primitive before seccomp gives us a single shot. We spend it on{" "} <code className="rounded bg-muted px-1">puts@got</code>:</>} /></p>
          <CodeBlock title="adresses">
{`PUTS_GOT = 0x404028
puts offset dans la libc : 0x84420`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Le programme nous crache la valeur pointée, et on en déduit
            directement la base :
          </>} en={<>The program spits out the value it points to, and we get the base straight from it:</>} /></p>
          <CodeBlock title="calcul">
{`libc_base = leak_puts - 0x84420`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            À partir de là, on peut calculer toutes les adresses dont on a
            besoin :
          </>} en={<>From there, we can compute every address we need:</>} /></p>
          <CodeBlock title="offsets libc (remote)">
{`puts         : 0x84420
syscall      : 0x118940
__strverscmp : 0x9f260`}
          </CodeBlock>
        </section>

        {/* 5. Gadgets */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Cpu className="size-5 text-primary" />
            5. Les gadgets qui font tout
          </>} en={<><Cpu className="size-5 text-primary" /> 5. The gadgets that do everything</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Comme le binaire n&apos;est pas PIE, on peut utiliser les gadgets
            directement par adresse. Le classique{" "}
            <code className="rounded bg-muted px-1">ret2csu</code> est
            présent et exploitable :
          </>} en={<>Since the binary isn&apos;t PIE, we can use gadgets directly by address. The classic{" "} <code className="rounded bg-muted px-1">ret2csu</code> is there and usable:</>} /></p>
          <CodeBlock title="ret2csu - setup">
{`0x40147a : pop rbx ; pop rbp ; pop r12 ; pop r13 ; pop r14 ; pop r15 ; ret`}
          </CodeBlock>
          <CodeBlock title="ret2csu - call">
{`0x401460 : call [r15 + rbx*8]
            rdi = r12d
            rsi = r13
            rdx = r14`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Avec ça, on peut appeler n&apos;importe quelle fonction dont on a
            l&apos;adresse en mémoire, en contrôlant les trois premiers
            arguments. C&apos;est suffisant pour{" "}
            <code className="rounded bg-muted px-1">read</code>,{" "}
            <code className="rounded bg-muted px-1">open</code> et{" "}
            <code className="rounded bg-muted px-1">__strverscmp</code>.
          </>} en={<>With that, we can call any function whose address is in memory, controlling the first three arguments. That&apos;s enough for{" "} <code className="rounded bg-muted px-1">read</code>,{" "} <code className="rounded bg-muted px-1">open</code> and{" "} <code className="rounded bg-muted px-1">__strverscmp</code>.</>} /></p>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Mais le vrai bijou, c&apos;est celui-ci :
          </>} en={<>But the real gem is this one:</>} /></p>
          <CodeBlock title="gadget oracle @ 0x4011c3">
{`eax == 0  →  exécution continue → tombe sur un read → timeout
eax != 0  →  saut invalide → crash / EOF`}
          </CodeBlock>
          <InfoBox><T fr={<>
            Ce gadget est le coeur de l&apos;oracle. Après l&apos;appel à{" "}
            <code className="rounded bg-muted px-1">__strverscmp</code>,{" "}
            <code className="rounded bg-muted px-1">eax</code> vaut 0 si les
            chaînes sont identiques. Le gadget traduit ça en un comportement
            observable de l&apos;extérieur : <strong>le programme reste
            vivant</strong> ou <strong>il meurt</strong>.
          </>} en={<>This gadget is the heart of the oracle. After the call to{" "} <code className="rounded bg-muted px-1">__strverscmp</code>,{" "} <code className="rounded bg-muted px-1">eax</code> is 0 if the strings are identical. The gadget turns that into behaviour you can see from outside: <strong>the program stays alive</strong> or <strong>it dies</strong>.</>} /></InfoBox>
        </section>

        {/* 6. Pourquoi __strverscmp */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Terminal className="size-5 text-primary" />
            6. Pourquoi __strverscmp et pas strcmp
          </>} en={<><Terminal className="size-5 text-primary" /> 6. Why __strverscmp and not strcmp</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Premier réflexe : utiliser{" "}
            <code className="rounded bg-muted px-1">strcmp</code> ou{" "}
            <code className="rounded bg-muted px-1">memcmp</code>. Sauf que dans
            cette version de la libc, ces fonctions sont optimisées avec des
            instructions vectorielles qui compliquent l&apos;exploitation (la
            valeur de retour n&apos;est pas un simple 0 / non-zero dans{" "}
            <code className="rounded bg-muted px-1">eax</code> comme on le
            voudrait).
          </>} en={<>First instinct: use{" "} <code className="rounded bg-muted px-1">strcmp</code> or{" "} <code className="rounded bg-muted px-1">memcmp</code>. Except that in this libc version, those functions are optimised with vector instructions that make exploitation harder (the return value isn&apos;t a simple 0 / non-zero in{" "} <code className="rounded bg-muted px-1">eax</code> the way we&apos;d like).</>} /></p>
          <p className="text-muted-foreground mb-3"><T fr={<>
            <code className="rounded bg-muted px-1">__strverscmp</code> est
            beaucoup plus coopérative :
          </>} en={<><code className="rounded bg-muted px-1">__strverscmp</code> is much more cooperative:</>} /></p>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground mb-4">
            <li><T fr={<>
              Retourne <strong>0</strong> si les chaînes sont égales
            </>} en={<>Returns <strong>0</strong> if the strings are equal</>} /></li>
            <li><T fr={<>
              Retourne <strong>non-zero</strong> sinon
            </>} en={<>Returns <strong>non-zero</strong> otherwise</>} /></li>
            <li><T fr={<>
              Résultat proprement dans{" "}
              <code className="rounded bg-muted px-1">eax</code>, sans
              optimisations exotiques
            </>} en={<>The result lands cleanly in{" "} <code className="rounded bg-muted px-1">eax</code>, with no exotic optimisations</>} /></li>
          </ul>
          <p className="text-muted-foreground"><T fr={<>
            Exactement ce qu&apos;il faut pour alimenter le gadget conditionnel.
          </>} en={<>Exactly what we need to feed the conditional gadget.</>} /></p>
        </section>

        {/* 7. Chaîne ROP */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Shield className="size-5 text-primary" />
            7. La chaîne ROP complète
          </>} en={<><Shield className="size-5 text-primary" /> 7. The full ROP chain</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Chaque tentative de caractère envoie un payload complet qui fait
            tout ça d&apos;un coup. C&apos;est une seule ROP chain assez longue,
            mais chaque étape est logique :
          </>} en={<>Each character attempt sends a full payload that does all of this in one go. It&apos;s a single, fairly long ROP chain, but every step makes sense:</>} /></p>
          <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground mb-4">
            <li><T fr={<>
              <strong>Préparer la GOT</strong> : écrire l&apos;adresse de{" "}
              <code className="rounded bg-muted px-1">{"syscall()"}</code>{" "}
              dans{" "}
              <code className="rounded bg-muted px-1">EXIT_GOT</code> et celle
              de{" "}
              <code className="rounded bg-muted px-1">{"__strverscmp()"}</code>{" "}
              dans{" "}
              <code className="rounded bg-muted px-1">PRINTF_GOT</code>.
              On détourne des entrées GOT existantes pour y stocker nos pointeurs.
            </>} en={<><strong>Prepare the GOT</strong>: write the address of{" "} <code className="rounded bg-muted px-1">{"syscall()"}</code>{" "} into{" "} <code className="rounded bg-muted px-1">EXIT_GOT</code> and the address of{" "} <code className="rounded bg-muted px-1">{"__strverscmp()"}</code>{" "} into{" "} <code className="rounded bg-muted px-1">PRINTF_GOT</code>. We hijack existing GOT entries to store our pointers.</>} /></li>
            <li><T fr={<>
              <strong>Écrire le chemin</strong> :{" "}
              <code className="rounded bg-muted px-1">/home/pwn/flag</code>{" "}
              dans la section{" "}
              <code className="rounded bg-muted px-1">.data</code> du binaire.
            </>} en={<><strong>Write the path</strong>:{" "} <code className="rounded bg-muted px-1">/home/pwn/flag</code>{" "} into the binary&apos;s{" "} <code className="rounded bg-muted px-1">.data</code> section.</>} /></li>
            <li><T fr={<>
              <strong>Ouvrir le flag</strong> :{" "}
              <code className="rounded bg-muted px-1">
                {"syscall(SYS_open, path, 0)"}
              </code>
              . Le fd retourné sera 3.
            </>} en={<><strong>Open the flag</strong>:{" "} <code className="rounded bg-muted px-1"> {"syscall(SYS_open, path, 0)"} </code> . The returned fd will be 3.</>} /></li>
            <li><T fr={<>
              <strong>Avancer dans le fichier</strong> : consommer{" "}
              <code className="rounded bg-muted px-1">index</code> octets avec{" "}
              <code className="rounded bg-muted px-1">{"read(3, ...)"}</code>{" "}
              pour se positionner sur le caractère qu&apos;on veut tester.
            </>} en={<><strong>Move through the file</strong>: consume{" "} <code className="rounded bg-muted px-1">index</code> bytes with{" "} <code className="rounded bg-muted px-1">{"read(3, ...)"}</code>{" "} to land on the character we want to test.</>} /></li>
            <li><T fr={<>
              <strong>Lire le caractère cible</strong> : lire 1 octet du flag
              dans{" "}
              <code className="rounded bg-muted px-1">EXIT_GOT</code>{" "}
              (préalablement remis à zéro).
            </>} en={<><strong>Read the target character</strong>: read 1 byte of the flag into{" "} <code className="rounded bg-muted px-1">EXIT_GOT</code>{" "} (zeroed beforehand).</>} /></li>
            <li><T fr={<>
              <strong>Écrire le candidat</strong> : lire l&apos;octet deviné
              depuis stdin dans{" "}
              <code className="rounded bg-muted px-1">DUMMY</code>.
            </>} en={<><strong>Write the candidate</strong>: read the guessed byte from stdin into{" "} <code className="rounded bg-muted px-1">DUMMY</code>.</>} /></li>
            <li><T fr={<>
              <strong>Comparer</strong> :{" "}
              <code className="rounded bg-muted px-1">
                {"__strverscmp(EXIT_GOT, DUMMY)"}
              </code>
            </>} en={<><strong>Compare</strong>:{" "} <code className="rounded bg-muted px-1"> {"__strverscmp(EXIT_GOT, DUMMY)"} </code></>} /></li>
            <li><T fr={<>
              <strong>Oracle</strong> : le gadget conditionnel fait le reste.
            </>} en={<><strong>Oracle</strong>: the conditional gadget does the rest.</>} /></li>
          </ol>
          <InfoBox><T fr={<>
            <strong>timeout</strong> = le caractère deviné est le bon.{" "}
            <strong>crash / EOF</strong> = mauvais caractère, on passe au
            suivant.
          </>} en={<><strong>timeout</strong> = the guessed character is right.{" "} <strong>crash / EOF</strong> = wrong character, move on to the next one.</>} /></InfoBox>
        </section>

        {/* 8. Bruit réseau */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Zap className="size-5 text-primary" />
            8. Le cauchemar du bruit réseau
          </>} en={<><Zap className="size-5 text-primary" /> 8. The network noise nightmare</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            En théorie, l&apos;oracle est binaire : timeout ou crash. En
            pratique, le remote était instable, surtout vers la fin du CTF.
            Des connexions qui timeout alors qu&apos;elles n&apos;auraient pas
            dû, des crashs aléatoires sur le bon caractère... bref, du bruit.
          </>} en={<>In theory, the oracle is binary: timeout or crash. In practice, the remote was unstable, especially towards the end of the CTF. Connections timing out when they shouldn&apos;t have, random crashes on the right character... in short, noise.</>} /></p>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Pour stabiliser l&apos;extraction, j&apos;ai dû ajouter pas mal de
            logique autour de l&apos;oracle brut :
          </>} en={<>To make the extraction reliable, I had to add quite a bit of logic around the raw oracle:</>} /></p>
          <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground mb-4">
            <li><T fr={<>
              Un <strong>prefilter</strong> pour éliminer rapidement les
              caractères impossibles
            </>} en={<>A <strong>prefilter</strong> to quickly rule out impossible characters</>} /></li>
            <li><T fr={<>
              Plusieurs <strong>tours de vérification</strong> par caractère
            </>} en={<>Several <strong>verification rounds</strong> per character</>} /></li>
            <li><T fr={<>
              Des <strong>seuils de majorité</strong> : un caractère n&apos;est
              accepté que s&apos;il passe une majorité des tentatives
            </>} en={<><strong>Majority thresholds</strong>: a character is only accepted if it passes a majority of the attempts</>} /></li>
            <li><T fr={<>
              Des <strong>tests de suffixe</strong> pour les derniers octets,
              plus sujets aux erreurs
            </>} en={<><strong>Suffix tests</strong> for the last bytes, which are more error-prone</>} /></li>
            <li><T fr={<>
              Un <strong>test d&apos;EOF</strong> pour détecter la fin du flag
            </>} en={<>An <strong>EOF test</strong> to detect the end of the flag</>} /></li>
          </ul>
          <InfoBox><T fr={<>
            Un détail qui m&apos;a fait perdre du temps : le fichier flag se
            termine par un{" "}
            <code className="rounded bg-muted px-1">{`\\n`}</code>. Le vrai
            flag s&apos;arrête juste avant. Si on ne le sait pas, on cherche un
            caractère fantôme.
          </>} en={<>One detail that cost me time: the flag file ends with a{" "} <code className="rounded bg-muted px-1">{`\\n`}</code>. The real flag stops just before it. If you don&apos;t know that, you go looking for a ghost character.</>} /></InfoBox>
        </section>

        {/* 9. Conclusion */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Terminal className="size-5 text-primary" />
            9. Conclusion
          </>} en={<><Terminal className="size-5 text-primary" /> 9. Conclusion</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Ce challenge m&apos;a beaucoup plu parce qu&apos;il force à sortir
            des sentiers battus. On a toutes les primitives classiques (leak,
            overflow, ROP) mais l&apos;absence de{" "}
            <code className="rounded bg-muted px-1">write</code> rend la
            dernière étape non triviale.
          </>} en={<>I really liked this challenge because it forces you off the beaten track. You have all the classic primitives (leak, overflow, ROP), but the lack of{" "} <code className="rounded bg-muted px-1">write</code> makes the last step non-trivial.</>} /></p>
          <p className="text-muted-foreground mb-3"><T fr={<>
            La solution repose sur une idée simple : si tu ne peux pas parler,
            fais du bruit. En l&apos;occurrence, la différence entre un
            programme qui vit et un programme qui meurt suffit à transmettre
            de l&apos;information, un bit à la fois.
          </>} en={<>The solution rests on a simple idea: if you can&apos;t talk, make noise. Here, the difference between a program that lives and a program that dies is enough to carry information, one bit at a time.</>} /></p>
          <p className="text-muted-foreground mb-4"><T fr={<>
            Les briques techniques ({" "}
            <code className="rounded bg-muted px-1">open</code>,{" "}
            <code className="rounded bg-muted px-1">read</code>,{" "}
            <code className="rounded bg-muted px-1">__strverscmp</code>,{" "}
            <code className="rounded bg-muted px-1">ret2csu</code>) ne sont
            que de la plomberie. Le vrai saut, c&apos;est le passage mental
            de &quot;je dois afficher le flag&quot; à &quot;je dois{" "}
            <em>deviner</em> le flag&quot;.
          </>} en={<>The technical pieces ({" "} <code className="rounded bg-muted px-1">open</code>,{" "} <code className="rounded bg-muted px-1">read</code>,{" "} <code className="rounded bg-muted px-1">__strverscmp</code>,{" "} <code className="rounded bg-muted px-1">ret2csu</code>) are just plumbing. The real leap is the mental switch from &quot;I have to print the flag&quot; to &quot;I have to{" "} <em>guess</em> the flag&quot;.</>} /></p>
          <div className="rounded-lg border border-primary/20 bg-primary/5 p-6">
            <p className="font-mono text-sm text-primary font-semibold mb-2"><T fr={<>
              Flag final
            </>} en={<>Final flag</>} /></p>
            <CodeBlock>
{`INS{No_wr1te!?_n0_Str3ss_g4dGet_3verywh3re!}`}
            </CodeBlock>
          </div>
        </section>
      </article>
    </div>
  );
}
