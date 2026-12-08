/* ============================================================
   SHARED CONTENT for both designs (portfolio-pixel and portfolio-modern).
   Edit your info, video links and thumbnails here ONCE, save and push:
   both pages update.

   File paths are relative to the top of the site, e.g.
     "files/resume.pdf", "files/thumbnails/cricket.jpg"
   Full links (https://...) work too, e.g. YouTube videos.
   ============================================================ */
window.SITE = {
  name: "Kashif Mahmood",
  initials: "KM",
  status: "Unity Developer · Open to work",
  headline: `Hi, I'm <span class="grad">Kashif</span>.<br>I make Unity games.`,
  intro: "Unity developer with 2 years of experience and 8 shipped titles on Android and iOS. Strongest in procedural generation, game AI and online multiplayer, from concept to store release.",
  resume: "files/resume.pdf",
  email: "km4883458@gmail.com",

  about: [
    "I'm a Unity developer at ZenTech in Faisalabad, where I've delivered 11 Android and iOS apps, including 6 games, owning architecture, gameplay and builds.",
    "What I enjoy most is the systems work: procedural level generators that always produce solvable levels, AI opponents that play like people, and real-time multiplayer with Photon Fusion.",
    "I also handle monetization (AdMob mediation, Unity IAP) and make my own 3D assets and animations in Blender and Cascadeur. I hold a BS in Computer Science from National Textile University (NTU)."
  ],

  stats: [
    { value: "2+", label: "Years with Unity" },
    { value: "8", label: "Shipped titles" },
    { value: "11", label: "Apps delivered" },
    { value: "BSCS", label: "Degree" }
  ],

  // Each project can have:
  //   image:   thumbnail shown on the card, e.g. "files/thumbnails/cricket.jpg"  (16:9 looks best)
  //   video:   gameplay video, either a YouTube link ("https://youtu.be/XXXXXXXXXXX")
  //            or a file in the repo ("files/videos/cricket.mp4", keep it under ~50 MB)
  //   gallery: extra screenshots shown in the popup, e.g. ["files/thumbnails/cricket-1.jpg"]
  //   details: bullet points shown in the popup
  //   demo / demoLabel: e.g. a Play Store link with demoLabel "Google Play"
  //   code:    source code link
  // category is used for the filter buttons: one ("Procedural") or several (["Procedural", "Editor tools"]).
  // Leave it out to show the project only under "All".
  projects: [
    {
      title: "Cricket Game",
      emoji: "🏏",
      category: "Game AI",
      description: "A full cricket game with 3 modes and AI opponents that bat, bowl and field against the player.",
      details: [
        "Built a full cricket game with 3 modes and AI opponents that bat, bowl and field against the player",
        "Designed AI fielding that intercepts the ball and picks a throw (keeper, bowler or run-out) from ball position and run state",
        "Built player locomotion, with animations made in Cascadeur and characters rigged in Blender",
        "Used Cinemachine for broadcast-style cameras and Timeline for intro and wicket sequences"
      ],
      tags: ["Android", "Unity", "C#", "Game AI", "Cinemachine", "Blender", "Cascadeur"],
      image: "files/thumbnails/cricket.png",
      video: "https://youtu.be/zizFPAhpM6c",
      gallery: [], // e.g. ["files/thumbnails/cricket-1.jpg", "files/thumbnails/cricket-2.jpg"]
      demo: "",
      code: ""
    },
    {
      title: "Town Battle",
      emoji: "🏘️",
      category: ["Procedural", "Editor tools"],
      description: "A Star Battle-style puzzle game with a generator and solver that guarantee unique, fair puzzles.",
      details: [
        "Created an editor tool that generates n × n puzzles from a seeded solution, with tunable layout parameters",
        "Wrote a solver using human deduction techniques that rejects puzzles requiring guesses (ensuring a unique solution) and scores difficulty",
        "Stored levels as ScriptableObjects for a runtime level builder",
        "Added hint and reveal power-ups with rewarded ads",
        "Integrated Unity Gaming Services (UGS) Leaderboards for online player rankings"
      ],
      tags: ["Android", "Unity", "C#", "Editor tools", "ScriptableObjects", "UGS Leaderboards", "Rewarded ads"],
      image: "files/thumbnails/town_battle.png",
      video: "https://youtube.com/shorts/Req0pA7GxW0",
      gallery: [],
      demo: "",
      code: ""
    },
    {
      title: "Arrow Out",
      emoji: "🏹",
      category: ["Procedural", "Editor tools"],
      description: "A procedural arrow puzzle where every generated level is guaranteed solvable.",
      details: [
        "Built a procedural level generator that fills custom grid shapes with arrows, with tunable density, arrow length and difficulty",
        "Added a deadlock-removal pass that finds arrows blocking each other in a loop and flips, removes or regenerates them",
        "Added a hint power-up that highlights an arrow with a clear path to the edge"
      ],
      tags: ["iOS", "Unity", "C#", "Procedural generation", "Editor tools"],
      image: "files/thumbnails/arrow_out.png",
      video: "https://youtube.com/shorts/EFzm20-45Bc",
      gallery: [],
      demo: "",
      code: ""
    },
    {
      title: "Imposter Word Game",
      emoji: "🕵️",
      category: "Multiplayer",
      description: "A social word game with real-time online multiplayer and offline pass-and-play.",
      details: [
        "Built real-time online multiplayer with Photon Fusion",
        "Added an offline pass-and-play mode for playing on one phone",
        "Integrated AdMob mediation and Unity IAP; shipped on Android"
      ],
      tags: ["Android", "Unity", "Photon Fusion", "Multiplayer"],
      image: "",
      video: "",
      gallery: [],
      demo: "",
      code: ""
    },
    {
      title: "Word Invaders",
      emoji: "⌨️",
      description: "A ZType-inspired typing shooter for macOS with wave-based levels, boss fights and a retro CRT look.",
      details: [
        "Built a typing shooter where normal levels play as enemy waves, with dedicated boss levels",
        "Created the retro CRT look in URP with custom Shader Graph shaders and post-processing"
      ],
      tags: ["macOS", "Unity", "C#", "URP", "Shader Graph", "Post-processing"],
      image: "files/thumbnails/typing_game.png",
      video: "https://youtu.be/ejk12lxpRCo",
      gallery: [],
      demo: "",
      code: ""
    },
    {
      title: "Color Block Jam",
      emoji: "🧱",
      category: "Editor tools",
      description: "A puzzle game where players slide blocks of different shapes and sizes out of the grid through gates of the same colour.",
      details: [
        "Built block-sliding puzzle gameplay where each block must leave the grid through a gate of its own colour",
        "Created an editor tool for building grids, letting designers place blocks in the editor and save levels as ScriptableObjects",
        "Implemented Firebase Analytics to track player progress and behaviour"
      ],
      tags: ["iOS", "Unity", "C#", "Editor tools", "ScriptableObjects", "Firebase Analytics"],
      image: "files/thumbnails/color_block_jam.png",
      video: "https://youtube.com/shorts/KDWBzFuzYfA",
      gallery: [],
      demo: "",
      code: ""
    },
    {
      title: "No Wifi Games",
      emoji: "🎲",
      category: ["Game AI", "Multiplayer"],
      description: "A collection of 9 offline games, played against the computer or with another player on the same device.",
      details: [
        "Built a collection of 9 games: Connect 4, Candy Collapse, Dots & Boxes, Snake, Suika, Color Sort, Finger Soccer, Fruit Duel and Battleship",
        "Each game can be played against an AI opponent or with another player on the same device, no internet needed",
        "Shipped on macOS, iOS and Android"
      ],
      tags: ["macOS", "iOS", "Android", "Unity", "C#", "Game AI", "Local multiplayer"],
      image: "files/thumbnails/offline_games.png",
      video: "https://youtu.be/DYFkOCrwuG4",
      gallery: [],
      demo: "",
      code: ""
    },
    {
      title: "Escape from Apeton",
      emoji: "🐒",
      category: "Procedural",
      description: "A Snow Bros-style platformer with procedurally generated levels.",
      details: [
        "Built a procedural level generator that places random platform chunks between fixed floors",
        "Spawns 2–3 AI enemies per section for varied runs"
      ],
      tags: ["Web", "Unity", "C#", "Procedural generation", "2D"],
      image: "",
      video: "",
      gallery: [],
      demo: "",
      code: ""
    }
  ],

  skills: [
    { group: "Languages & Tools", items: ["C#", "Git", "GitHub"] },
    { group: "Engine & Frameworks", items: ["Unity (2D/3D)", "URP", "Addressables", "Cinemachine", "Timeline", "Profiler", "DOTween", "Tilemaps", "Photon Fusion"] },
    { group: "Monetization & Services", items: ["Unity IAP", "AdMob", "LevelPlay", "Firebase"] },
    { group: "Art & Audio", items: ["Blender", "Cascadeur", "Aseprite", "Krita", "Audacity"] },
    { group: "Spoken Languages", items: ["English (Fluent)", "Urdu (Native)"] }
  ],

  experience: [
    {
      when: "Sep 2024 — Present",
      title: "Unity Developer",
      where: "ZenTech · Faisalabad, PK",
      text: "Delivered 11 Android and iOS apps, including 6 games (Knife Out, Count Master, No Wifi Games, Imposter Word Game), owning architecture, gameplay and builds. Built real-time multiplayer with Photon Fusion and integrated AdMob mediation and Unity IAP across all titles."
    },
    {
      when: "Jun 2024 — Sep 2024",
      title: "Associate Unity Developer",
      where: "Subrays Technologies · Sahiwal, PK",
      text: "Built the procedural level generator for Escape from Apeton. Fixed gameplay and UI bugs and added floating damage numbers in Defenders of Dawaca; helped two interns set up gameplay systems."
    },
    {
      when: "Sep 2020 — Jun 2024",
      title: "BS Computer Science (3.45 CGPA)",
      where: "National Textile University (NTU) · Faisalabad, PK",
      text: "Bachelor's degree in Computer Science."
    }
  ],

  socials: [
    { label: "GitHub", url: "https://github.com/Q45HIF" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/kashif-mahmood-4a3121279" }
  ]
};
