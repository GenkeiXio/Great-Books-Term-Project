import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const CulturalContext = () => {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground font-sans">
            Cultural Context
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-serif">
            Understanding the Ifugao people and the significance of their sacred traditions
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl font-sans flex items-center gap-2">
                <span>🏔️</span> The Ifugao People
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 font-serif text-sm leading-relaxed">
              <p>
                The Ifugao are an indigenous people inhabiting the mountainous Cordillera region 
                of northern Luzon, Philippines. They are renowned for their ancient rice terraces, 
                often called the "Eighth Wonder of the World."
              </p>
              <p>
                Living in relative isolation for centuries, the Ifugao developed a rich spiritual 
                and cultural system centered on ancestor worship, agricultural rituals, and 
                communal harmony with nature.
              </p>
              <p className="text-muted-foreground italic">
                Their traditional way of life faced profound disruption through Spanish colonization, 
                American occupation, and modern Philippine development—the historical backdrop of 
                this story.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl font-sans flex items-center gap-2">
                <span>🗿</span> The Bulul Gods
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 font-serif text-sm leading-relaxed">
              <p>
                Bulul are carved wooden figures representing rice deities and ancestral spirits. 
                They are guardians of the rice granaries and are believed to bring prosperity 
                and protection to Ifugao families.
              </p>
              <p>
                These figures are not merely art objects—they are considered living ancestors. 
                Rituals, prayers, and offerings are made to them, and they accumulate spiritual 
                power over generations of use.
              </p>
              <p className="text-muted-foreground italic">
                The theft of a bulul is therefore not just property theft but a profound spiritual 
                violation, severing the family's connection to their ancestors and endangering 
                their prosperity.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-2 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-2xl font-sans">Historical Context</CardTitle>
            <CardDescription className="text-base font-serif">
              The colonial legacy that shapes the story's conflict
            </CardDescription>
          </CardHeader>
          <CardContent className="font-serif text-sm leading-relaxed space-y-3">
            <p>
              <strong className="font-sans">Spanish Colonization (1565-1898):</strong> Three centuries 
              of Spanish rule imposed Christianity and Western values, though mountain communities like 
              the Ifugao resisted more than lowland Filipinos.
            </p>
            <p>
              <strong className="font-sans">American Period (1898-1946):</strong> American colonial 
              education created a generation of Filipinos caught between cultures—educated in Western 
              ways but indigenous in origin, like Philip.
            </p>
            <p>
              <strong className="font-sans">Post-Independence (1946-present):</strong> Even after independence, 
              Western cultural dominance persisted, creating shame around indigenous identity and 
              commodifying traditional culture for tourist consumption.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
