export const Footer = () => {
  return (
    <footer className="py-12 px-6 bg-primary text-primary-foreground">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4">
          <h3 className="text-2xl font-sans font-bold">About F. Sionil Jose</h3>
          <div className="max-w-2xl mx-auto space-y-3 text-sm font-serif leading-relaxed opacity-90">
            <p>
              Francisco Sionil Jose (1924-2022) was one of the Philippines' most celebrated writers, 
              known for his Rosales Saga novels exploring Filipino identity, social justice, and 
              the legacy of colonialism.
            </p>
            <p>
              "The God Stealer" (1968) remains one of his most anthologized short stories, required 
              reading in Philippine literature courses for its powerful examination of cultural 
              alienation and post-colonial identity.
            </p>
          </div>
          <div className="pt-6 border-t border-primary-foreground/20">
            <p className="text-xs opacity-75 font-sans">
              Created by Prince Louis Jaylo | Great Books Term Project
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
