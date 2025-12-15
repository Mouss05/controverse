import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="/" className="hover:text-primary-foreground transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/argumentation" className="hover:text-primary-foreground transition-colors">
                  Argumentation
                </Link>
              </li>
              <li>
                <Link href="/acteurs" className="hover:text-primary-foreground transition-colors">
                  Acteurs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Ressources</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="/chronologie" className="hover:text-primary-foreground transition-colors">
                  Frise chronologique
                </Link>
              </li>
              <li>
                <Link href="/bibliographie" className="hover:text-primary-foreground transition-colors">
                  Bibliographie
                </Link>
              </li>
              <li>
                <Link href="/article-amue" className="hover:text-primary-foreground transition-colors">
                  Article AMUE
                </Link>
              </li>
              
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">{"Equipe"}</h3>
            <p className="text-sm text-primary-foreground/80">
              NAIM TOUIL Zakaria
              <br />
              HELLI Massyl
              <br />
              BEN MANSOUR Mustafa
              <br />
              DELPRAT Baptiste
              <br />
              SOULARD Lény
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60">
              {""}
            </p>
            <Link
              href="/clause-non-responsabilite"
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
            >
              Clause de non-responsabilité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
