import Card from "./components/card";
const jobOpportunities = [
  {
    id: 1,
    companyName: "Stripe",
    vacancy: "Senior Full-Stack Engineer (AI Integrations)",
    payPerHour: 95.0,
    companyLogo: "https://logos.hunter.io/stripe.com",
    venue: "Remote (Global)",
    daysAgo: 2,
    tag1: "Full-time",
    tag2: "Remote",
  },
  {
    id: 2,
    companyName: "Shopify",
    vacancy: "Frontend Performance Developer",
    payPerHour: 82.5,
    companyLogo: "https://logos.hunter.io/shopify.com",
    venue: "Remote (US/Canada/India)",
    daysAgo: 1,
    tag1: "Part-time",
    tag2: "Remote",
  },
  {
    id: 3,
    companyName: "Vercel",
    vacancy: "Interactive UI/UX Engineer",
    payPerHour: 88.0,
    companyLogo: "https://logos.hunter.io/vercel.com",
    venue: "Hybrid (San Francisco, CA)",
    daysAgo: 4,
    tag1: "Full-time",
    tag2: "Next.js",
  },
  {
    id: 4,
    companyName: "GitHub",
    vacancy: "Backend Developer (Cloud Infrastructure)",
    payPerHour: 90.0,
    companyLogo: "https://logos.hunter.io/github.com",
    venue: "Remote (Worldwide)",
    daysAgo: 3,
    tag1: "Contract",
    tag2: "Backend",
  },
  {
    id: 5,
    companyName: "Google",
    vacancy: "Staff Software Engineer (Cloud Platform)",
    payPerHour: 115.0,
    companyLogo: "https://logos.hunter.io/google.com",
    venue: "Hybrid (Mountain View, CA)",
    daysAgo: 1,
    tag1: "Full-time",
    tag2: "Hybrid",
  },
  {
    id: 6,
    companyName: "Microsoft",
    vacancy: "React Native Mobile Developer",
    payPerHour: 78.0,
    companyLogo: "https://logos.hunter.io/microsoft.com",
    venue: "Remote (US)",
    daysAgo: 5,
    tag1: "Part-time",
    tag2: "Mobile",
  },
  {
    id: 7,
    companyName: "Netflix",
    vacancy: "Senior UI Engineer (Streaming Systems)",
    payPerHour: 125.0,
    companyLogo: "https://logos.hunter.io/netflix.com",
    venue: "Hybrid (Los Gatos, CA)",
    daysAgo: 2,
    tag1: "Full-time",
    tag2: "Urgent",
  },
  {
    id: 8,
    companyName: "Meta",
    vacancy: "Full-Stack Web Graphics Engineer",
    payPerHour: 105.0,
    companyLogo: "https://logos.hunter.io/meta.com",
    venue: "Remote (UK/Europe)",
    daysAgo: 6,
    tag1: "Contract",
    tag2: "Three.js",
  },
  {
    id: 9,
    companyName: "Amazon",
    vacancy: "AWS Solutions Architect",
    payPerHour: 85.0,
    companyLogo: "https://logos.hunter.io/amazon.com",
    venue: "On-site (Seattle, WA)",
    daysAgo: 4,
    tag1: "Full-time",
    tag2: "AWS",
  },
  {
    id: 10,
    companyName: "Airbnb",
    vacancy: "Frontend Product Engineer",
    payPerHour: 92.0,
    companyLogo: "https://logos.hunter.io/airbnb.com",
    venue: "Remote (US/Canada)",
    daysAgo: 3,
    tag1: "Internship",
    tag2: "Frontend",
  },
];
const App = () => {
  return (
    <div className="parent">
      {jobOpportunities.map((op, idx) => {
        return (
          <div key={idx}>
            <Card
              name={op.companyName}
              logo={op.companyLogo}
              daysAgo={op.daysAgo}
              pph={op.payPerHour}
              tag1={op.tag1}
              tag2={op.tag2}
              venue={op.venue}
              vacancy={op.vacancy}
            />
          </div>
        );
      })}
    </div>
  );
};

export default App;
