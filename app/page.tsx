import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Users, BookOpen, Clock, FileText } from "lucide-react"

const sections = [
  {
    title: "Argumentation",
    description: "L'architecture de notre analyse et les différentes positions en présence",
    href: "/argumentation",
    icon: BookOpen,
  },
  {
    title: "Article",
    description: "L'article présentant notre analyse approfondie de la controverse",
    href: "/article-amue",
    icon: BookOpen,
  },
  {
    title: "Acteurs",
    description: "Les principaux acteurs de la controverse et les experts identifiés",
    href: "/acteurs",
    icon: Users,
  },
  {
    title: "Chronologie",
    description: "Frise chronologique des événements clés de la controverse",
    href: "/chronologie",
    icon: Clock,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary text-primary-foreground">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: "url('/abstract-digital-technology-network.jpg')" }}
          />
          <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-wider text-primary-foreground/70 mb-4">
                {""}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance mb-6">
                Si les IA codent peuvent-t-elles coder des IA ?
              </h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8">
                Une analyse approfondie des enjeux, des acteurs et des débats autour de cette controverse contemporaine
                liée au numérique.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild variant="secondary" size="lg">
                  <Link href="/argumentation">
                    Découvrir l&apos;argumentation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Link href="/article-amue">Lire l&apos;article AMUE</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        

        {/* Navigation vers les sections */}
        <section className="py-16 lg:py-24 bg-muted/50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Explorer notre travail</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Naviguez à travers les différentes sections pour découvrir notre analyse complète de la controverse.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {sections.map((section) => (
                <Link key={section.title} href={section.href} className="group">
                  <Card className="h-full hover:shadow-lg transition-shadow border-2 hover:border-foreground/20">
                    <CardHeader>
                      <section.icon className="h-8 w-8 text-muted-foreground group-hover:text-foreground transition-colors" />
                      <CardTitle className="font-serif text-lg">{section.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{section.description}</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Article AMUE */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="bg-secondary rounded-lg p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="lg:max-w-xl">
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Article pour l&apos;AMUE
                </h2>
                <p className="text-muted-foreground">
                  Découvrez notre article de synthèse résumant les principaux aspects de cette controverse numérique.
                </p>
              </div>
              <Button asChild size="lg">
                <Link href="/article-amue">
                  Lire l&apos;article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
