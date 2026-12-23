import hoodieBack from "../assets/companions/trafalgar-hoodie-back.webp";
import hoodieFront from "../assets/companions/trafalgar-hoodie-front.webp";
import poloFront from "../assets/companions/trafalgar-main.webp";
import poloBack from "../assets/companions/trafalgar-share.webp";

// One entry per item of the club drop, all told by the same scroll story.
// Every item has four details. Their arrows are SVG paths in percentages of
// the picture card, one for desktop and one for phones and tablets. The labels
// share the same four places; "desktopLabel" moves one that would hide the art.
const drop = [
  {
    id: "polo",
    front: {
      image: poloFront,
      alt: "Trafalgar and the OSSEC mascot wearing the OSSEC polo",
      step: "01 / Meet the drop",
      title: "Trafalgar and the mascot are wearing OSSEC.",
      text: "White base. OSSEC blue details. Club emblem on the chest.",
      tags: ["OSSEC Blue", "White Polo", "Club Identity"],
    },
    back: {
      image: poloBack,
      width: 370,
      alt: "Trafalgar and the OSSEC mascot showing the back of the polo",
      step: "02 / Turn it around",
      title: "The back tells the story.",
      text: "Four details. One OSSEC identity.",
    },
    details: [
      {
        title: "OSSEC identity",
        description: "The wordmark and club emblem.",
        desktopArrow: "M 22.6 14.6 C 28.5 24.5, 35.2 36.2, 43.4 50.2",
        mobileArrow: "M 13.8 20.8 C 22.2 29.8, 31.0 39.6, 43.7 49.8",
      },
      {
        title: "Kali dragon",
        description: "A nod to Kali Linux and OSSEC’s cyber spirit.",
        desktopArrow: "M 73.4 43.4 C 67.8 46.4, 62.8 50.6, 55.3 56.0",
        mobileArrow: "M 84.8 37.8 C 75.8 43.0, 66.3 49.2, 54.3 57.1",
      },
      {
        title: "Arabic signature",
        description: "A local touch woven into the composition.",
        desktopArrow: "M 23.5 76.0 C 29.5 73.8, 34.8 71.0, 41.8 66.9",
        mobileArrow: "M 14.2 79.8 C 23.0 76.4, 31.0 72.8, 41.7 67.6",
      },
      {
        title: "20six / seven*",
        description: "A playful nod to the famous 6–7 meme.",
        desktopArrow: "M 81.5 82.6 C 72.4 78.4, 63.2 73.0, 51.8 67.7",
        mobileArrow: "M 85.0 84.5 C 74.5 79.6, 63.8 74.2, 50.8 68.3",
      },
    ],
  },
  {
    id: "hoodie",
    front: {
      image: hoodieFront,
      alt: "Trafalgar and the OSSEC mascot wearing the black OSSEC hoodie",
      step: "03 / Now the hoodie",
      title: "Trafalgar and the mascot, now in black.",
      text: "Black base. Club emblem on the chest, with OSSEC in Japanese: オセク.",
      tags: ["Black Hoodie", "Katakana Print", "Club Identity"],
    },
    back: {
      image: hoodieBack,
      width: "60%",
      alt: "Trafalgar and the OSSEC mascot showing the back of the hoodie",
      step: "04 / Turn it around",
      title: "The back plants the flag.",
      text: "Four details. One captured flag.",
    },
    details: [
      {
        title: "Terminal window",
        description: "cat flag.txt, and the answer: l3t_it_h4pp3n.",
        desktopArrow: "M 11.0 17.5 C 9.5 34.0, 17.0 50.0, 37.0 55.4",
        mobileArrow: "M 13.0 29.5 C 11.5 42.0, 18.0 52.5, 33.6 56.6",
      },
      {
        title: "OSSEC flag",
        description: "The club emblem, and a nod to Capture The Flag.",
        desktopLabel: "right-[2.2%] top-[19%]",
        desktopArrow: "M 90.0 25.0 C 96.0 40.0, 79.0 43.5, 55.0 54.8",
        mobileArrow: "M 84.6 42.0 C 76.0 45.5, 66.5 50.5, 56.4 55.8",
      },
      {
        title: "Our mascot",
        description: "The OSSEC penguin, holding the flag it just won.",
        desktopArrow: "M 20.4 78.6 C 27.0 75.0, 33.5 68.0, 38.2 60.8",
        mobileArrow: "M 15.8 72.0 C 23.5 71.5, 30.0 68.0, 37.0 63.4",
      },
      {
        title: "OSSEC wordmark",
        description: "The club name, right under the mascot.",
        desktopArrow: "M 79.0 86.6 C 70.0 82.0, 60.0 73.5, 51.4 65.2",
        mobileArrow: "M 84.5 80.0 C 74.0 78.5, 62.5 74.5, 52.0 69.2",
      },
    ],
  },
];

export default drop;
