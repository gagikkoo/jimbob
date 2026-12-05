// Everything on the page that changes per person lives here.

export const profile = {
  name: "JIMBOB",
  discord: "https://discord.com/users/487766643934756884",
  roblox: "https://www.roblox.com/", // your Roblox profile
  github: "https://github.com/gagikkoo",
};

// Published games only. `node tools/fetch-games.mjs <roblox game link>` (see README) fills in
// title, visits, icon and thumbnail from Roblox, and max CCU (all-time peak) from RoWatcher.
//
// {
//   title: "Game name",
//   link: "https://www.roblox.com/games/PLACE_ID",
//   maxCCU: 12400,           // your peak concurrent players
//   visits: 3800000,         // filled by the fetch script
//   icon: "assets/games/PLACE_ID-icon.png",
//   thumb: "assets/games/PLACE_ID-thumb.png",
//   role: "Scripting / UI",
//   blurb: "One or two lines about what you made.",
//   tags: ["Systems", "UI", "Monetization"],
//   hideStats: true,         // hide Max CCU / Visits for this game (and leave it out of the totals)
//   hideCCU: true,           // hide only Max CCU for this game
// }
export const games = [
  {
    "maxCCU": 1625,
    "role": "Scripting / UI",
    "title": "Eat All The Slime!",
    "blurb": "Eat your way out of houses packed with slime, flush what you ate for coins, and buy bigger tools to escape house after house.",
    "tags": [
      "Full game",
      "Systems",
      "UI",
      "Monetization"
    ],
    "link": "https://www.roblox.com/games/93325887899188",
    "visits": 1199376,
    "icon": "assets/games/93325887899188-icon.png",
    "thumb": "assets/games/93325887899188-thumb.png"
  },
  {
    "maxCCU": 400,
    "role": "Scripting / UI",
    "title": "Break Prison Walls!",
    "blurb": "Punch through your cell wall chunk by chunk, hide the evidence before the guard looks, and break out of tougher and tougher prisons.",
    "tags": [
      "Full game",
      "Systems",
      "UI",
      "Stealth"
    ],
    "link": "https://www.roblox.com/games/133879656874943",
    "visits": 581016,
    "icon": "assets/games/133879656874943-icon.png",
    "thumb": "assets/games/133879656874943-thumb.png"
  },
  {
    "maxCCU": 0,
    "role": "Scripting / UI",
    "title": "Sideline Soccer",
    "hideStats": true,
    "blurb": "Fast side-on soccer on the beach. Spin for anime-inspired styles, each with its own signature ability, and time the perfect shot in 1v1 and 2v2 matches.",
    "tags": [
      "Full game",
      "Systems",
      "Abilities",
      "PvP"
    ],
    "link": "https://www.roblox.com/games/77401482361058",
    "visits": 652,
    "icon": "assets/games/77401482361058-icon.png",
    "thumb": "assets/games/77401482361058-thumb.png"
  },
  {
    "maxCCU": 43,
    "role": "Scripting / UI",
    "hideCCU": true,
    "title": "Dive",
    "blurb": "Dive into a giant blue hole through 13 zones down to 2,000m, harpoon 200+ fish and leviathans, hunt rare mutations and show off your best catches on your plot.",
    "tags": [
      "Live events",
      "Investments",
      "Systems"
    ],
    "link": "https://www.roblox.com/games/115870835122969",
    "visits": 71399,
    "icon": "assets/games/115870835122969-icon.png",
    "thumb": "assets/games/115870835122969-thumb.png"
  },
  {
    "maxCCU": 1045,
    "role": "Helped design & work on",
    "title": "Sort 5,000 Spiders",
    "blurb": "Locked in a lab with a mountain of spiders. Grab them, tell three species apart and carry each to the right terrarium before they crawl up your legs or bite.",
    "tags": [
      "Game design",
      "Systems",
      "UI",
      "Co-op"
    ],
    "link": "https://www.roblox.com/games/118177291152048",
    "visits": 122605,
    "icon": "assets/games/118177291152048-icon.png",
    "thumb": "assets/games/118177291152048-thumb.png"
  }
];
