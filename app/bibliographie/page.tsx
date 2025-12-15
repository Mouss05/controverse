import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"

const bibliographie = [
  {
    category: "Articles scientifiques",
    items: [
      {
        authors: "Beaudouin, Valérie",
        year: "2024",
        title: "Encadrement de l’IA : quels garde-fous ?",
        source: "Cahiers français, n° 441(5), 44-53",
        url: "https://doi.org/10.3917/cafr.441.0044",
      },
      {
        authors: "Beaudouin, Valérie ; Velkovska, Julia",
        year: "2023",
        title: "Enquêter sur l’« éthique de l’IA »",
        source: "Réseaux, n° 240(4), 9-27",
        url: "https://doi.org/10.3917/res.240.0009",
      },
      {
        authors: "Benbouzid, Bilel ; Cardon, Dominique",
        year: "2022",
        title: "Contrôler les IA",
        source: "Réseaux, n° 232-233(2), 9-26",
        url: "https://doi.org/10.3917/res.232.0009",
      },
      {
        authors: "Linden, Isabelle",
        year: "2020",
        title: "Entre rêves et illusions… L’intelligence artificielle en question",
        source: "Revue d’éthique et de théologie morale, n° 307(3), 11-27",
        url: "https://doi.org/10.3917/retm.310.0011",
      },
      {
        authors: "Mikalef, Patrick ; Conboy, Kieran ; Eriksson Lundström, Jenny ; Popovič, Aleš",
        year: "2022",
        title: "Thinking responsibly about responsible AI and ‘the dark side’ of AI",
        source: "European Journal of Information Systems, 31(3), 257-268",
        url: "https://doi.org/10.1080/0960085X.2022.2026621",
      },
      {
        authors: "Radanliev, Petar ; De Roure, David",
        year: "2023",
        title: "Review of the State of the Art in Autonomous Artificial Intelligence",
        source: "AI and Ethics, 3(2), 497-504",
        url: "https://doi.org/10.1007/s43681-022-00176-2",
      },
      {
        authors: "Velkovska, Julia ; Relieu, Marc",
        year: "2021",
        title: "Pour une conception « située » de l’intelligence artificielle",
        source: "Réseaux, n° 229(5), 215-229",
        url: "https://doi.org/10.3917/res.229.0215",
      },
      {
        authors: "Yang, John ; Jimenez, Carlos E. ; Wettig, Alexander ; et al.",
        year: "2024",
        title: "SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering",
        source: "arXiv:2405.15793 (prépublication)",
        url: "https://doi.org/10.48550/arXiv.2405.15793",
      },
      {
        authors: "Li, Changwen ; Treude, Christoph ; Turel, Ofir",
        year: "2026",
        title: "Do comments and expertise still matter? An experiment on programmers’ adoption of AI-generated JavaScript code",
        source: "Journal of Systems and Software, 231, 112634",
        url: "https://doi.org/10.1016/j.jss.2025.112634",
      },
    ],
  },
  {
    category: "Ouvrages",
    items: [
      {
        authors: "Marwala, Tshilidzi",
        year: "2021",
        title: "Rational Machines and Artificial Intelligence",
        source: "Elsevier Science",
        url: "https://univ-scholarvox-com.ezpum.scdi-montpellier.fr/catalog/book/docid/88930625",
      },
    ],
  },
  {
    category: "Webographie",
    items: [
      {
        authors: "Revue d’éthique et de théologie morale",
        year: "2020",
        title: "Numéro 307 – Intelligence artificielle",
        source: "Cairn.info",
        url: "https://shs.cairn.info/revue-d-ethique-et-de-theologie-morale-2020-3",
      },
    ],
  },
]


export default function BibliographiePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted/50 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4">
                Sources
              </Badge>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
                Bibliographie & Webographie
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                L&apos;ensemble des sources documentaires utilisées pour notre analyse de la controverse, classées par
                type.
              </p>
            </div>
          </div>
        </section>

        {/* Bibliographie */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="space-y-12">
              {bibliographie.map((category) => (
                <div key={category.category}>
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-6 pb-2 border-b border-border">
                    {category.category}
                  </h2>

                  <ul className="space-y-4">
                    {category.items.map((item, idx) => (
                      <li key={idx} className="group">
                        <p className="text-foreground leading-relaxed">
                          <span className="font-medium">{item.authors}</span> ({item.year}). <em>{item.title}</em>.{" "}
                          <span className="text-muted-foreground">{item.source}</span>
                          {item.url && item.url !== "#" && (
                            <Link
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center ml-2 text-muted-foreground hover:text-foreground"
                            >
                              <ExternalLink className="h-3 w-3" />
                            </Link>
                          )}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
