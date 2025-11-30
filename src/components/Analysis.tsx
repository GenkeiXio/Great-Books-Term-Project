import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const Analysis = () => {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground font-sans">
            Literary Analysis
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-serif">
            Critical perspectives on Jose's masterwork
          </p>
        </div>
        
        <div className="space-y-8">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl font-sans flex items-center gap-2">
                <span>📚</span> Narrative Structure
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 font-serif text-sm leading-relaxed">
              <p>
                Jose employs a deceptively simple linear narrative that builds toward the 
                devastating theft of the bulul. The story's power lies not in plot complexity 
                but in its psychological depth and symbolic resonance.
              </p>
              <p>
                The journey from Manila to the Ifugao village mirrors Philip's psychological 
                journey—physically returning to his roots while being emotionally and spiritually 
                distant from them. This spatial movement reinforces the theme of cultural alienation.
              </p>
              <div className="flex gap-2 flex-wrap mt-4">
                <Badge variant="secondary">Third-person narration</Badge>
                <Badge variant="secondary">Character-focused</Badge>
                <Badge variant="secondary">Symbolic geography</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl font-sans flex items-center gap-2">
                <span>🎭</span> Symbolism
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 font-serif text-sm leading-relaxed">
              <div className="space-y-3">
                <div>
                  <h4 className="font-sans font-semibold mb-1">The Bulul God</h4>
                  <p className="text-muted-foreground">
                    Represents indigenous spirituality, ancestral connection, and cultural heritage. 
                    Its theft symbolizes the violent appropriation of colonized cultures.
                  </p>
                </div>
                <div>
                  <h4 className="font-sans font-semibold mb-1">The Journey to the Village</h4>
                  <p className="text-muted-foreground">
                    Symbolizes the possibility of return—but also reveals how far Philip has traveled 
                    from his origins, both literally and spiritually.
                  </p>
                </div>
                <div>
                  <h4 className="font-sans font-semibold mb-1">Philip's Name</h4>
                  <p className="text-muted-foreground">
                    A Spanish colonial name replacing his Ifugao birth name, symbolizing the erasure 
                    of indigenous identity through colonial renaming practices.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl font-sans flex items-center gap-2">
                <span>💭</span> Central Question
              </CardTitle>
            </CardHeader>
            <CardContent className="font-serif text-sm leading-relaxed">
              <p className="text-lg mb-4 font-semibold text-primary">
                Who is the real "god stealer" in this story?
              </p>
              <div className="space-y-3">
                <p>
                  On the surface, Philip steals the bulul god for Sam. But the story challenges us to 
                  see deeper layers of theft:
                </p>
                <ul className="space-y-2 ml-4">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Colonialism has stolen indigenous peoples' cultural confidence and pride</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Western education has stolen Philip's ability to value his own heritage</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Economic inequality forces indigenous people to commodify their sacred traditions</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Sam's "appreciation" appropriates and desecrates what it claims to admire</span>
                  </li>
                </ul>
                <p className="italic text-muted-foreground pt-4">
                  The true theft is not of a wooden statue but of dignity, identity, and spiritual 
                  connection—crimes with no easy remedy.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
