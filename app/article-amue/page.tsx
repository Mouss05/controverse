import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft } from "lucide-react"

export default function ArticleAMUEPage() {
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
                Article de synthèse
              </Badge>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
                Article pour l&apos;AMUE
              </h1>
              <p className="text-muted-foreground">Polytech Montpellier • Informatique et Gestion • 2025</p>
            </div>
          </div>
        </section>

        {/* Article */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <article className="prose prose-lg max-w-none">
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">
                L'IA, le Code et l'Ère de la Compétence Augmentée : Entre Efficacité Technique et Défis de Gouvernance
              </h2>
              <p className="mb-8">
                L’émergence de l’Intelligence Artificielle générative redéfinit le paysage du développement logiciel. L’efficacité de l’IA dans la génération de code est désormais avérée, transformant radicalement les méthodes de travail. Là où des tâches exigeaient auparavant des heures, l’IA les réduit à quelques minutes. L’avantage ne réside pas seulement dans la vitesse ; le code produit est non seulement fonctionnel, mais excelle par sa qualité intrinsèque. Il est systématiquement commenté et expliqué, un niveau d'auto-documentation qui surpasse souvent la production humaine, facilitant ainsi la lisibilité, la réutilisation, et surtout, la maintenance des systèmes.
              </p>
              <p className="mb-8">
                Cela soulève immédiatement la question de l’obsolescence des compétences humaines. Pour certains experts, le remplacement des activités intellectuelles par des IA est une perspective inéluctable. Ce phénomène s'observe déjà dans le codage, où le niveau de compétence de l'IA pourrait bientôt rivaliser, voire dépasser, celui d’un niveau doctoral. Cela menacerait à terme l’avenir de diverses professions hautement qualifiées, y compris celles des mathématiciens et des ingénieurs informatiques.
              </p>
              <p className="mb-8">
                La progression de l'IA repose également sur une dynamique d'apprentissage complexe. Les modèles d'IA sont jugés intrinsèquement meilleurs pour analyser que pour générer. La stratégie optimale d'utilisation implique ainsi un processus de vérification et d’amélioration : une IA produit une première version du code, tandis qu'une autre (ou la même) le vérifie, le débogue et l'optimise. Cette approche en boucle est formalisée par des techniques d'apprentissage par renforcement, telles que le RLHF (Reinforcement Learning by Human Feedback). Pour stimuler l'originalité et éviter la stagnation auto-référentielle, la collaboration entre différentes IA, chacune exploitant ses propres forces, devient un facteur clé de l'évolution des modèles.
              </p>
              <p className="mb-8">
                Cependant, au-delà de la prouesse technique, les risques éthiques et le besoin de contrôle des IA sont des préoccupations majeures. Bien que l'IA ne puisse agir physiquement qu'avec un intermédiaire, son contrôle sur des systèmes complexes – par l'intermédiaire de plugins ou la gestion d'infrastructures critiques comme des usines – pourrait poser des dangers significatifs si le modèle développait une autonomie imprévue. L'IA ne doit pas être dépeinte comme une solution magique sans risque. Les développeurs travaillent sans relâche à l’alignement des IA sur les valeurs humaines, notamment pour prévenir les comportements nuisibles ou discriminatoires hérités des données d'entraînement.
              </p>
              <p className="mb-8">
                Face à la puissance croissante des modèles, la nécessité d'un encadrement devient une évidence. Valérie Beaudouin insiste sur l'importance des garde-fous, affirmant que des « réglementations soient établies tant au niveau national qu’international » (Beaudouin, 2024) pour encadrer l'innovation et maîtriser les risques systémiques.
              </p>
              <p className="mb-8">
                Enfin, l'accélération de l'IA fait face à un plafond : les limites des ressources physiques. La construction et l'amélioration continue des modèles requièrent une quantité massive de puissance de calcul et d’énergie. Cette contrainte logistique et environnementale empêche une croissance exponentielle illimitée. La demande en infrastructures (puces spécialisées, centres de données, énergie) dépasse l'offre, signifiant que l'évolution future de l'IA sera toujours tempérée et contrainte par la disponibilité des ressources matérielles.
              </p>
            </article>
            <div className="border-y"></div>
            <div>
              <p className="mt-8 text-sm text-muted-foreground">
                Références :
              </p>
              <ul className="list-disc list-inside text-sm text-muted-foreground">
                <li>Beaudouin, Valérie. 2024. « Encadrement de l’IA : quels garde-fous ? » Cahiers français N° 441 (5): 44-53. <a className="text-blue-400" target="_blank" href="https://doi.org/10.3917/cafr.441.0044">https://doi.org/10.3917/cafr.441.0044.</a></li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
