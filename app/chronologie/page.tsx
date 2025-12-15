import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
const typeStyles: Record<string, {
  badge: string
  dot: string
  border: string
}> = {
  "Théorie": {
    badge: "border-blue-500 text-blue-600",
    dot: "bg-blue-500",
    border: "border-blue-200",
  },
  "Technique": {
    badge: "border-emerald-500 text-emerald-600",
    dot: "bg-emerald-500",
    border: "border-emerald-200",
  },
  "Controverse": {
    badge: "border-amber-500 text-amber-600",
    dot: "bg-amber-500",
    border: "border-amber-200",
  },
  "Médiatisation": {
    badge: "border-rose-500 text-rose-600",
    dot: "bg-rose-500",
    border: "border-rose-200",
  },
  "Régulation": {
    badge: "border-violet-500 text-violet-600",
    dot: "bg-violet-500",
    border: "border-violet-200",
  },
}

const events = [
  {
    date: "1950 – 2010",
    title: "Fondations Théoriques : L'Idée",
    description: "Acteurs : Chercheurs, Philosophes des sciences.\nArène : Scientifique.\nPoint Clé : La programmation est vue comme un problème logique ; l'idée d'automatisation reste purement théorique.",
    type: "Théorie",
  },
  {
    date: "2010 – 2017",
    title: "Automatisation Partielle : L'Assistance",
    description: "Position : L’IA assiste le développeur, elle ne le remplace pas.\nActeurs : Chercheurs en ML, Communautés de développeurs.\nPoint Clé : Développement d'outils d'aide (auto-complétion, premiers AutoML).",
    type: "Technique",
  },
  {
    date: "2018 – 2021",
    title: "Apparition du Code Généré : La Question Émerge",
    description: "Question Clé : « Si une IA peut écrire du code… peut-elle écrire une autre IA ? » La controverse naît.\nActeurs : Entreprises technologiques, Développeurs inquiets, Éthiciens.",
    type: "Controverse",
  },
  {
    date: "2022 – 2023",
    title: "Explosion Médiatique et Industrielle ",
    description: "Polarisation : Industrie (productivité) contre Développeurs (perte de contrôle, risques majeurs).\nArènes : Médiatique, Économique, Politique.\nPoint Clé : Démonstrations publiques et débats sur la 'fin des développeurs'.",
    type: "Médiatisation",
  },
  {
    date: "2024 – ...",
    title: "Institutionnalisation et Régulation",
    description: "Nouvelle Question : « Même si c’est possible, doit-on le permettre ? »\nActeurs : Régulateurs, Juristes, Institutions publiques.\nPoint Clé : Rapports institutionnels, tentatives de régulation et normes de sécurité du code généré.",
    type: "Régulation",
  },
]

export default function ChronologiePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted/50 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4">
                Timeline
              </Badge>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">Frise chronologique</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Problématique : Si les IA peuvent coder, peuvent-elles créer des IA ? Retracez l'évolution de cette controverse technologique et éthique.
              </p>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="relative">
              {/* Ligne verticale */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

              <div className="space-y-12">
                {events.map((event, idx) => (
                  <div
                    key={idx}
                    className={`relative flex items-start gap-8 ${
                      idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Point sur la ligne */}
                    <div
  className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-4 border-background md:-translate-x-1/2 z-10
    ${typeStyles[event.type]?.dot ?? "bg-foreground"}
  `}
/>


                    {/* Contenu */}
                    <div className={`ml-12 md:ml-0 md:w-1/2 ${idx % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                      <Card className={`border-l-4 ${typeStyles[event.type]?.border}`}>

                        <CardHeader>
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-serif text-2xl font-bold text-foreground">{event.date}</span>
                            <Badge
  variant="outline"
  className={typeStyles[event.type]?.badge}
>
  {event.type}
</Badge>

                          </div>
                          <CardTitle className="font-serif text-xl">{event.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          {/* NOTE : Pour que les \n fonctionnent, le composant CardDescription doit utiliser
                            'white-space: pre-wrap' (ou styler en conséquence). 
                            J'ajoute un style inline pour forcer le saut de ligne.
                          */}
                          <CardDescription className="text-base" style={{ whiteSpace: 'pre-wrap' }}>
                            {event.description}
                          </CardDescription>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Espace de l'autre côté */}
                    <div className="hidden md:block md:w-1/2" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
