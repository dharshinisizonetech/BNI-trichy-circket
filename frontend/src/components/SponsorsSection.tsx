import { useNavigate } from "react-router-dom";
import sampleOwnerPhoto from "@/assets/sample-owner-photo.png";
import SponsorLogo from "./SponsorLogo";
export type Sponsor = {
  name: string;
  tier: string;
  description: string;
  highlight: string;
  benefits: string[];
  owner: {
    name: string;
    role: string;
    photoUrl?: string;
    bio: string;
  };
  company: {
    industry: string;
    location: string;
    summary: string;
  };
  relatedTopics: string[];
};

export const getSponsorSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const sponsors: Sponsor[] = [
  {
    name: "Tata",
    tier: "Title Sponsor",
    description: "Tata Group is one of India’s largest and most respected multinational conglomerates, headquartered in Mumbai. Founded in 1868 by Jamsetji Tata, the group has grown into a global enterprise with operations in over 100 countries across six continents.With a strong legacy of trust, innovation, and ethical business practices, Tata Group operates in diverse sectors including steel, automobiles, information technology, telecommunications, power, hospitality, and consumer goods. Some of its major companies include Tata Consultancy Services (TCS), Tata Motors, Tata Steel, Tata Power, and Indian Hotels Company Limited A defining feature of Tata Group is its commitment to social responsibility. A significant portion of the group’s profits is invested in philanthropic initiatives through trusts, supporting education, healthcare, rural development, and community welfare.",
    highlight: "Tournament naming and premium on-ground visibility",
    benefits: ["Brand presence across tournament screens", "Featured logo placement", "Priority event visibility"],
    owner: {
      name: "Sponsor Owner",
      role: "Company Representative",
      photoUrl: sampleOwnerPhoto,
      bio: "Represents the brand partnership and supports the tournament's sponsor engagement activities.",
    },
    company: {
      industry: "Business Group",
      location: "India",
      summary: "A leading sponsor brand associated with trust, scale, and premium event visibility.",
    },
    relatedTopics: ["Brand Visibility", "Tournament Naming", "Community Presence"],
  },
  {
    name: "Dream11",
    tier: "Official Partner",
    description: "Official partner connected with match-day excitement and fan engagement.",
    highlight: "Fantasy cricket and audience engagement partner",
    benefits: ["Match-day fan activations", "Sponsor mentions", "Digital visibility"],
    owner: {
      name: "Sponsor Owner",
      role: "Company Representative",
      photoUrl: sampleOwnerPhoto,
      bio: "Coordinates sponsor presence around digital engagement and match-day fan activity.",
    },
    company: {
      industry: "Sports Technology",
      location: "India",
      summary: "A sports-focused brand connected with interactive cricket experiences and audience participation.",
    },
    relatedTopics: ["Fan Engagement", "Fantasy Cricket", "Digital Activation"],
  },
  {
    name: "CRED",
    tier: "Official Partner",
    description: "Official partner associated with premium member experiences during the tournament.",
    highlight: "Member rewards and premium activations",
    benefits: ["Premium audience reach", "Member engagement", "Event branding support"],
    owner: {
      name: "Sponsor Owner",
      role: "Company Representative",
      photoUrl: sampleOwnerPhoto,
      bio: "Supports premium sponsor experiences and member-focused event engagement.",
    },
    company: {
      industry: "Financial Services",
      location: "India",
      summary: "A premium brand partner positioned around rewards, member value, and high-trust experiences.",
    },
    relatedTopics: ["Member Rewards", "Premium Experience", "Brand Trust"],
  },
  {
    name: "Swiggy",
    tier: "Official Partner",
    description: "Official partner helping add convenience and energy around the event.",
    highlight: "Food, refreshment, and event support",
    benefits: ["Refreshment visibility", "Crowd engagement", "On-ground partner recognition"],
    owner: {
      name: "Sponsor Owner",
      role: "Company Representative",
      photoUrl: sampleOwnerPhoto,
      bio: "Helps connect the brand with event convenience, refreshments, and crowd activity.",
    },
    company: {
      industry: "Food Delivery",
      location: "India",
      summary: "A convenience-led brand partner supporting food, refreshment, and event-day energy.",
    },
    relatedTopics: ["Food Support", "Crowd Experience", "Event Convenience"],
  },
  {
    name: "Jio",
    tier: "Digital Streaming",
    description: "Digital streaming sponsor supporting online visibility for tournament moments.",
    highlight: "Streaming and digital reach partner",
    benefits: ["Online match visibility", "Digital sponsor placement", "Highlight reach"],
    owner: {
      name: "Sponsor Owner",
      role: "Company Representative",
      photoUrl: sampleOwnerPhoto,
      bio: "Represents digital reach, streaming visibility, and online sponsor presence.",
    },
    company: {
      industry: "Telecom and Digital",
      location: "India",
      summary: "A digital-first partner helping extend the tournament audience through online visibility.",
    },
    relatedTopics: ["Digital Reach", "Streaming", "Online Highlights"],
  },
  {
    name: "Upstox",
    tier: "Official Partner",
    description: "Official partner backing the tournament's professional and growth-focused spirit.",
    highlight: "Financial technology partner",
    benefits: ["Professional audience reach", "Brand association", "Tournament partner visibility"],
    owner: {
      name: "Sponsor Owner",
      role: "Company Representative",
      photoUrl: sampleOwnerPhoto,
      bio: "Connects the brand with professional growth, finance, and tournament partnership value.",
    },
    company: {
      industry: "Financial Technology",
      location: "India",
      summary: "A finance-focused partner associated with investment awareness and professional audiences.",
    },
    relatedTopics: ["Finance", "Professional Network", "Growth"],
  },
  {
    name: "PhonePe",
    tier: "Official Partner",
    description: "Official partner supporting simple digital payment experiences for event activity.",
    highlight: "Digital payments and transaction partner",
    benefits: ["Payment partner visibility", "Event activity support", "Digital-first brand placement"],
    owner: {
      name: "Sponsor Owner",
      role: "Company Representative",
      photoUrl: sampleOwnerPhoto,
      bio: "Supports digital payment visibility and transaction-led event experiences.",
    },
    company: {
      industry: "Digital Payments",
      location: "India",
      summary: "A payments partner focused on simple, fast, and accessible digital transaction experiences.",
    },
    relatedTopics: ["Digital Payments", "Transactions", "Event Support"],
  },
  {
    name: "Unacademy",
    tier: "Education Partner",
    description: "Education partner celebrating learning, preparation, and performance.",
    highlight: "Learning and development partner",
    benefits: ["Education partner recognition", "Community learning visibility", "Performance-focused brand fit"],
    owner: {
      name: "Sponsor Owner",
      role: "Company Representative",
      photoUrl: sampleOwnerPhoto,
      bio: "Represents the education partnership and its focus on learning, preparation, and development.",
    },
    company: {
      industry: "Education Technology",
      location: "India",
      summary: "A learning-focused partner connected with preparation, performance, and community development.",
    },
    relatedTopics: ["Learning", "Performance", "Education Partner"],
  },
];


const SponsorsSection = () => {
  const navigate = useNavigate();

  return (
    <section id="sponsors" className="bg-ipl-surface px-4 py-12 md:py-16">
      <div className="container mx-auto">
        <h2 className="mb-8 text-center font-heading text-3xl font-bold uppercase text-foreground md:text-4xl">
          Official Sponsors
        </h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {sponsors.map((sponsor, index) => (
            <button
              key={sponsor.name}
              type="button"
              className="gold-panel block w-full cursor-pointer p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:glow-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary animate-fade-up sm:p-6"
              style={{ animationDelay: `${index * 80}ms` }}
              onClick={() => navigate(`/sponsors/${getSponsorSlug(sponsor.name)}`)}
              aria-label={`View ${sponsor.name} sponsor details`}
            >
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center overflow-hidden rounded-lg bg-white p-2 sm:h-16 sm:w-16">
                <SponsorLogo name={sponsor.name} />
              </div>
              <h3 className="font-heading text-sm font-semibold text-foreground sm:text-base">{sponsor.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{sponsor.tier}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;
