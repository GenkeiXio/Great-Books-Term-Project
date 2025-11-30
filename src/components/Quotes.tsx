import { Card, CardContent } from "@/components/ui/card";

interface Quote {
  text: string;
  context: string;
  significance: string;
}

const quotes: Quote[] = [
  {
    text: "He was ashamed of his people, ashamed of being an Ifugao.",
    context: "Narrator describing Philip's internal conflict",
    significance: "Reveals the psychological damage of colonialism—the internalized racism and cultural shame imposed on indigenous peoples."
  },
  {
    text: "They are not just wood... They are gods.",
    context: "Sadek explaining the bulul to Sam",
    significance: "Articulates the fundamental misunderstanding between Western materialism and indigenous spirituality. What Sam sees as collectible art, Sadek knows as living ancestors."
  },
  {
    text: "Sam wanted a god. Any god would do.",
    context: "Describing Sam's request for a bulul statue",
    significance: "Exemplifies colonial appropriation—reducing sacred objects to commodities, treating indigenous spirituality as interchangeable curiosities."
  },
  {
    text: "He could not face his brother, could not face himself.",
    context: "Philip's guilt after stealing the bulul",
    significance: "The moment of complete alienation—Philip has betrayed his heritage so thoroughly that he's lost connection to both his past and his authentic self."
  }
];

export const Quotes = () => {
  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground font-sans">
            Key Passages
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-serif">
            Memorable lines that capture the story's essence
          </p>
        </div>
        
        <div className="grid gap-8 max-w-4xl mx-auto">
          {quotes.map((quote, index) => (
            <Card 
              key={index} 
              className="border-l-4 border-l-primary hover:shadow-xl transition-all duration-300"
            >
              <CardContent className="pt-6">
                <blockquote className="text-xl md:text-2xl font-serif italic mb-4 text-foreground leading-relaxed">
                  "{quote.text}"
                </blockquote>
                <div className="space-y-2 text-sm">
                  <p className="text-muted-foreground font-sans">
                    <span className="font-semibold">Context:</span> {quote.context}
                  </p>
                  <p className="text-foreground/80 font-serif leading-relaxed">
                    <span className="font-semibold font-sans">Significance:</span> {quote.significance}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
