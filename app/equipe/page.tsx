import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Linkedin, Mail } from "lucide-react"

const team = [
  {
    name: "Mustafa Ben Mansour",
    email: "mustafa.ben-mansour@etu.umontpellier.fr",
  },
  {
    name: "Leny Soulard",
    email: "leny.soulard@etu.umontpellier.fr",
  },
  {
    name: "Massyl Helli",
    email: "massyl.helli@etu.umontpellier.fr",
  },
  {
    name: "Baptiste Delprat",
    email: "baptiste.delprat@etu.umontpellier.fr",
  },
  {
    name: "Zakaria Naim-Touil",
    email: "zakaria.naim-touil@etu.umontpellier.fr",
  },
]


export default function EquipePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted/50 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4">
                Qui sommes-nous ?
              </Badge>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">Notre équipe</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Nous sommes un groupe d&apos;étudiants en Informatique et Gestion à Polytech Montpellier. Ce projet a
                été réalisé dans le cadre du cours de Controverses Numériques.
              </p>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <Card key={member.name} className="text-center">
                  <CardHeader className="items-center">
  <CardTitle className="font-serif text-xl">
    {member.name}
  </CardTitle>

  <div className="flex items-center gap-2 text-sm text-muted-foreground">
    <Mail className="w-4 h-4" />
    <a
      href={`mailto:${member.email}`}
      className="hover:text-foreground transition-colors"
    >
      {member.email}
    </a>
  </div>
</CardHeader>

                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Formation */}
        <section className="py-16 lg:py-24 bg-muted/50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Polytech Montpellier</h2>
              <p className="text-muted-foreground leading-relaxed">
                Polytech Montpellier est une école d&apos;ingénieurs publique membre du réseau Polytech. Le département
                Informatique et Gestion forme des ingénieurs polyvalents capables d&apos;appréhender les enjeux
                technologiques et managériaux des organisations.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
