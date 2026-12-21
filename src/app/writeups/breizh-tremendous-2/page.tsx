import { Lock, Binary, Zap, Shield, Heart, Key } from "lucide-react";
import { RevealFlagBlock } from "@/components/RevealFlag";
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

export const metadata = {
  title: "Tremendous 2 - BreizhCTF 2026 | 0xbbuddha",
  description:
    "Writeup Tremendous 2 (BreizhCTF 2026, Crypto) : RSA textbook parity oracle, dichotomie sur 1024 bits pour retrouver le mot de passe admin et obtenir le flag.",
};

export default function WriteupTremendous2Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <PageHeader
        eyebrow="Writeup"
        title="Tremendous 2 - BreizhCTF 2026"
        description={<T fr="Une appli Flask avec RSA textbook et une route /api/verify qui répond Bâbord ou Tribord selon la parité du déchiffré. Un oracle de parité classique : 1024 requêtes, une dichotomie, et le mot de passe admin tombe en clair." en="A Flask app with textbook RSA and an /api/verify route that answers Bâbord or Tribord depending on the parity of the decrypted value. A classic parity oracle: 1024 requests, a binary search, and the admin password falls out in cleartext." />}
        breadcrumbs={[
          { label: "README", href: "/" },
          { label: "Writeups", href: "/writeups" },
          { label: "Tremendous 2" },
        ]}
        stats={[
          { label: "CTF", value: "BreizhCTF 2026" },
          { label: <T fr="Catégorie" en="Category" />, value: "Crypto" },
          { label: "Date", value: "2026-05-22" },
        ]}
      />

      <article className="mt-8 space-y-12">

        <section className="rounded-lg border border-primary/20 bg-primary/5 p-6">
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Heart className="size-5 text-primary" />
            Contexte
          </>} en={<><Heart className="size-5 text-primary" /> Context</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Le flavour text du challenge continue la saga des personnages mégalomanes. Bref,
            j&apos;ai ouvert le code Flask et j&apos;ai cherché la route intéressante. En une minute,
            j&apos;avais trouvé <code className="rounded bg-muted px-1">/api/verify</code> qui
            déchiffre n&apos;importe quel ciphertext soumis et répond juste avec la parité du
            résultat. C&apos;est un RSA parity oracle - j&apos;avais déjà vu ce pattern, j&apos;ai
            su immédiatement comment y répondre.
          </>} en={<>The challenge&apos;s flavour text carries on the saga of megalomaniac characters. Anyway, I opened the Flask code and looked for the interesting route. Within a minute I had found <code className="rounded bg-muted px-1">/api/verify</code>, which decrypts any ciphertext you submit and only answers with the parity of the result. That&apos;s an RSA parity oracle: I had seen the pattern before and knew right away how to deal with it.</>} /></p>
          <p className="text-muted-foreground"><T fr={<>
            L&apos;objectif était clair : le cookie de session admin est le ciphertext RSA du mot
            de passe. Sans clé privée, j&apos;allais l&apos;inverser bit par bit en exploitant la
            malléabilité multiplicative de RSA.
          </>} en={<>The goal was clear: the admin session cookie is the RSA ciphertext of the password. Without the private key, I was going to invert it bit by bit by abusing RSA&apos;s multiplicative malleability.</>} /></p>
        </section>

        <section className="rounded-lg border border-primary/20 bg-primary/5 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="size-5 text-primary" />
            <span className="font-mono text-sm font-semibold text-primary">Flag</span>
          </div>
          <RevealFlagBlock title="Flag">
{`BZHCTF{they_stole_my_beautiful_cookie_very_sad}`}
          </RevealFlagBlock>
        </section>

        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Lock className="size-5 text-primary" />
            1. La vulnérabilité
          </>} en={<><Lock className="size-5 text-primary" /> 1. The vulnerability</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            L&apos;application expose trois routes. Les deux qui m&apos;intéressent :
          </>} en={<>The application exposes three routes. The two I care about:</>} /></p>
          <CodeBlock title={<T fr="app.py (routes clés)" en="app.py (key routes)" />}>
{`# GET /  -> renvoie la clé publique (N, E)
# POST /api/verify -> oracle de parité
# POST /login -> compare le password avec le cookie admin

@app.route('/api/verify', methods=['POST'])
def verify():
    ticket = int(request.json['ticket'], 16)
    m = pow(ticket, D, N)   # déchiffrement RSA
    if m % 2 == 0:
        return jsonify({"side": "Bâbord"})   # pair
    else:
        return jsonify({"side": "Tribord"})  # impair`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Et dans <code className="rounded bg-muted px-1">intercepted_data.json</code>, j&apos;ai
            la clé publique <code className="rounded bg-muted px-1">(N, E)</code> et le cookie de
            session admin, qui est exactement{" "}
            <code className="rounded bg-muted px-1">C_ADMIN = password_admin^E mod N</code>.
          </>} en={<>And in <code className="rounded bg-muted px-1">intercepted_data.json</code>, I have the public key <code className="rounded bg-muted px-1">(N, E)</code> and the admin session cookie, which is exactly{" "} <code className="rounded bg-muted px-1">C_ADMIN = password_admin^E mod N</code>.</>} /></p>
          <InfoBox><T fr={<>
            La faille est double : RSA textbook (pas de padding) + oracle qui déchiffre des
            ciphertexts arbitraires. Les deux conditions réunies permettent la malléabilité
            multiplicative : si je multiplie un ciphertext par{" "}
            <code className="rounded bg-muted px-1">2^E mod N</code>, son déchiffré est multiplié par 2.
          </>} en={<>The flaw is twofold: textbook RSA (no padding) + an oracle that decrypts arbitrary ciphertexts. Together they allow multiplicative malleability: if I multiply a ciphertext by{" "} <code className="rounded bg-muted px-1">2^E mod N</code>, its plaintext gets multiplied by 2.</>} /></InfoBox>
        </section>

        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Binary className="size-5 text-primary" />
            2. L&apos;attaque : dichotomie par parité
          </>} en={<><Binary className="size-5 text-primary" /> 2. The attack: binary search on parity</>} /></h2>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Le principe est simple. Je veux retrouver{" "}
            <code className="rounded bg-muted px-1">m = C_ADMIN^D mod N</code> sans connaître D.
          </>} en={<>The idea is simple. I want to recover{" "} <code className="rounded bg-muted px-1">m = C_ADMIN^D mod N</code> without knowing D.</>} /></p>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Je précalcule <code className="rounded bg-muted px-1">f = 2^E mod N</code>, le
            chiffrement de 2. En multipliant le ciphertext par f, son déchiffré est doublé :
          </>} en={<>I precompute <code className="rounded bg-muted px-1">f = 2^E mod N</code>, the encryption of 2. Multiplying the ciphertext by f doubles its plaintext:</>} /></p>
          <CodeBlock title={<T fr="Propriété de malléabilité" en="Malleability property" />}>
{`c' = c * f mod N
   = c * 2^E mod N

=> dec(c') = 2m mod N`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            La parité de <code className="rounded bg-muted px-1">2m mod N</code> me dit
            exactement si une réduction modulo N a eu lieu :
          </>} en={<>The parity of <code className="rounded bg-muted px-1">2m mod N</code> tells me exactly whether a reduction modulo N happened:</>} /></p>
          <CodeBlock title={<T fr="La clé de l'attaque" en="The key to the attack" />}>
{`2m mod N est pair   <=>  2m < N  <=>  m < N/2
2m mod N est impair <=>  2m >= N <=>  m >= N/2`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            Un seul appel à l&apos;oracle localise m dans la première ou la seconde moitié de{" "}
            <code className="rounded bg-muted px-1">[0, N)</code>. En itérant - multiplier par
            f, interroger, bissecter l&apos;intervalle - je divise l&apos;incertitude par 2 à
            chaque étape. Après <strong>1024 itérations</strong> (taille de N en bits),
            l&apos;intervalle se réduit à un seul entier.
          </>} en={<>A single oracle call places m in the first or second half of{" "} <code className="rounded bg-muted px-1">[0, N)</code>. By iterating (multiply by f, query, halve the interval), I cut the uncertainty in two at every step. After <strong>1024 iterations</strong> (the size of N in bits), the interval shrinks to a single integer.</>} /></p>
          <CodeBlock title="Dichotomie (pseudo-code)">
{`lo, hi, c = 0, N, C_ADMIN
f = pow(2, E, N)

for i in range(N.bit_length()):
    c = c * f % N          # plaintext sous-jacent devient 2^i * m mod N
    mid = (lo + hi) // 2
    if oracle(c) == "Tribord":  # impair -> réduction -> m dans moitié haute
        lo = mid
    else:                        # pair -> pas de réduction -> moitié basse
        hi = mid

# hi ~= m, à quelques unités près (erreur d'arrondi)`}
          </CodeBlock>
          <p className="text-muted-foreground mb-3"><T fr={<>
            La division entière accumule une petite erreur. Je la corrige en cherchant le delta
            dans <code className="rounded bg-muted px-1">[-20, 20]</code> tel que{" "}
            <code className="rounded bg-muted px-1">(hi + delta)^E mod N == C_ADMIN</code>.
          </>} en={<>Integer division builds up a small error. I fix it by looking for the delta in <code className="rounded bg-muted px-1">[-20, 20]</code> such that{" "} <code className="rounded bg-muted px-1">(hi + delta)^E mod N == C_ADMIN</code>.</>} /></p>
        </section>

        <section>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xl font-semibold"><T fr={<>
            <Key className="size-5 text-primary" />
            3. Le script
          </>} en={<><Key className="size-5 text-primary" /> 3. The script</>} /></h2>
          <CodeBlock title="solve.py">
{`import requests

N = int("101646000634959031725154661405870010409950962209123707678659882164972350237169"
        "157460692866950983884429112344771015131810052770764800456306492306639149157441"
        "470846099674367755641503480298049066020742710941063942126524254881782107742673"
        "295652252565294818485128043958428858647298411408258740535747623355015124347")
E = 65537
C_ADMIN = int(
    "5e6caa0607af838358f9bb85f60c3caad6fd16733332dfa536860d026d3177e2d"
    "2093d464bae448d297bf70361709c2626a051b62f57af79375ac25ae4e7c18fb1"
    "46445ad53e2ed5eee155cc56f098c9442a1576cdcc592dbd03013031ad4d27a97"
    "9f307266852066e1d7faf760988a6c70c1eb3442ed918ae5379176c7e7b01",
    16,
)
URL = "https://tremendous2-babord-tribord-requins-140.chall.ctf.bzh"

def oracle(c: int) -> int:
    resp = requests.post(f"{URL}/api/verify", json={"ticket": hex(c)}, timeout=15)
    return 0 if resp.json()["side"] == "Bâbord" else 1

f = pow(2, E, N)
lo, hi, c = 0, N, C_ADMIN

for _ in range(N.bit_length()):
    c = c * f % N
    mid = (lo + hi) // 2
    if oracle(c) == 1:
        lo = mid
    else:
        hi = mid

# Correction de l'arrondi
m = hi
for delta in range(-20, 21):
    if pow(m + delta, E, N) == C_ADMIN:
        m = m + delta
        break

password = m.to_bytes((m.bit_length() + 7) // 8, "big").decode()
print(f"Mot de passe : {password}")

resp = requests.post(f"{URL}/login", data={"password": password})
print(resp.text)`}
          </CodeBlock>
          <CodeBlock title={<T fr="Exécution (~65 secondes, 1024 requêtes)" en="Run (~65 seconds, 1024 requests)" />} result>
{`Mot de passe : auF2kxrHYK5VYYKe

BZHCTF{they_stole_my_beautiful_cookie_very_sad}`}
          </CodeBlock>
        </section>

        <section className="rounded-lg border border-border bg-card p-6">
          <h2 className="mb-3 font-mono font-semibold text-primary"><T fr={<>
            <Shield className="size-4 text-primary inline mr-2" />
            Ce que j&apos;en retiens
          </>} en={<><Shield className="size-4 text-primary inline mr-2" /> What I take away from it</>} /></h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><T fr={<>
              <strong>RSA textbook = malléabilité.</strong> Sans padding OAEP, la relation
              multiplicative <code className="rounded bg-muted px-1">enc(a) * enc(b) = enc(a*b)</code>{" "}
              tient. C&apos;est ça qui rend toute la dichotomie possible.
            </>} en={<><strong>Textbook RSA = malleability.</strong> Without OAEP padding, the multiplicative relation <code className="rounded bg-muted px-1">enc(a) * enc(b) = enc(a*b)</code>{" "} holds. That&apos;s what makes the whole binary search possible.</>} /></li>
            <li><T fr={<>
              <strong>Un seul bit suffit.</strong> La parité du déchiffré semble une information
              minime, mais répété 1024 fois avec les bonnes multiplications, c&apos;est suffisant
              pour retrouver n&apos;importe quel plaintext dans{" "}
              <code className="rounded bg-muted px-1">[0, N)</code>.
            </>} en={<><strong>One bit is enough.</strong> The parity of the plaintext looks like almost nothing, but repeated 1024 times with the right multiplications, it&apos;s enough to recover any plaintext in{" "} <code className="rounded bg-muted px-1">[0, N)</code>.</>} /></li>
            <li><T fr={<>
              <strong>La correction du delta est nécessaire.</strong> Les divisions entières
              dans la dichotomie accumulent une erreur. Sans la vérification finale, on tombe
              à quelques unités près de la bonne valeur.
            </>} en={<><strong>The delta correction is needed.</strong> The integer divisions in the binary search add up to an error. Without the final check, you land a few units away from the right value.</>} /></li>
          </ul>
        </section>

      </article>
    </div>
  );
}
