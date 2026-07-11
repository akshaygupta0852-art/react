import React from "react";
import Navbar from "../components/Navbar";
import Text from "../components/Text";
import RightContent from "../components/RightContent";

const employeeImages = [
  {
    id: 1,
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
    altText: "Smiling female software engineer sitting at her desk, holding a laptop and looking directly at the camera.",
    description: "A highly skilled backend developer who consistently delivers flawless code ahead of schedule but rarely seeks the spotlight.",
    tag: "underrated"
  },
  {
    id: 2,
    imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600",
    altText: "Leaning against a office window, a content male manager holds an open laptop, smiling at the screen.",
    description: "A team lead who just wrapped up a successful quarterly review, feeling deeply aligned with the company's culture and trajectory.",
    tag: "satisfied"
  },
  {
    id: 3,
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600",
    altText: "Remote customer support representative sitting at a kitchen table, looking thoughtfully at her laptop.",
    description: "An incredibly hardworking IT support specialist juggling a massive ticket queue with outdated hardware and minimal team backup.",
    tag: "underserved"
  },
  {
    id: 4,
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600",
    altText: "Young male designer in a creative studio, passionately gesturing toward his laptop screen during a presentation.",
    description: "A restless UX designer constantly pushing the boundaries of the product roadmap, fueled by caffeine and big ideas.",
    tag: "ambitious"
  },
  {
    id: 5,
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
    altText: "Data analyst sitting in a brightly lit conference room, looking stressed while holding a laptop with complex charts visible.",
    description: "A brilliant marketing strategist managing three product launches simultaneously, desperately in need of a long weekend.",
    tag: "overwhelmed"
  },
  {
    id: 6,
    imageUrl: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&q=80&w=600",
    altText: "Senior consultant sitting cross-legged on a modern office couch, confidently typing on a laptop resting on their lap.",
    description: "A seasoned industry veteran who acts as the team's anchor, effortlessly solving crises with calm, steady expertise.",
    tag: "indispensable"
  }
];

const Section1 = () => {
  return (
    <div className="py-10 px-20">
      <Navbar />
        <div className="flex pt-15">
            <Text/>
            <div className="flex items-center gap-8 pl-20 overflow-scroll">
                {employeeImages.map((em)=>{
                    return <RightContent des={em.description} no={em.id} tag={em.tag} img={em.imageUrl}/>
                })}
            </div>
        </div>
    </div>
  );
};

export default Section1;
