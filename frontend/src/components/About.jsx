import React from "react";
import { Link } from "react-router-dom";
import sid from "../assets/sid.webp";
import vampire from "../assets/vampire.jpg";
import Paul from "../assets/hollyactor.jpg";
import hr from "../assets/hrithik.webp";
import shradha from "../assets/shradha.webp";
import lc from "../assets/lc.jpg";

export default function About() {
  const actors = [
    {
      name: "Sidharth Malhotra",
      role: "Actor",
      image: sid,
      bio: "Sidharth Malhotra born (on 16 January 1985) is an Indian actor who works in Hindi films. He began his career in Bollywood as an assistant director to Karan Johar for Dharma Productions My Name Is Khan, released in 2010. Sidharth credits his passion for filmmaking and subsequent aspirations to be an actor to this movie project. An aspiring actor from Delhi, Sidharth Malhotra auditioned for the coming-of-age romantic teen drama Student Of The Year in 2012, produced by Karan Johar. Sidharth Malhotra subsequently appeared in several commercially successful films such as the romantic comedy Hasee Toh Phasee (2014), the thriller Ek Villain (2014), and the drama Kapoor & Sons (2016). He received critical acclaim for his portrayal of the Late Captain Vikram Batra in the patriotic war drama Shershaah (2021), which also earned him several prestigious awards for his acting process. Sidharth Malhotra earned critical acclaim for portraying a RAW agent in the 2023 Netflix film, Mission Majnu. He married his co-star in the film, Kiara Advani, in 2023.",
    },
    {
      name: "Bella Swan",
      role: "Actress",
      image: vampire,
      bio: "Isabella Marie Cullen (née Swan) is the protagonist character of the Twilight book series by Stephenie Meyer. She is initially an ordinary teenage girl, but during the series, Bella falls in love and marries a vampire Edward Cullen, with whom she has a human-vampire hybrid daughter, Renesmee Cullen. The Twilight series, consisting of the novels Twilight, New Moon, Eclipse, and Breaking Dawn, is primarily narrated from Bella's point of view. In The Twilight Saga film series, Bella is portrayed by actress Kristen Stewart. She is the daughter of Charlie Swan and Renée Swan and the daughter-in-law of Edward Masen Sr. and Elizabeth Masen (Edward's deceased biological parents). Bella is the stepdaughter of Phil Dwyer (Renée's second husband) and the daughter-in-law of Esme Cullen and Carlisle Cullen (Edward's adoptive parents).",
    },
    {
      name: "Paul Walker",
      role: "Actor",
      image: Paul,
      bio: "Paul William Walker IV was born in Glendale, California. He grew up together with his brothers, Caleb and Cody, and sisters, Ashlie and Amie. Their parents, Paul William Walker III, a sewer contractor, and Cheryl (Crabtree) Walker, a model, separated around September 2004. His grandfather, William Walker, was a Pearl Harbor survivor and a Navy middleweight boxing champion, while his maternal grandfather commanded a tank battalion in Italy under General Patton during World War II. Paul grew up active in sports like soccer and surfing. He had English and German ancestry. Paul was cast for the first season of the family sitcom, Throb (1986) and began modeling until he received a script for the 1994 movie, Tammy and the T-Rex (1994). He attended high school at Village Christian High School in Sun Valley, California, graduating in 1991. With encouragement from friends and an old casting agent who remembered him as a child, he decided to try his luck again with acting shortly after returning from College.",
    },
    {
      name: "Hrithik Roshan",
      role: "Actor",
      image: hr,
      bio: "Hrithik is the epitome of perfection with his long haircut, towering stature, and striking hazel-green eyes. A prolific Indian actor in numerous Bollywood films, he is globally renowned for his versatile roles, unmatchable dancing skills and attractive looks. After having appeared in films as a child actor in the 1980s, Roshan made his film debut in a leading role in Kaho Naa... Pyaar Hai (2000) for which he earned Filmfare Awards for Best Actor and Best Male Debut. It was not just a new actor on the block, but a star was born. He became a romantic hero, an action hero and revolutionized the Hindi film industry in significant ways. Never before had any debutant become an overnight sensation of this kind. After his debut film, he appeared in Karan Johar's family drama Kabhi Khushi Kabhi Gham (2001), which received immense love not just in India but even overseas.",
    },
    {
      name: "Shradha Kapoor",
      role: "Actress",
      image: shradha,
      bio: "Shraddha Kapoor is an Indian film actress. Prior to making her cinematic debut, she took up theatre studies at Boston University, but dropped out after her first year to begin her acting career. She made her screen debut in the 2010 drama fictional Teen Patti for which she earned a nomination for the Filmfare Best Female Debut. The following year, she received appreciation and the Stardust Searchlight Best Actress Award for her role in the teen drama Luv Ka The End. She rose to prominence for her portrayal as Arohi Keshav Shirke in the 2013 romantic musical Aashiqui 2, which emerged as her first commercial success venture in which she gained positive acclaims and numerous nominations including the Filmfare Award for Best Actress.",
    },
    {
      name: "Leonardo DiCaprio",
      role: "Actor",
      image: lc,
      bio: "Few actors in the world have had a career quite as diverse as Leonardo DiCaprio's. DiCaprio has gone from relatively humble beginnings, as a supporting cast member of the sitcom Growing Pains (1985) and low budget horror movies, such as Critters 3 (1991), to a major teenage heartthrob in the 1990s, as the hunky lead actor in movies such as Romeo + Juliet (1996) and Titanic (1997), to then become a leading man in Hollywood blockbusters, made by internationally renowned directors such as Martin Scorsese and Christopher Nolan. Leonardo Wilhelm DiCaprio was born in Los Angeles, California, the only child of Irmelin DiCaprio (née Indenbirken) and former comic book artist George DiCaprio. His father is of Italian and German descent, and his mother, who is German-born, is of German, Ukrainian and Russian ancestry. His middle name, was his maternal grandfather's first name. Leonardo's father had achieved minor status as an artist and distributor of cult comic book titles, and was even depicted in several issues of American Splendor, the cult semi-autobiographical comic book series by the late 'Harvey Pekar', a friend of George's. Leonardo's performance skills became obvious to his parents early on, and after signing him up with a talent agent who wanted Leonardo to perform under the stage name. DiCaprio began appearing on a number of television commercials and educational programs.",
    },
  ];

  return (
    <div className="about">
      <h1 style={{ color: "black" }}>
        Discover Go<span className="highlight">Cine</span>
      </h1>

      <div style={{ color: "#00000064" }}>
        <p>At GoCine, we believe watching movies should be more than just a 
            plan, it should be an experience. We’re passionate about making 
            cinema accessible, engaging, and unforgettable for everyone. 
            From the moment you open the site to the second you sit back in 
            your seat, we want every step to feel special.</p>

            <p> Our platform connects you to your favourite theatres effortlessly. 
            You can check detailed showtimes, pick the best seats, and enjoy 
            exclusive offers. Whether it’s a weekend plan or a spontaneous 
            movie night, GoCine ensures a quick, reliable, and enjoyable 
            booking experience </p>
      </div>

      <div>
        <h4>Beyond the Spotlight</h4>

        <div className="spotlight">
          {actors.map((actor) => (
            <Link
              to="/actor"
              state={actor}
              key={actor.name}
              className="actor-card"
            >
              <img src={actor.image} alt={actor.name} />
              <h5>{actor.name}</h5>
              <p>{actor.role}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
