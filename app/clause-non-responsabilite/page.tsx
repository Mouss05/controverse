import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft } from "lucide-react"

export default function ClausePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted/50 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <Link
                href="/"
                className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour à l&apos;accueil
              </Link>
              <Badge variant="secondary" className="mb-4">
                Mentions légales
              </Badge>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
                Clause de non-responsabilité
              </h1>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-8">
                Le site web suivant est un exercice réalisé par des élèves de 3ème année de l’école 
                Polytech Montpellier dans le cadre du cours d’introduction au système d’information du 
                département IG. Ces sites sont le résultat de travail d’étudiants et sont mis en ligne pour 
                des raisons pédagogiques et didactiques; une fois en ligne, ils ne sont plus mis à jour. 
                Vos réactions et commentaires sont très bienvenus. Pour signaler une erreur, réagir à un 
                contenu ou demander une modification, merci d’écrire aux élèves et à la responsable de 
                l’enseignement <a className="text-blue-400" href="mailto:isabelle.bourdon@umontpellier.fr">isabelle.bourdon@umontpellier.fr</a>. Polytech Montpellier décline toute 
                responsabilité pour les erreurs et les imprécisions que peuvent contenir ces sites 
              </p>

              
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
