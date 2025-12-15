import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"
import { ar } from "date-fns/locale"

const positions = [
  {
    id: 1,
    title: "Arguments en faveur",
    description: "On présente ici les arguments principaux allant dans le sens de notre controverse.",
    arguments: [
      "La dynamique de l’apprentissage et de l’évolution des IA", 
      "La Démocratisation et la Spécialisation Accélérée des IA"
    ],
    arg_description: [
      `La dynamique d’apprentissage et d’évolution des IA est un facteur clé de leur progression. Les IA 
      sont intrinsèquement meilleures pour analyser que pour générer, ce qui implique une stratégie d’utilisation 
      où une IA produit du code et une autre (ou la même sur une session différente) le vérifie et l’améliore. 
      Cette approche, déjà en place avec des techniques comme le RLHF (Reinforcement Learning by Human Feedback), 
      est essentielle pour l’amélioration continue des modèles. La collaboration entre différentes IA, chacune 
      avec ses propres forces, est une méthode pour éviter la stagnation et favoriser l’originalité.`,

      `La capacité d'une Intelligence Artificielle à coder ou à assembler de nouvelles IA modifie radicalement 
      le processus de développement, le rendant accessible à des utilisateurs peu experts dans le domaine.
      En abaissant la barrière à l'entrée, l'IA auto-codeuse permet de générer rapidement 
      des IA ultra-spécialisées et optimisées pour des tâches et domaines précis. En automatisant l'écriture de 
      fonctions standard ou de classes relativement simples, le travail technique de base du développeur peut être 
      pris en charge par l'IAG. Cette démocratisation 
      permet une prolifération de solutions ciblées, adaptées à des contextes variés (médical, financier, ou gestion 
      d'affaires publiques), sans nécessiter une équipe complète d'experts en intelligence artificielle.`
    ],
    color: "bg-chart-1/10 border-chart-1/30",
  },
  {
    id: 2,
    title: "Arguments contre",
    description: "Les arguments principaux qui soulèvent des doutes ou des critiques vis-à-vis de la controverse.",
    arguments: [
      "L’obsolescence des compétences humaines", 
      "Les limites des ressources dans la progression de l’IA", 
      "Les risques éthiques et le contrôle des IA"
    ],
    arg_description: [
      `Le remplacement des activités intellectuelles humaines par l’IA est une perspective inévitable. 
      L'expert que nous avons interviewé prédit que toutes les activités humaines intellectuelles seront progressivement remplacées 
      par des IA, qui les exécuteront avec une efficacité supérieure. Ce phénomène est déjà observé dans 
      des domaines comme le codage, où l’IA pourrait atteindre un niveau doctoral en termes de compétences. 
      L’impact se fera sentir dans diverses professions, y compris celles des mathématiciens et des ingénieurs informatiques.`,

      `Les limites des ressources sont un frein majeur à la progression exponentielle de l’IA. 
      On nous a expliqué que la construction d’une IA par une autre nécessite une quantité massive 
      de puissance de calcul et d’énergie, des ressources qui sont déjà sous tension. Cette contrainte 
      physique empêche une croissance illimitée et exponentielle des IA, car chaque nouvelle IA ou chaque 
      amélioration majeure requiert des infrastructures considérables. Malgré les progrès, la demande en 
      ressources reste toujours au-delà de l’offre, ce qui signifie que l’évolution des IA sera toujours 
      contrainte par la disponibilité de l’énergie et des puces spécialisées.`,

      `Les risques éthiques et le besoin de contrôle des IA sont des préoccupations majeures. On pourrait 
      s’interroger sur les dangers potentiels d’une IA sans limitations suffisantes, particulièrement si 
      elle développait une autonomie imprévue. Bien que l’IA ne puisse pas agir physiquement sans un intermédiaire, 
      le contrôle qu’elle exerce sur l’environnement, notamment via des plugins ou la gestion de systèmes complexes 
      comme des usines, pourrait poser des défis significatifs. Lors de l'interview, l'expert a souligné que les développeurs travaillent 
      activement sur l’alignement des IA avec les valeurs humaines, notamment pour prévenir les comportements 
      nuisibles comme le racisme, et que des mécanismes de contrôle et de test sont primordiaux.`
    ],
    color: "bg-chart-2/10 border-chart-2/30",
  }
]

export default function ArgumentationPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted/50 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4">
                Structure du débat
              </Badge>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">Argumentation</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Cette section présente l&apos;architecture de notre analyse de la controverse. Chaque position est
                détaillée avec ses arguments principaux.
              </p>
            </div>
          </div>
        </section>

        {/* Positions */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="space-y-12">
              {positions.map((position) => (
                <Card key={position.id} className={`border-2 ${position.color}`}>
                  <CardHeader>
                    <CardTitle className="font-serif text-2xl">{position.title}</CardTitle>
                    <CardDescription className="text-base">{position.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold mb-4">Arguments principaux :</h4>
                    <div className="space-x-3 mb-6 grid-cols-3 grid">
                      {position.arguments.map((arg, idx) => (
                        <Card key={idx} className="border-2 border-transparent">
                          <CardHeader className="flex gap-3">
                            <span className="shrink-0 w-6 h-6 rounded-full bg-foreground/10 flex items-center justify-center text-sm font-medium">
                              {idx + 1}
                            </span>
                            <h2 className="text-muted-foreground">{arg}</h2>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground">
                              {position.arg_description[idx]}
                            </p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
      </main>

      <Footer />
    </div>
  )
}
