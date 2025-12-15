import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { User, Building2, GraduationCap, Scale } from "lucide-react"

const acteurs = [
  {
    category: "Experts & Chercheurs",
    icon: GraduationCap,
    name: "Mathieu Lafourcade",
    position: "Position nuancée",
    description: `Mathieu Lafourcade est titulaire d'un Doctorat en Informatique (Grenoble, 1994), 
      spécialisé initialement en Traduction Automatique et Langages Spécialisés. Après avoir contribué 
      au développement de dictionnaires électroniques (notamment le FeM), il est Maître de Conférences à 
      l'Université Montpellier II et chercheur au LIRMM depuis 1997. Ses recherches actuelles portent sur 
      le Traitement Automatique des Langues (TAL), se concentrant sur la sémantique lexicale et la 
      création/utilisation de vastes réseaux sémantiques. Nous avons eu l'opportunité d'interviewer 
      Mathieu Lafourcade pour recueillir son point de vue sur notre controverse. Il adopte une position 
      nuancée, reconnaissant à la fois les avantages et les défis posés par l'IA dans le domaine du codage. Il 
      nous a partagé ses réflexions sur la possibilité de créer des IA depuis des IA et les implications que cela pourrait avoir.`,
  },
  {
    category: "Experts & Chercheurs",
    icon: GraduationCap,
    name: "Chercheurs / Universitaires",
    position: "Position nuancée",
    description: `Ce groupe, qui comprend les laboratoires spécialisés en IA et en informatique ainsi que 
    les chercheurs en éthique et sociologie des techniques, est doté d'une légitimité scientifique forte,
     attestée par leurs publications et leur capacité à formaliser des critères d’évaluation rigoureux. 
     Leur rôle n'est pas seulement d'étudier l'efficacité technique ; ils s'attachent également à problématiser 
     les limites méthodologiques, la question de la reproductibilité des résultats et la dépendance aux données. 
     En conséquence, l'argument qu'ils mettent en avant est nuancé : bien qu'« une IA peut automatiser certaines 
     étapes (génération de code, tests), la conception paradigmatique et la validation restent humaines ».`,
  },
  {
    category: "Institutions & Organisations",
    icon: Building2,
    name: "Entreprises technologiques / éditeurs d'IA",
    position: "Position favorable",
    description: `Ces acteurs, qui comprennent à la fois les grandes entreprises comme les GAFA, OpenAI, Xai et DeepSeek, 
      et les startups spécialisées en AutoML (telles que DataRobot, Inference et H20.ai), adoptent une position favorable 
      face à l'IA. Leur force réside dans leurs ressources financières considérables, leur accès privilégié aux données et 
      leur forte emprise sur le marché. Ils abordent le sujet de l'IA en termes de productivité, de compétitivité et de 
      nécessité de déploiement rapide. L'argument principal qu'ils avancent est que « l'IA accélère le développement, 
      réduit les coûts et démocratise la création logicielle ».`,
  },
  {
    category: "Acteurs politiques",
    icon: Scale,
    name: "Acteurs publics / régulateurs",
    position: "Position critique",
    description: `Ces acteurs englobent les ministères, les agences de régulation (telles que l'ANSSI et la CNIL) 
      et les organismes de normalisation (comme l'ISO). Leur force principale réside dans leur capacité normative 
      (par exemple, à travers l'AI Act ou l'ISO 42001) et leur rôle dans l'accès aux marchés publics. Leur position 
      est de veiller à l'encadrement, et leur argument fondamental est qu'« il faut encadrer l’usage, garantir 
      responsabilité et traçabilité » des systèmes d'intelligence artificielle pour le bien commun.`,
  },
  {
    category: "Société civile",
    icon: User,
    name: "Sociétés civiles / ONG / syndicats",
    position: "Position critique",
    description: `Ce groupe d'acteurs inclut les associations numériques, les syndicats de développeurs 
      et les divers groupes de défense des droits. Leur influence s'exerce principalement par leur forte 
      influence publique et leur capacité à la mobilisation médiatique. Ils concentrent leur argumentation 
      sur les aspects sociaux et éthiques de l'IA, soulevant des questions cruciales telles que l'emploi, 
      les biais algorithmiques, la responsabilité des systèmes et la sécurité des données.`,
  },
]

export default function ActeursPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted/50 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4">
                Parties prenantes
              </Badge>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">Acteurs & Experts</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Identification des principaux acteurs de la controverse et des experts qui interviennent dans les
                débats. Chaque acteur est présenté avec sa position dans la controverse.
              </p>
            </div>
          </div>
        </section>

        {/* Acteurs par catégorie */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-5">
              {acteurs.map((acteur) => (
                <Dialog key={acteur.name}>
                  <DialogTrigger asChild>
                    <Card className="hover:shadow-md transition-shadow h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <Badge variant="secondary" className="flex items-center space-x-2">
                              <acteur.icon className="w-4 h-4" />
                              <span>{acteur.category}</span>
                            </Badge>
                          </div>
                        </div>
                        <CardTitle className="font-serif text-xl">{acteur.name}</CardTitle>
                        <CardDescription>{acteur.position}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground line-clamp-4">{acteur.description}</p>
                        <p className="text-sm text-muted-foreground mt-3 underline">Voir plus de détails</p>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="font-serif text-2xl">{acteur.name}</DialogTitle>
                      <DialogDescription asChild>
                        <div className="space-y-3 text-base text-muted-foreground">
                          <div className="flex items-center space-x-2 text-foreground">
                            <Badge variant="secondary" className="flex items-center space-x-1">
                              <acteur.icon className="w-4 h-4" />
                              <span>{acteur.category}</span>
                            </Badge>
                            <span>{acteur.position}</span>
                          </div>
                          <p className="leading-relaxed">{acteur.description}</p>
                        </div>
                      </DialogDescription>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
