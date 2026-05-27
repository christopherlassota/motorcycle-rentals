export type AdventureHighlight = {
  title: string;
  text: string;
};

export type AdventureRental = {
  title: string;
  text: string;
  options: string[];
};

export const dondonAdventure = {
  name: "The Dondon Adventure",
  whatsappUrl: "https://wa.me/639260385637",
  phoneDisplay: "+63 926 038 5637",
  summary:
    "A snorkeling tour featuring turtle watching, the sardine run, and a stop at the underwater mermaid statue.",
  highlights: [
    {
      title: "Turtle Watching",
      text: "Look for sea turtles while keeping the experience calm, respectful, and easy to follow.",
    },
    {
      title: "Sardine Run",
      text: "Float near dense schools of sardines and watch the movement from the surface.",
    },
    {
      title: "Mermaid Statue",
      text: "Visit the underwater mermaid statue for a memorable snorkel stop and photo moment.",
    },
  ] satisfies AdventureHighlight[],
  inclusions: ["Snorkel", "Goggles", "Life vest"],
  rentals: [
    {
      title: "GoPro rentals",
      text: "Action cameras are available as optional add-ons for underwater clips and photos.",
      options: ["Hero 9 & 10", "Hero 11 & 12"],
    },
    {
      title: "Rental fins",
      text: "Fins are available on request for guests who want extra movement support.",
      options: ["Long fins", "Short fins"],
    },
  ] satisfies AdventureRental[],
};
