import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface Theme {
  title: string;
  icon: string;
  description: string;
  examples: string[];
}

const themes: Theme[] = [
  {
    title: "Cultural Identity & Loss",
    icon: "🏔️",
    description: "The erosion of indigenous identity through colonialism and modernization. Philip's shame of his Ifugao heritage symbolizes the psychological colonization of indigenous peoples.",
    examples: [
      "Philip's discomfort discussing his background",
      "His changed name from traditional Ifugao to Spanish 'Philip'",
      "The disconnect between Philip and his brother Sadek"
    ]
  },
  {
    title: "Colonialism & Power",
    icon: "⚖️",
    description: "The unequal power dynamics between colonizer and colonized. Sam's casual request reveals how Western privilege appropriates indigenous culture.",
    examples: [
      "Sam's collection of cultural artifacts as commodities",
      "Philip's position as servant despite education",
      "The economic dependence creating cultural compromise"
    ]
  },
  {
    title: "Tradition vs. Modernity",
    icon: "🔄",
    description: "The painful tension between ancestral customs and contemporary life. The story questions whether indigenous people must abandon tradition to survive in the modern world.",
    examples: [
      "The sacred bulul gods vs. their value as collectibles",
      "Sadek's traditional life vs. Philip's westernized existence",
      "The village's isolation vs. connection to modern society"
    ]
  },
  {
    title: "Spiritual Violation",
    icon: "🕊️",
    description: "The theft of the bulul represents more than physical stealing—it's a violation of sacred bonds and ancestral trust, showing how colonialism desecrates indigenous spirituality.",
    examples: [
      "The bulul gods as living ancestors, not art objects",
      "Philip's betrayal of his family's spiritual beliefs",
      "The irreversible loss of cultural sanctity"
    ]
  }
];

export const Themes = () => {
  return (
    <section id="themes" className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground font-sans">
            Thematic Analysis
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-serif">
            The profound themes that make "The God Stealer" a masterpiece of post-colonial literature
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {themes.map((theme, index) => (
            <Card 
              key={index} 
              className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2"
            >
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl">{theme.icon}</span>
                  <CardTitle className="text-2xl font-sans">{theme.title}</CardTitle>
                </div>
                <CardDescription className="text-base leading-relaxed font-serif">
                  {theme.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-muted-foreground font-sans">
                  Evidence in the Text
                </h4>
                <ul className="space-y-2">
                  {theme.examples.map((example, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm font-serif">
                      <span className="text-primary mt-1">•</span>
                      <span className="leading-relaxed">{example}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
