import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Character {
  name: string;
  role: string;
  background: string;
  significance: string;
  traits: string[];
}

const characters: Character[] = [
  {
    name: "Philip Latak",
    role: "Protagonist",
    background: "An Ifugao man who works as a houseboy for Sam Cristie. Educated and westernized, he struggles with his cultural identity.",
    significance: "Represents the colonized individual torn between indigenous heritage and Western assimilation. His internal conflict embodies the story's central theme.",
    traits: ["Educated", "Conflicted", "Ashamed of heritage", "Westernized"]
  },
  {
    name: "Sam Cristie",
    role: "American employer",
    background: "An American engineer living in the Philippines who employs Philip. He's fascinated by Ifugao culture but approaches it from an outsider's perspective.",
    significance: "Represents Western colonial attitudes - appreciation mixed with appropriation. His request for a bulul god statue catalyzes Philip's crisis.",
    traits: ["Curious", "Well-meaning", "Culturally insensitive", "Collector"]
  },
  {
    name: "Sadek",
    role: "Philip's brother",
    background: "Lives in the traditional Ifugao village, maintaining ancestral customs and beliefs. Works as a farmer.",
    significance: "Embodies traditional Ifugao values and spiritual connection. His presence contrasts Philip's assimilation and highlights what's been lost.",
    traits: ["Traditional", "Spiritual", "Connected to land", "Guardian of culture"]
  }
];

export const Characters = () => {
  return (
    <section id="characters" className="py-20 px-6 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground font-sans">
            Character Database
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-serif">
            The three central figures whose interactions reveal the story's profound themes
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {characters.map((character, index) => (
            <Card 
              key={index} 
              className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2"
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="text-2xl font-sans">{character.name}</CardTitle>
                  <Badge variant="secondary" className="ml-2">{character.role}</Badge>
                </div>
                <CardDescription className="text-base font-serif italic">
                  {character.background}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-muted-foreground font-sans">
                    Literary Significance
                  </h4>
                  <p className="text-sm leading-relaxed font-serif">
                    {character.significance}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-muted-foreground font-sans">
                    Key Traits
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {character.traits.map((trait, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {trait}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
