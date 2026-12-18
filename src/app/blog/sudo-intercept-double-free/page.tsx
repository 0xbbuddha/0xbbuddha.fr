"use client";

import {
  Heart,
  Layers,
  Skull,
  Server,
  Bug,
  Zap,
  Wrench,
  Clock,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

function CodeBlock({
  children,
  title,
  result,
}: {
  children: string;
  title?: string;
  result?: boolean;
}) {
  const label = result ? "Output" : title;
  return (
    <div className="my-4">
      {label && (
        <p className={`mb-1 text-xs font-mono ${result ? "text-primary" : "text-muted-foreground"}`}>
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

function C({ children }: { children: React.ReactNode }) {
  return <code className="rounded bg-muted px-1">{children}</code>;
}

export default function ArticleSudoInterceptDoubleFreePage() {
  return (
    <div lang="en" className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <PageHeader
        eyebrow="Article - Vulnerability Research"
        title="CVE-2026-155025: freed twice in sudo's intercept mode"
        description="A pointer that two pieces of code both think they own, a command that hangs up too early, and sudo's root front end frees the same memory twice. How a memory-leak fix from 2023 quietly turned into a use-after-free."
        breadcrumbs={[
          { label: "README", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: "CVE-2026-155025 - sudo intercept" },
        ]}
        stats={[
          { label: "Category", value: "Vulnerability Research" },
          { label: "Tags", value: "sudo · intercept · C · CVE · double free" },
          { label: "Date", value: "2026-12-16" },
        ]}
      />

      <article className="mt-8 space-y-12">

        {/* Intro */}
        <section className="rounded-lg border border-primary/20 bg-primary/5 p-6">
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold">
            <Heart className="size-5 text-primary" />
            Freed twice
          </h2>
          <p className="text-muted-foreground mb-3">
            This bug is in the sudo binary itself, the setuid root one that runs every time you
            type <C>sudo</C>.
          </p>
          <p className="text-muted-foreground mb-3">
            Memory gets freed once, then read and freed again: a use-after-free followed by a
            double free, in a root process, and the command sudo just launched decides when it
            happens. I never got more than a crash out of it, and I&apos;ll explain why. How it got
            there is the interesting part: a small, sensible fix from 2023 that created a bug in a
            code path nobody was looking at.
          </p>
          <p className="text-muted-foreground">
            It&apos;s <strong className="text-foreground">CVE-2026-155025</strong>. No root shell at
            the end, so don&apos;t get your hopes up.
          </p>
        </section>

        {/* Contents */}
        <section className="rounded-lg border border-border bg-card p-6">
          <h2 className="mb-3 font-mono text-sm font-semibold text-primary tracking-wide">
            Contents
          </h2>
          <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground font-mono">
            <li>What intercept mode does</li>
            <li>One closure, two owners</li>
            <li>The bug: freed, then cleaned up again</li>
            <li>Triggering it</li>
            <li>Can you do more than crash it?</li>
            <li>The fix</li>
            <li>Timeline</li>
          </ol>
        </section>

        {/* 1 */}
        <section>
          <h2 className="mb-6 flex items-center gap-2 font-mono text-xl font-semibold">
            <Server className="size-5 text-primary" />
            1. What intercept mode does
          </h2>
          <p className="text-muted-foreground mb-3">
            By default, sudo checks the command you ask for, runs it, and that&apos;s it. If that
            command starts other programs (a shell running a script, <C>make</C> calling the
            compiler…), sudo never sees them.
          </p>
          <p className="text-muted-foreground mb-3">
            Since 1.9.8, two options change that. <C>log_subcmds</C> logs every program the command
            runs, and the <C>INTERCEPT</C> tag goes further: each of those programs has to be
            allowed by sudoers too. sudo has two ways of doing this:
          </p>
          <ul className="list-none space-y-1.5 text-sm text-muted-foreground font-mono ml-2 mb-3">
            <li>
              - <span className="text-primary">dso</span> :: sudo preloads a small library,{" "}
              <C>sudo_intercept.so</C>, into the command. It hooks <C>execve()</C> and asks the
              front end for permission over a socket whose number is in{" "}
              <C>SUDO_INTERCEPT_FD</C>.
            </li>
            <li>
              - <span className="text-primary">trace</span> :: sudo watches the command with{" "}
              <C>ptrace</C> and seccomp, and stops it on every <C>execve()</C>. Linux only.
            </li>
          </ul>
          <InfoBox>
            On Linux, <C>trace</C> is the default when it is available, so you have to set{" "}
            <C>intercept_type=dso</C> yourself to use the library. On FreeBSD and the other
            systems, there is no ptrace back end:{" "}
            <strong className="text-foreground">dso is the only option</strong>, and it is what
            you get as soon as you turn on <C>log_subcmds</C> or <C>INTERCEPT</C>.
          </InfoBox>
        </section>

        {/* 2 */}
        <section>
          <h2 className="mb-6 flex items-center gap-2 font-mono text-xl font-semibold">
            <Layers className="size-5 text-primary" />
            2. One closure, two owners
          </h2>
          <p className="text-muted-foreground mb-3">
            Both back ends keep the state of a conversation in a{" "}
            <C>struct intercept_closure</C>: the socket, a read buffer, the command being checked,
            its arguments and environment. The first one is created by <C>intercept_setup()</C>,
            and the exec code stores it in <C>ec-&gt;intercept</C>:
          </p>
          <CodeBlock title="src/exec_pty.c (same thing in exec_nopty.c)">
{`ec->intercept = intercept_setup(intercept_sv[0], ec->evbase, details);`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3">
            In dso mode, the event loop also drives that closure. Once the library says hello, a
            pointer to it is stored in a global, <C>accept_closure</C>. And if anything goes
            wrong on the socket, <C>intercept_cb()</C> closes the connection and frees the
            closure:
          </p>
          <CodeBlock title="src/exec_intercept.c - intercept_cb()">
{`if (!success)
    intercept_connection_close(closure);   /* closes the fd, resets, free(closure) */`}
          </CodeBlock>
          <p className="text-muted-foreground">
            <C>ec-&gt;intercept</C> isn&apos;t updated. Todd explained it in his reply: before the
            ptrace code, the closure was private to the intercept code, and{" "}
            <C>accept_closure</C> was the only place it was stored. The ptrace work added a second
            pointer to the same object, and the code that frees it only knows about the first.
          </p>
        </section>

        {/* 3 */}
        <section>
          <h2 className="mb-6 flex items-center gap-2 font-mono text-xl font-semibold">
            <Bug className="size-5 text-primary" />
            3. The bug: freed, then cleaned up again
          </h2>
          <p className="text-muted-foreground mb-3">
            When the command finishes, sudo tears everything down with{" "}
            <C>intercept_cleanup()</C>. Here it is before the fix:
          </p>
          <CodeBlock title="src/exec_intercept.c - intercept_cleanup(), before the fix">
{`if (accept_closure != NULL) {
    /* DSO-based intercept. */
    intercept_connection_close(accept_closure);
    accept_closure = NULL;
} else if (ec->intercept != NULL) {
    /* ptrace-based intercept. */
    intercept_closure_reset(ec->intercept);
    free(ec->intercept);
    ec->intercept = NULL;
}`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3">
            Read the two comments, then look at the conditions. The code doesn&apos;t check which
            back end is in use. It guesses: if <C>accept_closure</C> is set, it must be dso;
            otherwise, if <C>ec-&gt;intercept</C> is set, it must be ptrace.
          </p>
          <p className="text-muted-foreground mb-3">
            Now picture dso mode where the very first exchange fails, before the hello is done.
            The closure was freed by <C>intercept_connection_close()</C>.{" "}
            <C>accept_closure</C> was never set, since we never got that far. But{" "}
            <C>ec-&gt;intercept</C> still points to the freed memory. So the guess goes wrong,
            and sudo runs the ptrace branch:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-muted-foreground mb-4">
            <li>
              <C>intercept_closure_reset()</C> reads the fields of a closure that was already
              freed (<C>buf</C>, <C>command</C>, <C>run_argv</C>, <C>run_envp</C>,{" "}
              <C>listen_sock</C>), frees what they point to and closes the socket:{" "}
              <strong className="text-foreground">use-after-free</strong>.
            </li>
            <li>
              <C>free(ec-&gt;intercept)</C> frees the closure a second time:{" "}
              <strong className="text-foreground">double free</strong>.
            </li>
          </ol>
          <p className="text-muted-foreground mb-3">
            That branch was added in March 2023 by <C>c61306e58</C>, &quot;Plug a memory leak with
            ptrace-based intercept&quot;, which shipped in 1.9.14. The ptrace closure was never
            freed, so the commit frees it at the end, which is a fair fix. It just didn&apos;t
            account for <C>ec-&gt;intercept</C> also holding a dso closure that might already be
            gone.
          </p>
        </section>

        {/* 4 */}
        <section>
          <h2 className="mb-6 flex items-center gap-2 font-mono text-xl font-semibold">
            <Zap className="size-5 text-primary" />
            4. Triggering it
          </h2>
          <p className="text-muted-foreground mb-3">
            All it takes is for the first exchange to fail. I found two easy ways.
          </p>
          <p className="text-muted-foreground mb-3">
            <strong className="text-foreground">A static binary.</strong> A statically linked
            program never loads <C>sudo_intercept.so</C>, so it never says hello. When it exits,
            the front end reads EOF on the socket, the first exchange fails, and the closure is
            freed. Any static binary allowed by a rule will do, even a harmless one:
          </p>
          <CodeBlock title="sudoers">
{`Defaults log_subcmds, intercept_type=dso     # just log_subcmds on FreeBSD
testuser ALL=(root) NOPASSWD: /usr/local/bin/staticprog`}
          </CodeBlock>
          <CodeBlock result>
{`$ sudo /usr/local/bin/staticprog
static ran
free(): double free detected in tcache 2
Aborted (core dumped)`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3">
            <strong className="text-foreground">A command that talks too early.</strong> The
            command can also write garbage on <C>SUDO_INTERCEPT_FD</C>. Four bytes of{" "}
            <C>0xff</C> are enough: the front end reads them as a message length of 4 GB, refuses
            it, and frees the closure right away. The interesting part is that the command keeps
            running, and it doesn&apos;t have to be root:
          </p>
          <CodeBlock title="sudoers">
{`Defaults log_subcmds, intercept_type=dso
testuser ALL=(bob) NOPASSWD: /usr/local/bin/earlyfree`}
          </CodeBlock>
          <CodeBlock result>
{`$ sudo -u bob /usr/local/bin/earlyfree
sudo: client request too large: 4294967295
child exiting
free(): double free detected in tcache 2
Aborted (core dumped)`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3">
            So a process running as <C>bob</C> decides when a <C>free()</C> happens inside the
            root front end, and the dangling pointer stays there until the command exits. When I
            first saw that, I thought I had something much bigger.
          </p>
          <p className="text-muted-foreground">
            On Linux, glibc spots the second <C>free()</C> and kills the process. That costs you
            the real exit status (sudo returns 134), and with <C>log_exit_status</C> the{" "}
            <C>EXIT=</C> line never makes it to the logs. On FreeBSD, jemalloc doesn&apos;t
            complain: everything looks fine and exits with 0. Turn on jemalloc&apos;s junk
            filling and the cleanup pass reads garbage pointers out of the freed closure and
            segfaults, so it really does read freed memory.
          </p>
        </section>

        {/* 5 */}
        <section>
          <h2 className="mb-6 flex items-center gap-2 font-mono text-xl font-semibold">
            <Skull className="size-5 text-primary" />
            5. Can you do more than crash it?
          </h2>
          <p className="text-muted-foreground mb-3">
            I spent most of my time on this question. For a use-after-free to become
            something nastier, the freed memory has to be handed out again, between the first
            free and the cleanup, to an allocation whose content you control. Then the cleanup
            would free pointers you chose.
          </p>
          <p className="text-muted-foreground mb-3">
            The closure is 192 bytes. I watched every allocation in the front end between the
            two frees, under gdb on Linux and with DTrace on FreeBSD, in every setup I could think
            of: plain <C>log_subcmds</C>, I/O logging, <C>use_pty</C>, compressed logs, a remote
            log server. The result was always the same: the freed chunk is never reused. The
            front end mostly sits waiting for the command, and nothing it allocates in the
            meantime is the right size with content the command controls.
          </p>
          <p className="text-muted-foreground mb-3">
            And since nobody reuses the memory, the fields the cleanup reads are the ones the
            first reset already cleared (<C>NULL</C>, <C>-1</C>). The second reset does nothing,
            and the second <C>free()</C> is caught by glibc. On Linux, you get a clean crash, not
            controlled corruption.
          </p>
          <InfoBox>
            So: a real memory-safety bug in a setuid root process, reachable with a default config
            on FreeBSD as soon as you log subcommands. What I could actually show is a crash and a
            lost exit record. I didn&apos;t find a path to code execution, which doesn&apos;t mean
            there isn&apos;t one.
          </InfoBox>
        </section>

        {/* 6 */}
        <section>
          <h2 className="mb-6 flex items-center gap-2 font-mono text-xl font-semibold">
            <Wrench className="size-5 text-primary" />
            6. The fix
          </h2>
          <p className="text-muted-foreground mb-3">
            In my report, I suggested checking the back end in the cleanup. Todd went for what he
            called the belt-and-suspenders approach, and fixed it in three places at once:
          </p>
          <CodeBlock title="508b5673d - intercept_cleanup(), after the fix">
{`if (ISSET(ec->details->flags, CD_USE_PTRACE)) {
    /* ptrace-based intercept. */
    if (ec->intercept != NULL) {
        intercept_closure_reset(ec->intercept);
        free(ec->intercept);
    }
} else {
    /* DSO-based intercept. */
    if (accept_closure != NULL) {
        intercept_connection_close(accept_closure);
        accept_closure = NULL;
    }
}
ec->intercept = NULL;`}
          </CodeBlock>
          <ul className="list-none space-y-1.5 text-sm text-muted-foreground font-mono ml-2 mb-4">
            <li>- the cleanup stops guessing and checks which back end is actually running;</li>
            <li>- ec-&gt;intercept is always cleared, whatever happens;</li>
            <li>- intercept_connection_close() clears accept_closure when it frees that closure.</li>
          </ul>
          <CodeBlock title="508b5673d - intercept_connection_close()">
{`    intercept_closure_reset(closure);
+   if (closure == accept_closure)
+       accept_closure = NULL;
    free(closure);`}
          </CodeBlock>
          <p className="text-muted-foreground">
            One detail: his first version compared the pointers right after the{" "}
            <C>free()</C>. It works in practice, but in C the value of a freed pointer is
            technically indeterminate, so I suggested moving the check up. His answer: &quot;You
            never know what a modern C compiler might do&quot;. Fair enough. I retested the final
            version in my lab: both triggers exit cleanly, and <C>INTERCEPT</C> is still enforced
            with both dso and trace.
          </p>
        </section>

        {/* 7 */}
        <section>
          <h2 className="mb-6 flex items-center gap-2 font-mono text-xl font-semibold">
            <Clock className="size-5 text-primary" />
            7. Timeline
          </h2>
          <ul className="list-none space-y-1.5 text-sm text-muted-foreground font-mono ml-2 mb-3">
            <li>- <span className="text-primary">Mar 2023</span> :: c61306e58 adds the ptrace cleanup branch (sudo 1.9.14)</li>
            <li>- <span className="text-primary">Dec 14, 2026</span> :: bug found, reproduced on Linux and on a FreeBSD VM</li>
            <li>- <span className="text-primary">Dec 14, 2026</span> :: reported privately to the maintainer, by email</li>
            <li>- <span className="text-primary">Dec 15, 2026</span> :: fix pushed upstream (508b5673d)</li>
            <li>- <span className="text-primary">Dec 16, 2026</span> :: final version retested on my side</li>
            <li>- <span className="text-primary">Dec 17, 2026</span> :: CVE-2026-155025 assigned by VulnCheck</li>
          </ul>
          <p className="text-muted-foreground mb-3">
            Affected versions: 1.9.14 to 1.9.17p2. The VulnCheck advisory says 1.9.9, but the
            faulty branch only showed up in 1.9.14: before that, the cleanup only knew about{" "}
            <C>accept_closure</C>. The fix will ship in the next release.
          </p>
          <p className="text-muted-foreground">
            I didn&apos;t expect this part: Todd told me another researcher had reported something
            similar a bit earlier, and he hadn&apos;t had time to look at it yet. The commit credits
            both of us, Ronny &quot;rnocx&quot; Nordstrand and me, and so does the CVE, which Ronny
            requested. We found it independently, so I suspect this code will get more attention.
          </p>
        </section>

        {/* Credits */}
        <section className="rounded-lg border border-primary/20 bg-primary/5 p-6">
          <h2 className="mb-4 font-mono text-xl font-semibold">Thanks and references</h2>
          <p className="text-muted-foreground mb-4">
            Thanks to <strong className="text-foreground">Todd C. Miller</strong> for the quick
            fix and for letting me write this up, and to Ronny Nordstrand, who found it first.
          </p>
          <div className="space-y-3 text-sm text-muted-foreground">
            <ul className="list-none space-y-1 ml-2 font-mono">
              <li>
                - Advisory ::{" "}
                <a
                  href="https://www.vulncheck.com/advisories/sudo-1.9.9-through-1.9-17p2-double-free-via-dso-based-intercept-cleanup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  VulnCheck - CVE-2026-155025
                </a>
              </li>
              <li>
                - Fix ::{" "}
                <a
                  href="https://github.com/sudo-project/sudo/commit/508b5673d73d3caece10ccc3ab46297e34337763"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  sudo-project/sudo@508b567
                </a>
              </li>
              <li>
                - Origin ::{" "}
                <a
                  href="https://github.com/sudo-project/sudo/commit/c61306e58"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  sudo-project/sudo@c61306e
                </a>
              </li>
            </ul>
          </div>
        </section>

      </article>
    </div>
  );
}
