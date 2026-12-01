// EDIT ME: every photo / audio path & text lives here. See ASSET_MAP.md
export const config = {
  herName: "Srii",
  fromName: "Suga",
  music: "/assets/music.mp3",   // optional background music (toggle button)
  voice: "/assets/voice.mp3",   // love-letter voice note (auto-detected)
  puzzle: "/assets/puzzle/puzzle.png", // 10th photo -> 3x3 puzzle
  // 10 photos -> polaroid frame (before the museum). The LAST one is the "sitting by the window" pic
  // (p-08) -> it gets the spotlight + the "first crush" message. Change the order list to re-arrange.
  polaroids: [1, 2, 3, 4, 5, 6, 7, 9, 10, 8].map(n => ({ src: `/assets/polaroids/p-${String(n).padStart(2, "0")}.jpg` })),
  photos: [ // 9 photos -> memory gallery
    { src: "/assets/photos/memory-01.jpg",  cap: "Green hills & you" },
    { src: "/assets/photos/memory-02.jpg",  cap: "Red kurta, Black saree" },
    { src: "/assets/photos/memory-03.jpg",  cap: "Sunglasses squad" },
    { src: "/assets/photos/memory-04.jpeg", cap: "Corridor of memories" },
    { src: "/assets/photos/memory-05.jpeg", cap: "Leaning on you" },
    { src: "/assets/photos/memory-06.jpeg", cap: "My favourite frame" },
    { src: "/assets/photos/memory-07.png",  cap: "Masked & matching" },
    { src: "/assets/photos/memory-08.jpg",  cap: "By the lake" },
    { src: "/assets/photos/memory-09.png",  cap: "Looking at you" },
  ],
  letter: [ 
    "I don't tell you this enough, but meeting you has been one of the best things that's ever happened to me.","I don't tell you this enough, but meeting you has been one of the best things that's ever happened to me.",
  "Thank you for being patient with me, making me laugh, listening to my endless talks, and loving me even on the difficult days.",
  "No matter how busy life gets, I hope you always remember one thing… you'll always be my favorite person. 😊",
  "Babyy, I know ami majhe majheii toke khub hurt kore felii 🤧.. but ami to toke love oo korii boll... esob just temporary but love to permanent 💋😭✨",
  "Too bbyyy plss amr opor rag koris naa, I'm so sorryy for my faults 😭✨💋",
  "Happy 17th bbyyy! Dekhte dekhte 13th to 17th evabeii, jeno tor 100th birthday taow celebrate korte pari ✨😭💋",
  "Happy Birthday, Srii. I love you more than words can ever explain. ❤️",
    "Thank you for being patient with me, making me laugh, listening to my endless talks, and loving me even on the difficult days.",
    "No matter how busy life gets, I hope you always remember one thing… you'll always be my favorite person. 😊",
    "Happy Birthday, Srii. I love you more than words can ever explain. ❤️",
  ],
};
