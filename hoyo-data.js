// Shared data for the quiz, results, archetypes and team builder pages.
// "quiz" answers: g = points for each Path/Element, a = points on the six personality axes.
window.HOYO_META = {
  "axes": [
    "energy",
    "social",
    "playful",
    "heart",
    "mind",
    "drive"
  ],
  "axisLabels": {
    "energy": [
      "Calm",
      "Bold"
    ],
    "social": [
      "Reserved",
      "Outgoing"
    ],
    "playful": [
      "Serious",
      "Playful"
    ],
    "heart": [
      "Detached",
      "Caring"
    ],
    "mind": [
      "Instinctive",
      "Analytical"
    ],
    "drive": [
      "Easygoing",
      "Driven"
    ]
  },
  "groups": {
    "starrail": [
      {
        "key": "destruction",
        "name": "The Destruction",
        "accent": "path-destruction",
        "leader": "Nanook"
      },
      {
        "key": "hunt",
        "name": "The Hunt",
        "accent": "path-hunt",
        "leader": "Lan"
      },
      {
        "key": "erudition",
        "name": "The Erudition",
        "accent": "path-erudition",
        "leader": "Nous"
      },
      {
        "key": "harmony",
        "name": "The Harmony",
        "accent": "path-harmony",
        "leader": "Xipe"
      },
      {
        "key": "nihility",
        "name": "The Nihility",
        "accent": "path-nihility",
        "leader": "IX"
      },
      {
        "key": "preservation",
        "name": "The Preservation",
        "accent": "path-preservation",
        "leader": "Qlipoth"
      },
      {
        "key": "abundance",
        "name": "The Abundance",
        "accent": "path-abundance",
        "leader": "Yaoshi"
      },
      {
        "key": "remembrance",
        "name": "The Remembrance",
        "accent": "path-remembrance",
        "leader": "Fuli"
      },
      {
        "key": "elation",
        "name": "The Elation",
        "accent": "path-elation",
        "leader": "Aha"
      }
    ],
    "genshin": [
      {
        "key": "pyro",
        "name": "Pyro",
        "accent": "elem-pyro",
        "leader": "Mavuika"
      },
      {
        "key": "hydro",
        "name": "Hydro",
        "accent": "elem-hydro",
        "leader": "Furina (Focalors)"
      },
      {
        "key": "anemo",
        "name": "Anemo",
        "accent": "elem-anemo",
        "leader": "Venti (Barbatos)"
      },
      {
        "key": "electro",
        "name": "Electro",
        "accent": "elem-electro",
        "leader": "Raiden Shogun (Ei)"
      },
      {
        "key": "dendro",
        "name": "Dendro",
        "accent": "elem-dendro",
        "leader": "Nahida (Lesser Lord Kusanali)"
      },
      {
        "key": "cryo",
        "name": "Cryo",
        "accent": "elem-cryo",
        "leader": "The Tsaritsa"
      },
      {
        "key": "geo",
        "name": "Geo",
        "accent": "elem-geo",
        "leader": "Zhongli (Morax)"
      }
    ]
  },
  "archetypes": {
    "destruction": {
      "title": "The Unbreakable",
      "desc": "You meet hard times head-on and get stronger every time life knocks you down. You'd rather fight and fail than never try.",
      "strengths": [
        "Resilient under pressure",
        "Fearless when it counts",
        "Inspires others to keep going"
      ],
      "watch": [
        "Can burn yourself out",
        "Sometimes forgets to ask for help"
      ]
    },
    "hunt": {
      "title": "The Focused",
      "desc": "Once you set a goal, nothing distracts you. You're fast, precise and happiest when you're closing in on what you want.",
      "strengths": [
        "Laser focus",
        "Quick decisions",
        "Finishes what you start"
      ],
      "watch": [
        "Can tune people out",
        "Impatient with slow progress"
      ]
    },
    "erudition": {
      "title": "The Thinker",
      "desc": "You see the world as a puzzle worth solving. You love learning, spotting patterns and finding the answer nobody else could.",
      "strengths": [
        "Big-picture thinking",
        "Loves to learn",
        "Calm, logical problem-solving"
      ],
      "watch": [
        "Overthinks simple things",
        "Can seem distant when focused"
      ]
    },
    "harmony": {
      "title": "The Connector",
      "desc": "You make any group better. You notice what people need, bring them together and celebrate their wins like your own.",
      "strengths": [
        "Natural team player",
        "Lifts everyone's mood",
        "Great at reading a room"
      ],
      "watch": [
        "Puts others first too often",
        "Hates conflict"
      ]
    },
    "nihility": {
      "title": "The Observer",
      "desc": "You're patient, quiet and more perceptive than people realize. You win by waiting for the right moment.",
      "strengths": [
        "Patient and strategic",
        "Sees through people",
        "Calm in chaos"
      ],
      "watch": [
        "Can come across as cold",
        "Keeps feelings locked away"
      ]
    },
    "preservation": {
      "title": "The Guardian",
      "desc": "You protect the people you love, no matter the cost. Reliable and steady, you're the wall everyone hides behind.",
      "strengths": [
        "Dependable and loyal",
        "Stays calm in emergencies",
        "Keeps every promise"
      ],
      "watch": [
        "Takes on too much",
        "Struggles to let others protect you"
      ]
    },
    "abundance": {
      "title": "The Healer",
      "desc": "You care deeply and can't stand to see anyone hurting. People feel safe around you, and you always know what to say.",
      "strengths": [
        "Kind and empathetic",
        "Brings comfort",
        "Patient listener"
      ],
      "watch": [
        "Neglects your own needs",
        "Takes others' pain personally"
      ]
    },
    "remembrance": {
      "title": "The Keeper",
      "desc": "You treasure moments, memories and the people in them. Sentimental and loyal, you make sure nothing important is forgotten.",
      "strengths": [
        "Deeply loyal",
        "Thoughtful and sentimental",
        "Values every friendship"
      ],
      "watch": [
        "Can dwell on the past",
        "Holds onto things too long"
      ]
    },
    "elation": {
      "title": "The Wildcard",
      "desc": "Life's a show and you're the main act. You're playful, unpredictable and can make anyone laugh, even in the worst moment.",
      "strengths": [
        "Fun and creative",
        "Thinks on your feet",
        "Makes hard times lighter"
      ],
      "watch": [
        "Struggles to take things seriously",
        "Gets bored easily"
      ]
    },
    "pyro": {
      "title": "The Flame",
      "desc": "You're passionate, brave and driven by what you love. When you care about something, you go all in.",
      "strengths": [
        "Courageous",
        "Passionate",
        "Never gives up on a dream"
      ],
      "watch": [
        "Quick temper",
        "Can rush in without a plan"
      ]
    },
    "hydro": {
      "title": "The Tide",
      "desc": "You're adaptable, empathetic and deeply in tune with others' feelings. Like water, you find a way through anything.",
      "strengths": [
        "Empathetic",
        "Adaptable",
        "Fair-minded"
      ],
      "watch": [
        "Absorbs others' moods",
        "Can be indecisive"
      ]
    },
    "anemo": {
      "title": "The Wind",
      "desc": "You're a free spirit who hates being boxed in. You go where life takes you and bring a breath of fresh air to everyone you meet.",
      "strengths": [
        "Free-spirited",
        "Easygoing",
        "Open to new ideas"
      ],
      "watch": [
        "Avoids commitment",
        "Can drift away from plans"
      ]
    },
    "electro": {
      "title": "The Spark",
      "desc": "You're fast, focused and determined to leave a mark. You chase your goals with intensity and don't settle for less.",
      "strengths": [
        "Decisive",
        "Driven",
        "Sharp-minded"
      ],
      "watch": [
        "Impatient",
        "Can be too intense"
      ]
    },
    "dendro": {
      "title": "The Sage",
      "desc": "You're curious, thoughtful and always learning. You grow slowly but deeply, and people come to you for wisdom.",
      "strengths": [
        "Wise",
        "Curious",
        "Patient"
      ],
      "watch": [
        "Overthinks",
        "Can be hard to rush"
      ]
    },
    "cryo": {
      "title": "The Frost",
      "desc": "You look calm and composed on the outside, but you feel things deeply. You carry your burdens quietly and love fiercely.",
      "strengths": [
        "Composed",
        "Loyal",
        "Strong under pressure"
      ],
      "watch": [
        "Hides emotions",
        "Keeps people at a distance"
      ]
    },
    "geo": {
      "title": "The Stone",
      "desc": "You're steady, reliable and true to your word. People build their lives around you because they know you won't crumble.",
      "strengths": [
        "Dependable",
        "Principled",
        "Patient"
      ],
      "watch": [
        "Stubborn",
        "Slow to accept change"
      ]
    }
  },
  "pairs": {
    "destruction": "pyro",
    "hunt": "electro",
    "erudition": "dendro",
    "harmony": "hydro",
    "nihility": "cryo",
    "preservation": "geo",
    "abundance": "hydro",
    "remembrance": "cryo",
    "elation": "anemo"
  }
};
window.HOYO_QUIZ = {
  "length": 12,
  "starrail": [
    {
      "q": "The Astral Express stops at a world nobody has charted. What do you do first?",
      "answers": [
        {
          "t": "Head straight for the biggest threat on the map.",
          "g": {
            "destruction": 2,
            "hunt": 1
          },
          "a": {
            "energy": 2,
            "drive": 1
          }
        },
        {
          "t": "Find the local archive and read everything.",
          "g": {
            "erudition": 2,
            "nihility": 1
          },
          "a": {
            "mind": 2,
            "energy": -1
          }
        },
        {
          "t": "Gather the crew and plan the expedition together.",
          "g": {
            "harmony": 2,
            "preservation": 1
          },
          "a": {
            "social": 2,
            "heart": 1
          }
        },
        {
          "t": "Wander off to find whatever looks the most fun.",
          "g": {
            "elation": 2,
            "remembrance": 1
          },
          "a": {
            "playful": 2,
            "drive": -1
          }
        }
      ]
    },
    {
      "q": "A friend is upset and won't say why. You...",
      "answers": [
        {
          "t": "Sit with them quietly until they're ready.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2,
            "energy": -1
          }
        },
        {
          "t": "Remind them of a happy memory you share.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "social": 1
          }
        },
        {
          "t": "Make them laugh until they forget about it.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2,
            "social": 1
          }
        },
        {
          "t": "Figure out the cause and fix it yourself.",
          "g": {
            "hunt": 2,
            "erudition": 1
          },
          "a": {
            "mind": 1,
            "drive": 1
          }
        }
      ]
    },
    {
      "q": "Pick a weapon for a long journey.",
      "answers": [
        {
          "t": "A huge greatsword. Subtle is overrated.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2,
            "playful": -1
          }
        },
        {
          "t": "A sniper rifle and a lot of patience.",
          "g": {
            "hunt": 2
          },
          "a": {
            "social": -1,
            "drive": 1
          }
        },
        {
          "t": "A shield big enough for two.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Something weird nobody else would pick.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "What scares you the most?",
      "answers": [
        {
          "t": "Being forgotten.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "mind": 1
          }
        },
        {
          "t": "Being too weak to protect anyone.",
          "g": {
            "preservation": 2,
            "destruction": 1
          },
          "a": {
            "heart": 1,
            "drive": 1
          }
        },
        {
          "t": "Never understanding how the universe works.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Nothing, honestly. Fear is just a feeling.",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -1,
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "Your ideal weekend looks like...",
      "answers": [
        {
          "t": "A hike that tests every muscle I have.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 1,
            "drive": 1
          }
        },
        {
          "t": "Training until I land that one perfect technique.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2,
            "social": -1
          }
        },
        {
          "t": "A big group dinner with all my friends.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Sleeping in and not thinking about anything.",
          "g": {
            "nihility": 2
          },
          "a": {
            "energy": -2,
            "drive": -1
          }
        }
      ]
    },
    {
      "q": "Someone on your team makes a costly mistake. You...",
      "answers": [
        {
          "t": "Cover for them and fix it quietly.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 1,
            "social": -1
          }
        },
        {
          "t": "Help them recover and feel better about it.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Turn it into a lesson for the whole team.",
          "g": {
            "harmony": 2,
            "erudition": 1
          },
          "a": {
            "social": 1,
            "mind": 1
          }
        },
        {
          "t": "Laugh it off. Mistakes make the best stories.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "Which Aeon's attention would you want?",
      "answers": [
        {
          "t": "Nanook. Let me burn bright.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Lan. One arrow, one target.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Nous. I want every answer.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Aha. Life should be a show.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "How do you make big decisions?",
      "answers": [
        {
          "t": "Gut feeling, then go all in.",
          "g": {
            "destruction": 2
          },
          "a": {
            "mind": -2,
            "energy": 1
          }
        },
        {
          "t": "Research every option first.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Ask the people I trust most.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Think about what I'd regret not doing.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "mind": 1
          }
        }
      ]
    },
    {
      "q": "You find a mysterious old photograph. You...",
      "answers": [
        {
          "t": "Keep it safe. Every memory matters.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Track down who's in it.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 1,
            "mind": 1
          }
        },
        {
          "t": "Study the background for hidden clues.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Add a funny caption and show everyone.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2,
            "social": 1
          }
        }
      ]
    },
    {
      "q": "Your friends would describe you as...",
      "answers": [
        {
          "t": "The one who never gives up.",
          "g": {
            "destruction": 2,
            "preservation": 1
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "The calm one in a crisis.",
          "g": {
            "nihility": 2,
            "abundance": 1
          },
          "a": {
            "energy": -2
          }
        },
        {
          "t": "The glue that holds us together.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2,
            "heart": 1
          }
        },
        {
          "t": "The one who always has a plan.",
          "g": {
            "erudition": 2,
            "hunt": 1
          },
          "a": {
            "mind": 2
          }
        }
      ]
    },
    {
      "q": "A stranger asks for help with something risky. You...",
      "answers": [
        {
          "t": "Step in front of them. I'll take the risk.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2,
            "energy": 1
          }
        },
        {
          "t": "Help, but on my terms and my timing.",
          "g": {
            "hunt": 2
          },
          "a": {
            "social": -1,
            "drive": 1
          }
        },
        {
          "t": "Patch them up and send them on their way.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Shrug. It's their path, not mine.",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -2
          }
        }
      ]
    },
    {
      "q": "Which place would you live in?",
      "answers": [
        {
          "t": "The Xianzhou Luofu, full of history.",
          "g": {
            "remembrance": 2,
            "harmony": 1
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Herta Space Station, surrounded by research.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Penacony, the land of dreams and parties.",
          "g": {
            "elation": 2,
            "harmony": 1
          },
          "a": {
            "playful": 1,
            "social": 1
          }
        },
        {
          "t": "Belobog, behind the walls that keep people safe.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 1,
            "playful": -1
          }
        }
      ]
    },
    {
      "q": "What kind of music do you like best?",
      "answers": [
        {
          "t": "Loud, heavy and fast.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Quiet ambient tracks while I work.",
          "g": {
            "nihility": 2,
            "erudition": 1
          },
          "a": {
            "energy": -1,
            "mind": 1
          }
        },
        {
          "t": "Songs everyone can sing along to.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Old songs that remind me of good times.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "You've been given a free day on the Express. You spend it...",
      "answers": [
        {
          "t": "Helping Himeko with the coffee machine.",
          "g": {
            "abundance": 2,
            "harmony": 1
          },
          "a": {
            "heart": 1,
            "social": 1
          }
        },
        {
          "t": "Reading every logbook in the archive car.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2,
            "social": -1
          }
        },
        {
          "t": "Pranking March 7th and running away.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Sparring in the training car.",
          "g": {
            "destruction": 2,
            "hunt": 1
          },
          "a": {
            "energy": 1,
            "drive": 1
          }
        }
      ]
    },
    {
      "q": "How do you handle stress?",
      "answers": [
        {
          "t": "Hit the gym and punch it out.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Make a list and work through it.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2,
            "playful": -1
          }
        },
        {
          "t": "Talk it through with a friend.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Accept it. It'll pass like everything else.",
          "g": {
            "nihility": 2
          },
          "a": {
            "energy": -1,
            "heart": -1
          }
        }
      ]
    },
    {
      "q": "What's your role in a group project?",
      "answers": [
        {
          "t": "The leader who keeps everyone motivated.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2,
            "drive": 1
          }
        },
        {
          "t": "The one who quietly does the hardest part.",
          "g": {
            "preservation": 2
          },
          "a": {
            "drive": 1,
            "social": -1
          }
        },
        {
          "t": "The one who checks every fact.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "The one who keeps it from getting boring.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "Pick a superpower.",
      "answers": [
        {
          "t": "Unbreakable skin.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 1,
            "energy": -1
          }
        },
        {
          "t": "Healing anyone with a touch.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Seeing the past of any object.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "mind": 1,
            "heart": 1
          }
        },
        {
          "t": "Teleporting anywhere instantly.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 1,
            "energy": 1
          }
        }
      ]
    },
    {
      "q": "A rival challenges you in public. You...",
      "answers": [
        {
          "t": "Accept on the spot.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2,
            "drive": 1
          }
        },
        {
          "t": "Study them first, then win cleanly.",
          "g": {
            "hunt": 2,
            "erudition": 1
          },
          "a": {
            "mind": 1,
            "drive": 1
          }
        },
        {
          "t": "Turn it into a show for the crowd.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2,
            "social": 1
          }
        },
        {
          "t": "Ignore them. Not worth the energy.",
          "g": {
            "nihility": 2
          },
          "a": {
            "energy": -2
          }
        }
      ]
    },
    {
      "q": "Which of these sounds most like you?",
      "answers": [
        {
          "t": "I'd break the world to save one person.",
          "g": {
            "destruction": 2
          },
          "a": {
            "heart": 1,
            "energy": 1
          }
        },
        {
          "t": "I'd hold the line so others could run.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "I'd record everything so it's never lost.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "mind": 1,
            "heart": 1
          }
        },
        {
          "t": "I'd do whatever makes the best story.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "Your favorite kind of puzzle is...",
      "answers": [
        {
          "t": "A mystery with a hidden culprit.",
          "g": {
            "hunt": 2
          },
          "a": {
            "mind": 1,
            "drive": 1
          }
        },
        {
          "t": "A giant logic problem with one answer.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "A team escape room.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "A riddle with no right answer.",
          "g": {
            "nihility": 2,
            "elation": 1
          },
          "a": {
            "playful": 1,
            "mind": -1
          }
        }
      ]
    },
    {
      "q": "When you win, you...",
      "answers": [
        {
          "t": "Immediately look for a bigger challenge.",
          "g": {
            "destruction": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Thank everyone who helped.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 1,
            "heart": 1
          }
        },
        {
          "t": "Take a picture to remember it.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "playful": 1
          }
        },
        {
          "t": "Celebrate way too loudly.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2,
            "social": 1
          }
        }
      ]
    },
    {
      "q": "When you lose, you...",
      "answers": [
        {
          "t": "Train twice as hard.",
          "g": {
            "destruction": 2,
            "hunt": 1
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Analyze exactly what went wrong.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Check that everyone else is okay.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Shrug. Winning and losing are both illusions.",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -1,
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "What would you protect at any cost?",
      "answers": [
        {
          "t": "My home and the people in it.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "My memories.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "mind": 1
          }
        },
        {
          "t": "My freedom to do what I want.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 1,
            "drive": -1
          }
        },
        {
          "t": "My goal. Nothing gets in the way.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        }
      ]
    },
    {
      "q": "Pick a pet to travel with.",
      "answers": [
        {
          "t": "A loyal guard dog.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "A clever owl.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "A cat that ignores everyone.",
          "g": {
            "nihility": 2
          },
          "a": {
            "social": -2
          }
        },
        {
          "t": "A trash panda that steals snacks.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "A powerful artifact could change the galaxy. You...",
      "answers": [
        {
          "t": "Use it before someone worse does.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 1,
            "drive": 1
          }
        },
        {
          "t": "Study it to understand how it works.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Hide it so no one is ever hurt by it.",
          "g": {
            "preservation": 2,
            "nihility": 1
          },
          "a": {
            "heart": 1,
            "energy": -1
          }
        },
        {
          "t": "Share its power so everyone benefits.",
          "g": {
            "harmony": 2,
            "abundance": 1
          },
          "a": {
            "social": 1,
            "heart": 1
          }
        }
      ]
    },
    {
      "q": "What do you value most in a friend?",
      "answers": [
        {
          "t": "Loyalty.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 1,
            "playful": -1
          }
        },
        {
          "t": "Honesty, even when it hurts.",
          "g": {
            "hunt": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Kindness.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "A good sense of humor.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "How do you feel about rules?",
      "answers": [
        {
          "t": "Good rules keep people safe.",
          "g": {
            "preservation": 2
          },
          "a": {
            "playful": -2,
            "heart": 1
          }
        },
        {
          "t": "Rules are for people without a plan.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 1,
            "playful": 1
          }
        },
        {
          "t": "Rules should be agreed on together.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 1,
            "playful": -1
          }
        },
        {
          "t": "Rules are just suggestions.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "Choose a place to think.",
      "answers": [
        {
          "t": "A rooftop at night, staring at the stars.",
          "g": {
            "nihility": 2
          },
          "a": {
            "energy": -2
          }
        },
        {
          "t": "A quiet library.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2,
            "social": -1
          }
        },
        {
          "t": "An old café where I've made memories.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "energy": -1
          }
        },
        {
          "t": "A busy plaza full of people.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        }
      ]
    },
    {
      "q": "Your biggest strength is...",
      "answers": [
        {
          "t": "Raw power.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Focus.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Empathy.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Imagination.",
          "g": {
            "elation": 2,
            "erudition": 1
          },
          "a": {
            "playful": 1,
            "mind": 1
          }
        }
      ]
    },
    {
      "q": "Your biggest weakness is...",
      "answers": [
        {
          "t": "I push myself too hard.",
          "g": {
            "destruction": 2
          },
          "a": {
            "drive": 1,
            "energy": 1
          }
        },
        {
          "t": "I overthink everything.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "I care about everyone except myself.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "I can't take anything seriously.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "A Stellaron is about to explode nearby. You...",
      "answers": [
        {
          "t": "Charge in and try to contain it.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Put up barriers around the civilians.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Calculate exactly how much time we have.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Grab a front-row seat. This will be historic.",
          "g": {
            "elation": 2,
            "nihility": 1
          },
          "a": {
            "playful": 1,
            "heart": -1
          }
        }
      ]
    },
    {
      "q": "You get to design your own Light Cone. It shows...",
      "answers": [
        {
          "t": "Me standing alone against an army.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "My friends and me laughing together.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "A quiet moment I never want to forget.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "energy": -1
          }
        },
        {
          "t": "Something absurd that makes no sense.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "How do you feel about the future?",
      "answers": [
        {
          "t": "Excited. I'll carve it out myself.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Hopeful, as long as we work together.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 1,
            "heart": 1
          }
        },
        {
          "t": "Uncertain, but that's fine.",
          "g": {
            "nihility": 2
          },
          "a": {
            "energy": -1,
            "drive": -1
          }
        },
        {
          "t": "Nostalgic, oddly. I miss things before they're gone.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1
          }
        }
      ]
    },
    {
      "q": "At a party you're most likely to be...",
      "answers": [
        {
          "t": "Starting a contest of some kind.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 1,
            "playful": 1
          }
        },
        {
          "t": "Making sure everyone has a drink and a seat.",
          "g": {
            "abundance": 2,
            "harmony": 1
          },
          "a": {
            "heart": 1,
            "social": 1
          }
        },
        {
          "t": "In a corner, people-watching.",
          "g": {
            "nihility": 2
          },
          "a": {
            "social": -2
          }
        },
        {
          "t": "The reason the party got weird.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2,
            "social": 1
          }
        }
      ]
    },
    {
      "q": "Which job would you pick?",
      "answers": [
        {
          "t": "Bodyguard.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Bounty hunter.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Doctor.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Historian.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "mind": 1,
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "You discover your hometown is built on a lie. You...",
      "answers": [
        {
          "t": "Burn the lie down and start over.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Expose the truth with evidence.",
          "g": {
            "erudition": 2,
            "hunt": 1
          },
          "a": {
            "mind": 1,
            "drive": 1
          }
        },
        {
          "t": "Protect the people while the truth comes out.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Decide it doesn't change much. Everything is a story.",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -1
          }
        }
      ]
    },
    {
      "q": "Pick a color palette.",
      "answers": [
        {
          "t": "Red and black.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Deep blue and silver.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 1,
            "energy": -1
          }
        },
        {
          "t": "Warm gold and green.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Every neon color at once.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "You can learn one skill instantly. You pick...",
      "answers": [
        {
          "t": "Swordsmanship.",
          "g": {
            "destruction": 2,
            "hunt": 1
          },
          "a": {
            "energy": 1,
            "drive": 1
          }
        },
        {
          "t": "Every language in the galaxy.",
          "g": {
            "erudition": 2,
            "harmony": 1
          },
          "a": {
            "mind": 1,
            "social": 1
          }
        },
        {
          "t": "Medicine.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Stage magic.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "How do you show love?",
      "answers": [
        {
          "t": "By protecting people.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "By remembering the little things.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "mind": 1
          }
        },
        {
          "t": "By spending time together.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "By making people laugh.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 1,
            "social": 1
          }
        }
      ]
    },
    {
      "q": "Your approach to a locked door is...",
      "answers": [
        {
          "t": "Kick it down.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2,
            "mind": -1
          }
        },
        {
          "t": "Pick the lock.",
          "g": {
            "hunt": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Find out who has the key and ask nicely.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Wonder if there's anything worth seeing inside anyway.",
          "g": {
            "nihility": 2
          },
          "a": {
            "drive": -2
          }
        }
      ]
    },
    {
      "q": "Pick a motto.",
      "answers": [
        {
          "t": "Never back down.",
          "g": {
            "destruction": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Know everything.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Together we're stronger.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Nothing really matters.",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -1,
            "drive": -1
          }
        }
      ]
    },
    {
      "q": "You're stranded on a planet for a year. You...",
      "answers": [
        {
          "t": "Build a shelter for everyone stranded with me.",
          "g": {
            "preservation": 2,
            "abundance": 1
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Map the whole planet.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 1,
            "drive": 1
          }
        },
        {
          "t": "Keep a journal of every day.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "mind": 1,
            "energy": -1
          }
        },
        {
          "t": "Start a local festival.",
          "g": {
            "elation": 2,
            "harmony": 1
          },
          "a": {
            "playful": 1,
            "social": 1
          }
        }
      ]
    },
    {
      "q": "What drives you forward?",
      "answers": [
        {
          "t": "Anger at how things are.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "A single goal I won't let go of.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "The people counting on me.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Curiosity.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        }
      ]
    },
    {
      "q": "How do you feel about crowds?",
      "answers": [
        {
          "t": "I love them. More people, more fun.",
          "g": {
            "elation": 2
          },
          "a": {
            "social": 2,
            "playful": 1
          }
        },
        {
          "t": "Fine, if we're all working on something together.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 1
          }
        },
        {
          "t": "I'd rather be alone.",
          "g": {
            "hunt": 2
          },
          "a": {
            "social": -2
          }
        },
        {
          "t": "I don't feel much either way.",
          "g": {
            "nihility": 2
          },
          "a": {
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "A child asks you what the stars are. You...",
      "answers": [
        {
          "t": "Explain fusion in way too much detail.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Tell them a story your parents told you.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Make up something wild and fun.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Tell them the stars are worth protecting.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 1
          }
        }
      ]
    },
    {
      "q": "You're a Stellaron Hunter for a day. Your job is...",
      "answers": [
        {
          "t": "Front-line chaos.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Quietly following the script.",
          "g": {
            "nihility": 2
          },
          "a": {
            "energy": -1,
            "playful": -1
          }
        },
        {
          "t": "Hacking the enemy's systems.",
          "g": {
            "erudition": 2,
            "hunt": 1
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Keeping the team alive.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        }
      ]
    },
    {
      "q": "What makes a good leader?",
      "answers": [
        {
          "t": "Strength.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 1,
            "drive": 1
          }
        },
        {
          "t": "Vision.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 1,
            "drive": 1
          }
        },
        {
          "t": "Listening.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 1,
            "heart": 1
          }
        },
        {
          "t": "Sacrifice.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        }
      ]
    },
    {
      "q": "How do you react to a surprise party for you?",
      "answers": [
        {
          "t": "Cry happy tears and remember it forever.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Thank everyone one by one.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Get suspicious about who organized it.",
          "g": {
            "hunt": 2
          },
          "a": {
            "mind": 1,
            "social": -1
          }
        },
        {
          "t": "Immediately take over and make it even bigger.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2,
            "energy": 1
          }
        }
      ]
    },
    {
      "q": "Pick a food.",
      "answers": [
        {
          "t": "Something extremely spicy.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "A perfectly balanced meal.",
          "g": {
            "erudition": 2,
            "preservation": 1
          },
          "a": {
            "playful": -1,
            "mind": 1
          }
        },
        {
          "t": "Grandma's recipe.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "A weird fusion dish nobody's tried.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "When you're hurt, you...",
      "answers": [
        {
          "t": "Keep fighting anyway.",
          "g": {
            "destruction": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Patch myself up and move on alone.",
          "g": {
            "hunt": 2
          },
          "a": {
            "social": -2
          }
        },
        {
          "t": "Let someone else take care of me for once.",
          "g": {
            "abundance": 2,
            "harmony": 1
          },
          "a": {
            "social": 1,
            "heart": 1
          }
        },
        {
          "t": "Don't really notice.",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -1
          }
        }
      ]
    },
    {
      "q": "You find out a friend lied to you. You...",
      "answers": [
        {
          "t": "Confront them immediately.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Find out why before I react.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Forgive them. People make mistakes.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Remember it, quietly, forever.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "mind": 1,
            "social": -1
          }
        }
      ]
    },
    {
      "q": "Which Express passenger are you most like?",
      "answers": [
        {
          "t": "Dan Heng: quiet and focused.",
          "g": {
            "hunt": 2
          },
          "a": {
            "social": -1,
            "drive": 1
          }
        },
        {
          "t": "March 7th: cheerful and protective.",
          "g": {
            "preservation": 2,
            "elation": 1
          },
          "a": {
            "heart": 1,
            "playful": 1
          }
        },
        {
          "t": "Himeko: wise and caring.",
          "g": {
            "erudition": 2,
            "abundance": 1
          },
          "a": {
            "mind": 1,
            "heart": 1
          }
        },
        {
          "t": "Welt: steady and reliable.",
          "g": {
            "nihility": 2,
            "preservation": 1
          },
          "a": {
            "energy": -1,
            "playful": -1
          }
        }
      ]
    },
    {
      "q": "You get a message from yourself in the future. It says...",
      "answers": [
        {
          "t": "Don't stop. You're almost there.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Remember today.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Nothing you do will change it.",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -1,
            "drive": -1
          }
        },
        {
          "t": "Just trust me and do something stupid.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "Your ideal home has...",
      "answers": [
        {
          "t": "A gym.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 1
          }
        },
        {
          "t": "A library.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "A huge kitchen for feeding friends.",
          "g": {
            "harmony": 2,
            "abundance": 1
          },
          "a": {
            "social": 1,
            "heart": 1
          }
        },
        {
          "t": "A shrine full of keepsakes.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "What would your villain origin story be?",
      "answers": [
        {
          "t": "I got too angry to stop.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "I chased a goal past the point of no return.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "I stopped caring about anything.",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -2
          }
        },
        {
          "t": "I decided the universe needed more chaos.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "Pick a time of day.",
      "answers": [
        {
          "t": "Dawn. A fresh start to conquer.",
          "g": {
            "destruction": 2,
            "hunt": 1
          },
          "a": {
            "drive": 1,
            "energy": 1
          }
        },
        {
          "t": "Afternoon. Busy and social.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Sunset. Beautiful and a little sad.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "energy": -1
          }
        },
        {
          "t": "3 a.m. Weird thoughts only.",
          "g": {
            "nihility": 2,
            "elation": 1
          },
          "a": {
            "playful": 1,
            "mind": -1
          }
        }
      ]
    },
    {
      "q": "Someone gives you a compliment. You...",
      "answers": [
        {
          "t": "Say thanks and keep training.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 1,
            "social": -1
          }
        },
        {
          "t": "Compliment them right back.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Keep the memory to cheer me up later.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Make a joke about it.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "If you led a faction, it would be...",
      "answers": [
        {
          "t": "An army.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "A research academy.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "A hospital.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "A traveling circus.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2,
            "social": 1
          }
        }
      ]
    },
    {
      "q": "A storm hits the city. You...",
      "answers": [
        {
          "t": "Hold up the barricades.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2,
            "drive": 1
          }
        },
        {
          "t": "Treat the injured.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Organize the evacuation.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Watch it from the window. It's kind of beautiful.",
          "g": {
            "nihility": 2
          },
          "a": {
            "energy": -2
          }
        }
      ]
    },
    {
      "q": "You find a lost item on the street. You...",
      "answers": [
        {
          "t": "Track down the owner myself.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 1
          }
        },
        {
          "t": "Hand it to the authorities. That's what they're for.",
          "g": {
            "preservation": 2
          },
          "a": {
            "playful": -1
          }
        },
        {
          "t": "Wonder about the story behind it.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "mind": 1,
            "heart": 1
          }
        },
        {
          "t": "Leave it. It'll find its own way.",
          "g": {
            "nihility": 2
          },
          "a": {
            "drive": -2
          }
        }
      ]
    },
    {
      "q": "What's your relationship with time?",
      "answers": [
        {
          "t": "Every second should be used.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "I love looking back at the past.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "energy": -1
          }
        },
        {
          "t": "I want to understand it scientifically.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "It's just a construct.",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -1,
            "mind": 1
          }
        }
      ]
    },
    {
      "q": "Pick a battle role.",
      "answers": [
        {
          "t": "Damage dealer.",
          "g": {
            "destruction": 2,
            "hunt": 1
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Tank.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 1,
            "drive": 1
          }
        },
        {
          "t": "Healer.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Buffer who makes everyone stronger.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        }
      ]
    },
    {
      "q": "Choose a hobby.",
      "answers": [
        {
          "t": "Martial arts.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 1,
            "drive": 1
          }
        },
        {
          "t": "Archery.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 1,
            "social": -1
          }
        },
        {
          "t": "Scrapbooking.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "playful": 1
          }
        },
        {
          "t": "Improv comedy.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2,
            "social": 1
          }
        }
      ]
    },
    {
      "q": "What do you do when you're bored?",
      "answers": [
        {
          "t": "Find someone to spar with.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Learn something new.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Call a friend.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Cause a little trouble.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "How would you spend a million credits?",
      "answers": [
        {
          "t": "Build a fortress for my friends.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Fund a research expedition.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Give most of it away.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Throw the biggest party in the galaxy.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2,
            "social": 1
          }
        }
      ]
    },
    {
      "q": "What makes you feel safe?",
      "answers": [
        {
          "t": "Being strong enough to handle anything.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 1
          }
        },
        {
          "t": "Having a plan.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Being surrounded by people I trust.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Nothing. Safety is an illusion.",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -1
          }
        }
      ]
    },
    {
      "q": "You're offered immortality. You...",
      "answers": [
        {
          "t": "Take it. More time to get stronger.",
          "g": {
            "destruction": 2,
            "hunt": 1
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Take it to learn everything there is.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Refuse. Memories mean something because they end.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "mind": 1
          }
        },
        {
          "t": "Refuse. Sounds exhausting.",
          "g": {
            "nihility": 2
          },
          "a": {
            "drive": -2
          }
        }
      ]
    },
    {
      "q": "You hear a sad song. You...",
      "answers": [
        {
          "t": "Think of someone I've lost.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Turn it off and focus.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 1,
            "heart": -1
          }
        },
        {
          "t": "Sing along with whoever's nearby.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Feel nothing much.",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -2
          }
        }
      ]
    },
    {
      "q": "You're invited to a dream party in Penacony. You...",
      "answers": [
        {
          "t": "Investigate what's really going on.",
          "g": {
            "hunt": 2,
            "erudition": 1
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Dance until the dream ends.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2,
            "social": 1
          }
        },
        {
          "t": "Keep an eye on my friends so no one gets lost.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Remember every detail. Dreams fade fast.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "mind": 1
          }
        }
      ]
    },
    {
      "q": "How do you prefer to travel?",
      "answers": [
        {
          "t": "Alone, fast and light.",
          "g": {
            "hunt": 2
          },
          "a": {
            "social": -2,
            "drive": 1
          }
        },
        {
          "t": "With a big group.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Slowly, stopping at every landmark.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "energy": -1,
            "heart": 1
          }
        },
        {
          "t": "No plan. Wherever the wind takes me.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2,
            "drive": -1
          }
        }
      ]
    },
    {
      "q": "Pick a symbol.",
      "answers": [
        {
          "t": "A flame.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "An arrow.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "A wall.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 1,
            "playful": -1
          }
        },
        {
          "t": "A mask.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "What do you think of the Aeons?",
      "answers": [
        {
          "t": "I'd fight one if I had to.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "I want to study how they think.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "They're just bigger versions of us.",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -1
          }
        },
        {
          "t": "I hope they're having fun up there.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "You can save only one thing from a burning building. You save...",
      "answers": [
        {
          "t": "A person, obviously.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "A box of old letters.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "A rare book.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "A first-aid kit for everyone outside.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 1,
            "social": 1
          }
        }
      ]
    },
    {
      "q": "Your inner voice mostly says...",
      "answers": [
        {
          "t": "Push harder.",
          "g": {
            "destruction": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Think it through.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Is everyone okay?",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Does any of this matter?",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -1,
            "drive": -1
          }
        }
      ]
    },
    {
      "q": "A friend asks you to keep a dangerous secret. You...",
      "answers": [
        {
          "t": "Keep it. A promise is a promise.",
          "g": {
            "preservation": 2
          },
          "a": {
            "playful": -1,
            "heart": 1
          }
        },
        {
          "t": "Keep it, but quietly prepare for the worst.",
          "g": {
            "hunt": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Help them find a way to share it safely.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 1,
            "heart": 1
          }
        },
        {
          "t": "Forget it on purpose.",
          "g": {
            "nihility": 2
          },
          "a": {
            "drive": -1
          }
        }
      ]
    },
    {
      "q": "Pick a battle cry.",
      "answers": [
        {
          "t": "Burn it all!",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Target locked.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Stand behind me!",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Showtime!",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "Your perfect teammate is...",
      "answers": [
        {
          "t": "Someone as reckless as me.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Someone who never slows me down.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Someone who brings out the best in everyone.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Someone who makes me laugh mid-fight.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "You get to keep one memory forever. It's...",
      "answers": [
        {
          "t": "My biggest victory.",
          "g": {
            "destruction": 2
          },
          "a": {
            "drive": 1
          }
        },
        {
          "t": "The day I met my best friend.",
          "g": {
            "remembrance": 2,
            "harmony": 1
          },
          "a": {
            "heart": 1,
            "social": 1
          }
        },
        {
          "t": "The moment I finally understood something huge.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "A quiet morning with nothing to do.",
          "g": {
            "nihility": 2
          },
          "a": {
            "energy": -2
          }
        }
      ]
    },
    {
      "q": "You're asked to give a speech. You...",
      "answers": [
        {
          "t": "Give a fiery, rousing call to action.",
          "g": {
            "destruction": 2,
            "harmony": 1
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Read precise notes and keep it short.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 1,
            "playful": -1
          }
        },
        {
          "t": "Tell a heartfelt story.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Wing it with jokes.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "What's the worst thing someone could do?",
      "answers": [
        {
          "t": "Hurt the people I protect.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Waste my time.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Erase history.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "mind": 1,
            "heart": 1
          }
        },
        {
          "t": "Be boring.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "What do you look for in a story?",
      "answers": [
        {
          "t": "Epic battles.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "A clever twist.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Found family.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 1,
            "heart": 1
          }
        },
        {
          "t": "A bittersweet ending.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "You notice someone sitting alone at lunch. You...",
      "answers": [
        {
          "t": "Invite them to my table.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Bring them something to eat.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Join them in comfortable silence.",
          "g": {
            "nihility": 2
          },
          "a": {
            "energy": -1,
            "social": -1
          }
        },
        {
          "t": "Leave them be. Maybe they want to be alone.",
          "g": {
            "hunt": 2
          },
          "a": {
            "social": -1
          }
        }
      ]
    },
    {
      "q": "Pick a planet to explore.",
      "answers": [
        {
          "t": "A volcanic world full of monsters.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "A planet-sized library.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "A frozen world with ancient ruins.",
          "g": {
            "remembrance": 2,
            "nihility": 1
          },
          "a": {
            "energy": -1,
            "mind": 1
          }
        },
        {
          "t": "A planet where gravity changes every hour.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "When you're angry, you...",
      "answers": [
        {
          "t": "Explode, then feel better.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Go silent and focus on solving it.",
          "g": {
            "hunt": 2
          },
          "a": {
            "social": -1,
            "drive": 1
          }
        },
        {
          "t": "Write it all down.",
          "g": {
            "remembrance": 2,
            "erudition": 1
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Feel it fade almost immediately.",
          "g": {
            "nihility": 2
          },
          "a": {
            "energy": -2
          }
        }
      ]
    },
    {
      "q": "You'd most like to be remembered as...",
      "answers": [
        {
          "t": "The strongest.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 1,
            "drive": 1
          }
        },
        {
          "t": "The smartest.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "The kindest.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "The most unforgettable.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "How do you feel about change?",
      "answers": [
        {
          "t": "Bring it on.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Only if I can plan for it.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 1,
            "playful": -1
          }
        },
        {
          "t": "I hold on to how things were.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "energy": -1
          }
        },
        {
          "t": "Everything changes eventually. Why fight it?",
          "g": {
            "nihility": 2
          },
          "a": {
            "drive": -2
          }
        }
      ]
    },
    {
      "q": "Pick a magical item.",
      "answers": [
        {
          "t": "A blade that never dulls.",
          "g": {
            "destruction": 2,
            "hunt": 1
          },
          "a": {
            "energy": 1
          }
        },
        {
          "t": "A book that answers any question.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "A locket that holds a memory.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "A coin that always lands on the funniest side.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "Your friends need a ride at 3 a.m. You...",
      "answers": [
        {
          "t": "Grab my keys before they finish asking.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Show up and bring snacks.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 1,
            "social": 1
          }
        },
        {
          "t": "Ask a few questions, then go.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Turn it into an adventure.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "What role do you play in your family?",
      "answers": [
        {
          "t": "The protector.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "The peacemaker.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "The storyteller.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "playful": 1
          }
        },
        {
          "t": "The wild card.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "You meet an enemy who wants to switch sides. You...",
      "answers": [
        {
          "t": "Test them in a fight first.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Watch them closely for a while.",
          "g": {
            "hunt": 2
          },
          "a": {
            "mind": 1,
            "social": -1
          }
        },
        {
          "t": "Welcome them. Everyone deserves a second chance.",
          "g": {
            "abundance": 2,
            "harmony": 1
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Don't really care either way.",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -2
          }
        }
      ]
    },
    {
      "q": "Which word fits you best?",
      "answers": [
        {
          "t": "Fierce.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Precise.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 1,
            "mind": 1
          }
        },
        {
          "t": "Gentle.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Sentimental.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "Pick a final boss to face.",
      "answers": [
        {
          "t": "A giant Doomsday Beast.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "A genius strategist.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "A being made of pure nothingness.",
          "g": {
            "nihility": 2
          },
          "a": {
            "heart": -1,
            "mind": 1
          }
        },
        {
          "t": "A trickster who keeps changing the rules.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "You wake up with amnesia. Your first move is...",
      "answers": [
        {
          "t": "Search for clues about who I am.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1,
            "mind": 1
          }
        },
        {
          "t": "Pick a direction and start walking.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Find people and make friends.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Enjoy the fresh start.",
          "g": {
            "nihility": 2,
            "elation": 1
          },
          "a": {
            "playful": 1,
            "drive": -1
          }
        }
      ]
    },
    {
      "q": "What would you name your starship?",
      "answers": [
        {
          "t": "The Unstoppable.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "The Last Arrow.",
          "g": {
            "hunt": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "The Guardian.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "The Thing That Shouldn't Fly.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "How do you comfort yourself after a long day?",
      "answers": [
        {
          "t": "A hard workout.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 1
          }
        },
        {
          "t": "A good book.",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 1,
            "energy": -1
          }
        },
        {
          "t": "Looking through old photos.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Lying on the floor doing nothing.",
          "g": {
            "nihility": 2
          },
          "a": {
            "energy": -2
          }
        }
      ]
    },
    {
      "q": "A town asks you to stay and be their guardian. You...",
      "answers": [
        {
          "t": "Stay. They need me.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Train them to defend themselves, then leave.",
          "g": {
            "harmony": 2,
            "hunt": 1
          },
          "a": {
            "social": 1,
            "drive": 1
          }
        },
        {
          "t": "Set up a clinic before I go.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Leave. I can't stay anywhere long.",
          "g": {
            "elation": 2,
            "hunt": 1
          },
          "a": {
            "playful": 1,
            "social": -1
          }
        }
      ]
    },
    {
      "q": "You get one question answered by the universe. You ask...",
      "answers": [
        {
          "t": "How do I become stronger?",
          "g": {
            "destruction": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "How does everything work?",
          "g": {
            "erudition": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Will the people I love be okay?",
          "g": {
            "abundance": 2,
            "preservation": 1
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Is there any point to it all?",
          "g": {
            "nihility": 2
          },
          "a": {
            "mind": 1,
            "heart": -1
          }
        }
      ]
    },
    {
      "q": "Which ending do you prefer?",
      "answers": [
        {
          "t": "The hero wins against all odds.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 1,
            "drive": 1
          }
        },
        {
          "t": "Everyone comes home safe.",
          "g": {
            "preservation": 2,
            "abundance": 1
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Everyone remembers what happened.",
          "g": {
            "remembrance": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Nobody saw it coming.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "The Trailblazer asks you to join the crew. You...",
      "answers": [
        {
          "t": "Join. I go where the fight is.",
          "g": {
            "destruction": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Join, but I'll chart my own course.",
          "g": {
            "hunt": 2
          },
          "a": {
            "social": -1,
            "drive": 1
          }
        },
        {
          "t": "Join and immediately start keeping the logbook.",
          "g": {
            "remembrance": 2,
            "erudition": 1
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Join because it sounds hilarious.",
          "g": {
            "elation": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "A new crew member joins the Express, nervous and quiet. You...",
      "answers": [
        {
          "t": "Show them around and introduce everyone.",
          "g": {
            "harmony": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Make sure they've eaten and have a warm bed.",
          "g": {
            "abundance": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Tell them they're safe here, and mean it.",
          "g": {
            "preservation": 2
          },
          "a": {
            "heart": 1,
            "drive": 1
          }
        },
        {
          "t": "Give them space. They'll talk when they want to.",
          "g": {
            "nihility": 2
          },
          "a": {
            "energy": -1,
            "social": -1
          }
        }
      ]
    }
  ],
  "genshin": [
    {
      "q": "You arrive in a new nation of Teyvat. Where do you go first?",
      "answers": [
        {
          "t": "The arena, where the warriors gather.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2,
            "drive": 1
          }
        },
        {
          "t": "The great library.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Up the highest cliff, just to feel the wind.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "drive": -1
          }
        },
        {
          "t": "The busy market and the courthouse.",
          "g": {
            "hydro": 2,
            "geo": 1
          },
          "a": {
            "social": 1,
            "mind": 1
          }
        }
      ]
    },
    {
      "q": "Pick a Vision you'd want to receive.",
      "answers": [
        {
          "t": "Pyro, for passion.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Cryo, for composure.",
          "g": {
            "cryo": 2
          },
          "a": {
            "energy": -2
          }
        },
        {
          "t": "Electro, for resolve.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Geo, for stability.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1,
            "heart": 1
          }
        }
      ]
    },
    {
      "q": "Which Archon's ideal speaks to you?",
      "answers": [
        {
          "t": "Freedom.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "drive": -1
          }
        },
        {
          "t": "Eternity.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 1,
            "playful": -1
          }
        },
        {
          "t": "Wisdom.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Justice.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 1,
            "mind": 1
          }
        }
      ]
    },
    {
      "q": "A festival is happening in town. You...",
      "answers": [
        {
          "t": "Light the biggest firework.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2,
            "playful": 1
          }
        },
        {
          "t": "Play music in the square.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "social": 1
          }
        },
        {
          "t": "Help run a food stall.",
          "g": {
            "geo": 2,
            "hydro": 1
          },
          "a": {
            "social": 1,
            "heart": 1
          }
        },
        {
          "t": "Watch quietly from a balcony.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -2
          }
        }
      ]
    },
    {
      "q": "Pick a weapon.",
      "answers": [
        {
          "t": "Claymore.",
          "g": {
            "pyro": 2,
            "geo": 1
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Bow.",
          "g": {
            "anemo": 2
          },
          "a": {
            "drive": -1,
            "social": -1
          }
        },
        {
          "t": "Polearm.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Catalyst.",
          "g": {
            "dendro": 2,
            "hydro": 1
          },
          "a": {
            "mind": 2
          }
        }
      ]
    },
    {
      "q": "Your friend breaks a promise. You...",
      "answers": [
        {
          "t": "Hold them to it. A deal is a deal.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -2
          }
        },
        {
          "t": "Tell them how it made me feel.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Let it go. People change their minds.",
          "g": {
            "anemo": 2
          },
          "a": {
            "drive": -1,
            "playful": 1
          }
        },
        {
          "t": "Don't say anything, but I remember.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -1,
            "mind": 1
          }
        }
      ]
    },
    {
      "q": "What's your ideal home?",
      "answers": [
        {
          "t": "A cozy house with a fireplace.",
          "g": {
            "pyro": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "A windmill on a hill.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "energy": -1
          }
        },
        {
          "t": "A quiet mountain shrine.",
          "g": {
            "electro": 2,
            "cryo": 1
          },
          "a": {
            "energy": -1,
            "playful": -1
          }
        },
        {
          "t": "A treehouse in the rainforest.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 1,
            "playful": 1
          }
        }
      ]
    },
    {
      "q": "You find a treasure chest guarded by a puzzle. You...",
      "answers": [
        {
          "t": "Smash it open.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2,
            "mind": -1
          }
        },
        {
          "t": "Solve the puzzle properly.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Ask a local for a hint.",
          "g": {
            "hydro": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Leave it for someone who needs it more.",
          "g": {
            "geo": 2
          },
          "a": {
            "heart": 1,
            "drive": -1
          }
        }
      ]
    },
    {
      "q": "Which nation would you live in?",
      "answers": [
        {
          "t": "Mondstadt.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Liyue.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1,
            "drive": 1
          }
        },
        {
          "t": "Inazuma.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 1,
            "playful": -1
          }
        },
        {
          "t": "Fontaine.",
          "g": {
            "hydro": 2
          },
          "a": {
            "social": 1,
            "mind": 1
          }
        }
      ]
    },
    {
      "q": "Which other nation calls to you?",
      "answers": [
        {
          "t": "Sumeru.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Natlan.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Snezhnaya.",
          "g": {
            "cryo": 2
          },
          "a": {
            "energy": -1,
            "social": -1
          }
        },
        {
          "t": "I'd rather keep traveling.",
          "g": {
            "anemo": 2
          },
          "a": {
            "drive": -1,
            "playful": 1
          }
        }
      ]
    },
    {
      "q": "Your best quality is...",
      "answers": [
        {
          "t": "My courage.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "My empathy.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "My discipline.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "My patience.",
          "g": {
            "geo": 2
          },
          "a": {
            "energy": -2
          }
        }
      ]
    },
    {
      "q": "Your worst quality is...",
      "answers": [
        {
          "t": "My temper.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2,
            "heart": -1
          }
        },
        {
          "t": "I can't commit to anything.",
          "g": {
            "anemo": 2
          },
          "a": {
            "drive": -2
          }
        },
        {
          "t": "I keep people at a distance.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -2
          }
        },
        {
          "t": "I overthink everything.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        }
      ]
    },
    {
      "q": "A stranger needs help crossing a dangerous river. You...",
      "answers": [
        {
          "t": "Carry them across myself.",
          "g": {
            "geo": 2
          },
          "a": {
            "heart": 1,
            "energy": 1
          }
        },
        {
          "t": "Freeze the river so we can walk.",
          "g": {
            "cryo": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Glide across and bring back a rope.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Swim with them and keep them calm.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        }
      ]
    },
    {
      "q": "How do you handle conflict?",
      "answers": [
        {
          "t": "Head-on, right now.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Calmly, with facts.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "By listening to both sides.",
          "g": {
            "hydro": 2
          },
          "a": {
            "social": 1,
            "heart": 1
          }
        },
        {
          "t": "By setting clear rules everyone follows.",
          "g": {
            "electro": 2,
            "geo": 1
          },
          "a": {
            "playful": -2
          }
        }
      ]
    },
    {
      "q": "Pick a season.",
      "answers": [
        {
          "t": "Summer.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Spring.",
          "g": {
            "anemo": 2,
            "dendro": 1
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Autumn.",
          "g": {
            "geo": 2
          },
          "a": {
            "energy": -1
          }
        },
        {
          "t": "Winter.",
          "g": {
            "cryo": 2
          },
          "a": {
            "energy": -1,
            "social": -1
          }
        }
      ]
    },
    {
      "q": "What would you do with a Gnosis?",
      "answers": [
        {
          "t": "Study it.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Guard it so no one misuses it.",
          "g": {
            "geo": 2
          },
          "a": {
            "heart": 1,
            "playful": -1
          }
        },
        {
          "t": "Return it to its Archon.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Use it to make my dream unchangeable.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        }
      ]
    },
    {
      "q": "Pick a drink at the tavern.",
      "answers": [
        {
          "t": "Something strong and fiery.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Dandelion wine.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "social": 1
          }
        },
        {
          "t": "Tea, carefully brewed.",
          "g": {
            "geo": 2,
            "electro": 1
          },
          "a": {
            "playful": -1,
            "energy": -1
          }
        },
        {
          "t": "Iced water. Simple.",
          "g": {
            "cryo": 2
          },
          "a": {
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "Your friends would call you...",
      "answers": [
        {
          "t": "The hothead.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "The free spirit.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "The reliable one.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1,
            "heart": 1
          }
        },
        {
          "t": "The mysterious one.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -2
          }
        }
      ]
    },
    {
      "q": "What do you think about destiny?",
      "answers": [
        {
          "t": "I'll forge my own.",
          "g": {
            "pyro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "It's eternal. Accept it.",
          "g": {
            "electro": 2
          },
          "a": {
            "playful": -1,
            "energy": -1
          }
        },
        {
          "t": "Destiny is for people who don't travel.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "drive": -1
          }
        },
        {
          "t": "It can be understood if you study enough.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        }
      ]
    },
    {
      "q": "What role do you play on a team?",
      "answers": [
        {
          "t": "Main damage. Let me at them.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Shield. I keep everyone standing.",
          "g": {
            "geo": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Healer. No one falls on my watch.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Crowd control. I group them up.",
          "g": {
            "anemo": 2
          },
          "a": {
            "mind": 1,
            "playful": 1
          }
        }
      ]
    },
    {
      "q": "A noble insults your friend at a banquet. You...",
      "answers": [
        {
          "t": "Challenge them to a duel.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Respond with a perfectly cold remark.",
          "g": {
            "cryo": 2
          },
          "a": {
            "mind": 1,
            "heart": -1
          }
        },
        {
          "t": "Take my friend somewhere happier.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Remember their name. Deals can be broken.",
          "g": {
            "geo": 2,
            "electro": 1
          },
          "a": {
            "drive": 1
          }
        }
      ]
    },
    {
      "q": "Pick a companion animal.",
      "answers": [
        {
          "t": "A fox.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "A loyal hound.",
          "g": {
            "geo": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "A wise owl.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "A swan.",
          "g": {
            "cryo": 2,
            "hydro": 1
          },
          "a": {
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "How do you spend your Mora?",
      "answers": [
        {
          "t": "Save it carefully. Mora is a contract.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -2
          }
        },
        {
          "t": "Treat my friends.",
          "g": {
            "hydro": 2
          },
          "a": {
            "social": 1,
            "heart": 1
          }
        },
        {
          "t": "Spend it all on an adventure.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Invest in better gear.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        }
      ]
    },
    {
      "q": "What's your fighting style?",
      "answers": [
        {
          "t": "Reckless and explosive.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Swift and precise.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 1,
            "mind": 1
          }
        },
        {
          "t": "Graceful and elegant.",
          "g": {
            "cryo": 2
          },
          "a": {
            "energy": -1,
            "playful": -1
          }
        },
        {
          "t": "Steady and immovable.",
          "g": {
            "geo": 2
          },
          "a": {
            "energy": -2
          }
        }
      ]
    },
    {
      "q": "You see a lonely child in the street. You...",
      "answers": [
        {
          "t": "Buy them a snack and cheer them up.",
          "g": {
            "pyro": 2,
            "hydro": 1
          },
          "a": {
            "heart": 1,
            "social": 1
          }
        },
        {
          "t": "Teach them a song.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "social": 1
          }
        },
        {
          "t": "Help them find their parents.",
          "g": {
            "geo": 2
          },
          "a": {
            "heart": 1,
            "drive": 1
          }
        },
        {
          "t": "Tell them a story about a famous scholar.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 1,
            "heart": 1
          }
        }
      ]
    },
    {
      "q": "Which of these do you most fear?",
      "answers": [
        {
          "t": "Being trapped in one place.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "drive": -1
          }
        },
        {
          "t": "Being forgotten when everything ends.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 1
          }
        },
        {
          "t": "Losing the people I love.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Being ignorant of the truth.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        }
      ]
    },
    {
      "q": "What do you do on a rainy day?",
      "answers": [
        {
          "t": "Dance in it.",
          "g": {
            "anemo": 2,
            "hydro": 1
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Read by the window.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 1,
            "energy": -1
          }
        },
        {
          "t": "Practice indoors anyway.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Sit by the fire.",
          "g": {
            "pyro": 2
          },
          "a": {
            "heart": 1,
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "Pick a landmark.",
      "answers": [
        {
          "t": "Mt. Tianheng.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1
          }
        },
        {
          "t": "The Tree of Wisdom.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Dragonspine.",
          "g": {
            "cryo": 2
          },
          "a": {
            "energy": -1,
            "social": -1
          }
        },
        {
          "t": "The Court of Fontaine.",
          "g": {
            "hydro": 2
          },
          "a": {
            "mind": 1,
            "social": 1
          }
        }
      ]
    },
    {
      "q": "A Hilichurl camp blocks the road. You...",
      "answers": [
        {
          "t": "Charge in.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Sneak around it.",
          "g": {
            "anemo": 2
          },
          "a": {
            "energy": -1,
            "playful": 1
          }
        },
        {
          "t": "Set up a careful ambush.",
          "g": {
            "electro": 2
          },
          "a": {
            "mind": 1,
            "drive": 1
          }
        },
        {
          "t": "Try to understand what they want.",
          "g": {
            "dendro": 2,
            "hydro": 1
          },
          "a": {
            "heart": 1,
            "mind": 1
          }
        }
      ]
    },
    {
      "q": "You're given a day off. You...",
      "answers": [
        {
          "t": "Go on a spontaneous trip.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Practice my craft.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Visit my family.",
          "g": {
            "geo": 2,
            "hydro": 1
          },
          "a": {
            "heart": 1,
            "social": 1
          }
        },
        {
          "t": "Spend it alone, recharging.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -2
          }
        }
      ]
    },
    {
      "q": "What's your relationship with tradition?",
      "answers": [
        {
          "t": "Tradition built everything we have.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -2
          }
        },
        {
          "t": "Some traditions should be burned down.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Traditions should evolve.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 1,
            "playful": 1
          }
        },
        {
          "t": "I don't really follow any.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "Pick a dish.",
      "answers": [
        {
          "t": "Spicy hotpot.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Seafood stew.",
          "g": {
            "hydro": 2
          },
          "a": {
            "social": 1
          }
        },
        {
          "t": "Fine, carefully plated cuisine.",
          "g": {
            "electro": 2,
            "cryo": 1
          },
          "a": {
            "playful": -1
          }
        },
        {
          "t": "Whatever the chef recommends.",
          "g": {
            "anemo": 2
          },
          "a": {
            "drive": -1
          }
        }
      ]
    },
    {
      "q": "When someone is crying, you...",
      "answers": [
        {
          "t": "Hug them.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Make them laugh.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Fix whatever's wrong.",
          "g": {
            "geo": 2
          },
          "a": {
            "drive": 1,
            "heart": 1
          }
        },
        {
          "t": "Stay nearby without saying much.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -1,
            "heart": 1
          }
        }
      ]
    },
    {
      "q": "Which Archon would you follow into battle?",
      "answers": [
        {
          "t": "Mavuika.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Venti.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Raiden Shogun.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Zhongli.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1
          }
        }
      ]
    },
    {
      "q": "Which other Archon would you seek advice from?",
      "answers": [
        {
          "t": "Nahida.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Furina.",
          "g": {
            "hydro": 2
          },
          "a": {
            "social": 1,
            "heart": 1
          }
        },
        {
          "t": "The Tsaritsa.",
          "g": {
            "cryo": 2
          },
          "a": {
            "drive": 1,
            "heart": -1
          }
        },
        {
          "t": "None. I'll figure it out.",
          "g": {
            "anemo": 2
          },
          "a": {
            "drive": -1
          }
        }
      ]
    },
    {
      "q": "What do you write in your journal?",
      "answers": [
        {
          "t": "Battle records.",
          "g": {
            "pyro": 2,
            "electro": 1
          },
          "a": {
            "drive": 1
          }
        },
        {
          "t": "Things I've learned.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "How people made me feel.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Nothing. I don't keep one.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "drive": -1
          }
        }
      ]
    },
    {
      "q": "You're offered a powerful but dangerous deal. You...",
      "answers": [
        {
          "t": "Read every word of the contract.",
          "g": {
            "geo": 2
          },
          "a": {
            "mind": 1,
            "playful": -1
          }
        },
        {
          "t": "Take it if it helps me reach my goal.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Refuse. Freedom matters more.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Take it and burn whoever tricked me.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        }
      ]
    },
    {
      "q": "Pick a sound.",
      "answers": [
        {
          "t": "Crackling fire.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 1
          }
        },
        {
          "t": "Waves on a shore.",
          "g": {
            "hydro": 2
          },
          "a": {
            "energy": -1,
            "heart": 1
          }
        },
        {
          "t": "Wind in the grass.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Thunder.",
          "g": {
            "electro": 2
          },
          "a": {
            "energy": 1,
            "drive": 1
          }
        }
      ]
    },
    {
      "q": "Pick another sound.",
      "answers": [
        {
          "t": "Snow falling.",
          "g": {
            "cryo": 2
          },
          "a": {
            "energy": -2
          }
        },
        {
          "t": "Leaves rustling.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "A temple bell.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1
          }
        },
        {
          "t": "A crowd cheering.",
          "g": {
            "pyro": 2
          },
          "a": {
            "social": 2
          }
        }
      ]
    },
    {
      "q": "How do you react to injustice?",
      "answers": [
        {
          "t": "Fight it on the spot.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Take it to court.",
          "g": {
            "hydro": 2
          },
          "a": {
            "mind": 1,
            "playful": -1
          }
        },
        {
          "t": "Expose it with evidence.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Remember it and act when the time is right.",
          "g": {
            "cryo": 2
          },
          "a": {
            "drive": 1,
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "What kind of leader are you?",
      "answers": [
        {
          "t": "The inspiring one up front.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2,
            "social": 1
          }
        },
        {
          "t": "The strict one with clear orders.",
          "g": {
            "electro": 2
          },
          "a": {
            "playful": -2
          }
        },
        {
          "t": "The fair one who listens.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 1,
            "social": 1
          }
        },
        {
          "t": "I'd rather not lead.",
          "g": {
            "anemo": 2
          },
          "a": {
            "drive": -2
          }
        }
      ]
    },
    {
      "q": "Pick a flower.",
      "answers": [
        {
          "t": "Glaze Lily.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1
          }
        },
        {
          "t": "Windwheel Aster.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Padisarah.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Qingxin.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -1
          }
        }
      ]
    },
    {
      "q": "A friend asks you to run away with them. You...",
      "answers": [
        {
          "t": "Pack immediately.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Ask where, why and for how long.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Remind them of their responsibilities.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -2
          }
        },
        {
          "t": "Go, because they need me.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        }
      ]
    },
    {
      "q": "You find a mysterious ancient ruin. You...",
      "answers": [
        {
          "t": "Map every chamber.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Fight whatever guards it.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Feel sad for the civilization that's gone.",
          "g": {
            "cryo": 2,
            "hydro": 1
          },
          "a": {
            "heart": 1,
            "energy": -1
          }
        },
        {
          "t": "Make sure it's preserved for the future.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1,
            "heart": 1
          }
        }
      ]
    },
    {
      "q": "Pick an instrument.",
      "answers": [
        {
          "t": "Lyre.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Drums.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Shamisen.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 1
          }
        },
        {
          "t": "Guqin.",
          "g": {
            "geo": 2
          },
          "a": {
            "energy": -2
          }
        }
      ]
    },
    {
      "q": "What makes you lose track of time?",
      "answers": [
        {
          "t": "A really good fight.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "A research rabbit hole.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Talking with friends.",
          "g": {
            "hydro": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Watching clouds.",
          "g": {
            "anemo": 2
          },
          "a": {
            "drive": -2
          }
        }
      ]
    },
    {
      "q": "How do you show you care?",
      "answers": [
        {
          "t": "Protecting people.",
          "g": {
            "geo": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Cooking for them.",
          "g": {
            "pyro": 2,
            "hydro": 1
          },
          "a": {
            "heart": 1,
            "social": 1
          }
        },
        {
          "t": "Teaching them something.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Quiet gestures they might not notice.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -1,
            "heart": 1
          }
        }
      ]
    },
    {
      "q": "You're lost in a snowstorm. You...",
      "answers": [
        {
          "t": "Keep walking. I'll get through.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Build a shelter and wait it out.",
          "g": {
            "geo": 2
          },
          "a": {
            "energy": -1
          }
        },
        {
          "t": "Light a fire and keep everyone warm.",
          "g": {
            "pyro": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Stay calm. The cold doesn't bother me.",
          "g": {
            "cryo": 2
          },
          "a": {
            "energy": -2
          }
        }
      ]
    },
    {
      "q": "Pick a time of day.",
      "answers": [
        {
          "t": "Midday.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Dawn.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Dusk.",
          "g": {
            "geo": 2
          },
          "a": {
            "energy": -1
          }
        },
        {
          "t": "Midnight.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -1,
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "Pick a magical skill.",
      "answers": [
        {
          "t": "Seeing the past.",
          "g": {
            "geo": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Reading minds.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Controlling the weather.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Healing water.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        }
      ]
    },
    {
      "q": "Your approach to rules is...",
      "answers": [
        {
          "t": "Follow them to the letter.",
          "g": {
            "electro": 2
          },
          "a": {
            "playful": -2
          }
        },
        {
          "t": "Make fair ones, then keep them.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1
          }
        },
        {
          "t": "Break them for a good reason.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 1,
            "playful": 1
          }
        },
        {
          "t": "What rules?",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "You've wronged someone. You...",
      "answers": [
        {
          "t": "Apologize sincerely.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Make it right through action.",
          "g": {
            "geo": 2
          },
          "a": {
            "drive": 1,
            "heart": 1
          }
        },
        {
          "t": "Feel it deeply but hide it.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -1
          }
        },
        {
          "t": "Admit it loudly and buy them dinner.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 1,
            "social": 1
          }
        }
      ]
    },
    {
      "q": "Pick a pastime.",
      "answers": [
        {
          "t": "Card games like Genius Invokation.",
          "g": {
            "dendro": 2,
            "electro": 1
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Fishing.",
          "g": {
            "geo": 2
          },
          "a": {
            "energy": -2
          }
        },
        {
          "t": "Singing in the square.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "social": 1
          }
        },
        {
          "t": "Swimming.",
          "g": {
            "hydro": 2
          },
          "a": {
            "energy": 1
          }
        }
      ]
    },
    {
      "q": "Which motto fits you?",
      "answers": [
        {
          "t": "Burn bright.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Flow like water.",
          "g": {
            "hydro": 2
          },
          "a": {
            "energy": -1,
            "heart": 1
          }
        },
        {
          "t": "Be like the wind.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Stand like stone.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1,
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "Which motto fits you more?",
      "answers": [
        {
          "t": "Knowledge is power.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Strike once, strike true.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Keep your heart close.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -2
          }
        },
        {
          "t": "Every life is worth saving.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        }
      ]
    },
    {
      "q": "Your dream is to...",
      "answers": [
        {
          "t": "Become the strongest warrior.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 1,
            "drive": 1
          }
        },
        {
          "t": "Understand the world.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Travel everywhere.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Make something that lasts forever.",
          "g": {
            "electro": 2,
            "geo": 1
          },
          "a": {
            "drive": 2
          }
        }
      ]
    },
    {
      "q": "What would you do as an Archon?",
      "answers": [
        {
          "t": "Throw festivals constantly.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Build a nation that never changes.",
          "g": {
            "electro": 2
          },
          "a": {
            "playful": -2
          }
        },
        {
          "t": "Make sure everyone gets a fair trial.",
          "g": {
            "hydro": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Write laws and contracts for everything.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1,
            "mind": 1
          }
        }
      ]
    },
    {
      "q": "You hear a rumor about a hidden treasure. You...",
      "answers": [
        {
          "t": "Go find it right now.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Investigate whether it's real.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Tell my friends and go together.",
          "g": {
            "hydro": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Ignore it. Treasure isn't my thing.",
          "g": {
            "cryo": 2
          },
          "a": {
            "drive": -1
          }
        }
      ]
    },
    {
      "q": "Pick a weather.",
      "answers": [
        {
          "t": "Scorching sun.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Gentle rain.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Windy hills.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Thunderstorms.",
          "g": {
            "electro": 2
          },
          "a": {
            "energy": 1,
            "drive": 1
          }
        }
      ]
    },
    {
      "q": "Pick a home décor style.",
      "answers": [
        {
          "t": "Warm, cluttered and colorful.",
          "g": {
            "pyro": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Minimal and perfect.",
          "g": {
            "electro": 2
          },
          "a": {
            "playful": -2
          }
        },
        {
          "t": "Full of books and plants.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Antique and traditional.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1
          }
        }
      ]
    },
    {
      "q": "Someone you love is keeping a secret from you. You...",
      "answers": [
        {
          "t": "Ask them directly.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Trust they'll tell me when they're ready.",
          "g": {
            "hydro": 2,
            "geo": 1
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Figure it out myself.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Keep my own secrets too.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -2
          }
        }
      ]
    },
    {
      "q": "You're trapped in a time loop. You...",
      "answers": [
        {
          "t": "Accept it. Some moments should last forever.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 1,
            "energy": -1
          }
        },
        {
          "t": "Study the loop until I break it.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Have fun with it.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Protect everyone in it every single time.",
          "g": {
            "geo": 2,
            "hydro": 1
          },
          "a": {
            "heart": 2
          }
        }
      ]
    },
    {
      "q": "What kind of gift do you give?",
      "answers": [
        {
          "t": "Something handmade.",
          "g": {
            "geo": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Something practical.",
          "g": {
            "electro": 2
          },
          "a": {
            "playful": -1
          }
        },
        {
          "t": "A book.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "A surprise trip.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        }
      ]
    },
    {
      "q": "How do you prepare for a big battle?",
      "answers": [
        {
          "t": "I don't. I just go.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2,
            "mind": -1
          }
        },
        {
          "t": "Train until it's perfect.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Study the enemy.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Make sure everyone has healing supplies.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        }
      ]
    },
    {
      "q": "Which word describes you?",
      "answers": [
        {
          "t": "Fiery.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Free.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Cool.",
          "g": {
            "cryo": 2
          },
          "a": {
            "energy": -1,
            "social": -1
          }
        },
        {
          "t": "Steady.",
          "g": {
            "geo": 2
          },
          "a": {
            "energy": -1,
            "playful": -1
          }
        }
      ]
    },
    {
      "q": "You're invited to perform on stage. You...",
      "answers": [
        {
          "t": "Steal the show.",
          "g": {
            "pyro": 2,
            "hydro": 1
          },
          "a": {
            "social": 2,
            "energy": 1
          }
        },
        {
          "t": "Play a song I wrote.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Refuse politely.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -2
          }
        },
        {
          "t": "Rehearse for weeks first.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        }
      ]
    },
    {
      "q": "Pick a companion for a long trip.",
      "answers": [
        {
          "t": "Paimon. Loud but loyal.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "social": 1
          }
        },
        {
          "t": "A scholar who knows every ruin.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "A bodyguard who never sleeps.",
          "g": {
            "geo": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Nobody. I travel alone.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -2
          }
        }
      ]
    },
    {
      "q": "What do you think of the gods?",
      "answers": [
        {
          "t": "They should earn our respect.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 1
          }
        },
        {
          "t": "They're people too, with their own burdens.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "I want to know how they think.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "I'd rather not owe them anything.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        }
      ]
    },
    {
      "q": "Your perfect evening is...",
      "answers": [
        {
          "t": "A bonfire party.",
          "g": {
            "pyro": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Stargazing on a cliff.",
          "g": {
            "anemo": 2
          },
          "a": {
            "energy": -1,
            "playful": 1
          }
        },
        {
          "t": "A tea ceremony.",
          "g": {
            "electro": 2,
            "geo": 1
          },
          "a": {
            "playful": -1
          }
        },
        {
          "t": "A quiet walk in the snow.",
          "g": {
            "cryo": 2
          },
          "a": {
            "energy": -2
          }
        }
      ]
    },
    {
      "q": "A storm destroys a village. You...",
      "answers": [
        {
          "t": "Rebuild it stone by stone.",
          "g": {
            "geo": 2
          },
          "a": {
            "drive": 1,
            "heart": 1
          }
        },
        {
          "t": "Treat the injured.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Figure out how to stop it happening again.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Cheer everyone up while they rebuild.",
          "g": {
            "anemo": 2,
            "pyro": 1
          },
          "a": {
            "playful": 1,
            "social": 1
          }
        }
      ]
    },
    {
      "q": "Pick a battle cry.",
      "answers": [
        {
          "t": "Burn!",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Be gone!",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Judgment!",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Petrify!",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1
          }
        }
      ]
    },
    {
      "q": "When you're stressed, you...",
      "answers": [
        {
          "t": "Train it out.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Take a walk outside.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "energy": -1
          }
        },
        {
          "t": "Read about something unrelated.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Withdraw for a while.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -2
          }
        }
      ]
    },
    {
      "q": "Pick a fairy tale ending.",
      "answers": [
        {
          "t": "The dragon is slain.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "The hero and the villain become friends.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "The princess leaves to see the world.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "The kingdom stands for a thousand years.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1
          }
        }
      ]
    },
    {
      "q": "How do you feel about change?",
      "answers": [
        {
          "t": "Love it.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Hate it. Things should stay as they are.",
          "g": {
            "electro": 2
          },
          "a": {
            "playful": -2
          }
        },
        {
          "t": "It's how we learn.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Slowly. Carefully.",
          "g": {
            "geo": 2
          },
          "a": {
            "energy": -2
          }
        }
      ]
    },
    {
      "q": "Pick a job in Teyvat.",
      "answers": [
        {
          "t": "Adventurers' Guild member.",
          "g": {
            "pyro": 2,
            "anemo": 1
          },
          "a": {
            "energy": 1,
            "playful": 1
          }
        },
        {
          "t": "Akademiya researcher.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Judge in the Court of Fontaine.",
          "g": {
            "hydro": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Liyue merchant.",
          "g": {
            "geo": 2
          },
          "a": {
            "drive": 1
          }
        }
      ]
    },
    {
      "q": "Pick another job in Teyvat.",
      "answers": [
        {
          "t": "Shrine maiden.",
          "g": {
            "electro": 2
          },
          "a": {
            "playful": -1
          }
        },
        {
          "t": "Fatui diplomat.",
          "g": {
            "cryo": 2
          },
          "a": {
            "heart": -1,
            "mind": 1
          }
        },
        {
          "t": "Bard.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Blacksmith.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 1,
            "drive": 1
          }
        }
      ]
    },
    {
      "q": "You wake up in a strange world with no memory. You...",
      "answers": [
        {
          "t": "Find people and ask questions.",
          "g": {
            "hydro": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "Explore every direction.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "drive": 1
          }
        },
        {
          "t": "Search for books or records.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Stay calm and observe.",
          "g": {
            "cryo": 2
          },
          "a": {
            "energy": -2
          }
        }
      ]
    },
    {
      "q": "Pick a guardian beast.",
      "answers": [
        {
          "t": "A Saurian.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "A dragon of water.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Dvalin.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "A stone qilin.",
          "g": {
            "geo": 2
          },
          "a": {
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "What would your Constellation be named after?",
      "answers": [
        {
          "t": "A blazing star.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "A loyal guardian.",
          "g": {
            "geo": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "A wandering bird.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "A cold, distant moon.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -2
          }
        }
      ]
    },
    {
      "q": "A friend is about to make a big mistake. You...",
      "answers": [
        {
          "t": "Stop them, even if they get mad.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Explain why it's a mistake.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Support them either way.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Let them learn on their own.",
          "g": {
            "anemo": 2
          },
          "a": {
            "drive": -1
          }
        }
      ]
    },
    {
      "q": "You have the power to freeze one moment forever. You...",
      "answers": [
        {
          "t": "Do it. Some things shouldn't change.",
          "g": {
            "electro": 2
          },
          "a": {
            "playful": -1,
            "drive": 1
          }
        },
        {
          "t": "Don't. Life needs to move.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Freeze a moment with someone I love.",
          "g": {
            "cryo": 2,
            "hydro": 1
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Study what happens to time first.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        }
      ]
    },
    {
      "q": "Pick a place to sleep.",
      "answers": [
        {
          "t": "Under the stars.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "By a campfire.",
          "g": {
            "pyro": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "In my own bed. Routine matters.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1
          }
        },
        {
          "t": "Anywhere quiet and dark.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -1
          }
        }
      ]
    },
    {
      "q": "What's your relationship with the past?",
      "answers": [
        {
          "t": "I honor it.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1,
            "heart": 1
          }
        },
        {
          "t": "I learn from it.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "I leave it behind.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "drive": -1
          }
        },
        {
          "t": "It still hurts sometimes.",
          "g": {
            "cryo": 2
          },
          "a": {
            "heart": 1,
            "social": -1
          }
        }
      ]
    },
    {
      "q": "You're asked to keep watch all night. You...",
      "answers": [
        {
          "t": "Stay sharp the entire time.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "Keep the fire going and tell stories.",
          "g": {
            "pyro": 2
          },
          "a": {
            "social": 1
          }
        },
        {
          "t": "Read under the moonlight.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Sit quietly and enjoy the silence.",
          "g": {
            "cryo": 2
          },
          "a": {
            "energy": -2
          }
        }
      ]
    },
    {
      "q": "How do you win an argument?",
      "answers": [
        {
          "t": "Louder.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Better evidence.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "I don't. I find a compromise.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 1,
            "social": 1
          }
        },
        {
          "t": "I don't argue. I just do what I said.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        }
      ]
    },
    {
      "q": "Pick a gem.",
      "answers": [
        {
          "t": "Ruby.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 1
          }
        },
        {
          "t": "Topaz.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1
          }
        },
        {
          "t": "Sapphire.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Amethyst.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 1
          }
        }
      ]
    },
    {
      "q": "Pick another gem.",
      "answers": [
        {
          "t": "Emerald.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "Jade.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Diamond.",
          "g": {
            "cryo": 2
          },
          "a": {
            "energy": -1
          }
        },
        {
          "t": "Amber.",
          "g": {
            "geo": 2
          },
          "a": {
            "heart": 1
          }
        }
      ]
    },
    {
      "q": "You see a creature in pain. You...",
      "answers": [
        {
          "t": "Heal it.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Study what hurt it.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Hunt whatever did it.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Carry it somewhere safe.",
          "g": {
            "geo": 2
          },
          "a": {
            "heart": 1,
            "drive": 1
          }
        }
      ]
    },
    {
      "q": "What do you want people to say about you?",
      "answers": [
        {
          "t": "They never gave up.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "They were kind.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "They lived freely.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "They kept every promise.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1,
            "heart": 1
          }
        }
      ]
    },
    {
      "q": "You're offered a seat on a council of elders. You...",
      "answers": [
        {
          "t": "Accept. Someone has to keep things stable.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1,
            "drive": 1
          }
        },
        {
          "t": "Accept and shake things up.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Decline. I'd rather be out exploring.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Accept, but only to protect the people.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        }
      ]
    },
    {
      "q": "Your sword breaks mid-battle. You...",
      "answers": [
        {
          "t": "Keep fighting with my fists.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Calmly switch to a backup plan.",
          "g": {
            "electro": 2
          },
          "a": {
            "mind": 1,
            "energy": -1
          }
        },
        {
          "t": "Shield myself until help arrives.",
          "g": {
            "geo": 2
          },
          "a": {
            "energy": -1
          }
        },
        {
          "t": "Use the wind to escape.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        }
      ]
    },
    {
      "q": "What's the best way to learn?",
      "answers": [
        {
          "t": "By doing.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 1
          }
        },
        {
          "t": "By reading.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "By talking to people.",
          "g": {
            "hydro": 2
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "By practicing the same thing a thousand times.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        }
      ]
    },
    {
      "q": "You receive a letter with no name. You...",
      "answers": [
        {
          "t": "Analyze the handwriting.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Feel a little thrilled by the mystery.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Keep it safely in a drawer.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -1
          }
        },
        {
          "t": "Show it to friends and guess together.",
          "g": {
            "hydro": 2
          },
          "a": {
            "social": 2
          }
        }
      ]
    },
    {
      "q": "How do you treat someone who hates you?",
      "answers": [
        {
          "t": "Try to understand why.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 1,
            "mind": 1
          }
        },
        {
          "t": "Fight them if I have to.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Ignore them completely.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -2
          }
        },
        {
          "t": "Stay polite. Respect is a contract.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1
          }
        }
      ]
    },
    {
      "q": "Pick a sky.",
      "answers": [
        {
          "t": "A blazing red sunset.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "A clear blue sky.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "A sky full of falling stars.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 1,
            "playful": 1
          }
        },
        {
          "t": "A violet storm.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 1
          }
        }
      ]
    },
    {
      "q": "Pick a place to train.",
      "answers": [
        {
          "t": "A volcano.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "A frozen lake.",
          "g": {
            "cryo": 2
          },
          "a": {
            "energy": -1
          }
        },
        {
          "t": "A dojo.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "A quarry.",
          "g": {
            "geo": 2
          },
          "a": {
            "drive": 1
          }
        }
      ]
    },
    {
      "q": "What would make you leave home forever?",
      "answers": [
        {
          "t": "A chance to see the world.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Someone I love needing me.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "A duty I can't refuse.",
          "g": {
            "electro": 2,
            "geo": 1
          },
          "a": {
            "drive": 1,
            "playful": -1
          }
        },
        {
          "t": "Nothing. I'd never leave.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -1,
            "energy": -1
          }
        }
      ]
    },
    {
      "q": "How do you feel about Paimon?",
      "answers": [
        {
          "t": "Best travel buddy ever.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 2
          }
        },
        {
          "t": "Emergency food.",
          "g": {
            "pyro": 2
          },
          "a": {
            "playful": 1,
            "heart": -1
          }
        },
        {
          "t": "I want to know what Paimon actually is.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Protective. Nobody touches Paimon.",
          "g": {
            "geo": 2,
            "hydro": 1
          },
          "a": {
            "heart": 2
          }
        }
      ]
    },
    {
      "q": "Pick an ending to your journey.",
      "answers": [
        {
          "t": "A final duel with my rival.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Reuniting with my family.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 2
          }
        },
        {
          "t": "Settling down somewhere peaceful.",
          "g": {
            "geo": 2
          },
          "a": {
            "energy": -1
          }
        },
        {
          "t": "There's no ending. I keep traveling.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "drive": -1
          }
        }
      ]
    },
    {
      "q": "Which Traveler would you rather be?",
      "answers": [
        {
          "t": "Aether, calm and quiet.",
          "g": {
            "cryo": 2,
            "geo": 1
          },
          "a": {
            "energy": -1
          }
        },
        {
          "t": "Lumine, warm and steady.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "Either, as long as I get to explore.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        },
        {
          "t": "Whichever one fights better.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        }
      ]
    },
    {
      "q": "You learn the sky is fake. You...",
      "answers": [
        {
          "t": "Tear it down.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 2
          }
        },
        {
          "t": "Learn everything about who made it.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "Keep it secret to protect people's peace.",
          "g": {
            "cryo": 2
          },
          "a": {
            "heart": -1,
            "mind": 1
          }
        },
        {
          "t": "Keep living freely under it anyway.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1
          }
        }
      ]
    },
    {
      "q": "Your relationship with your Vision is...",
      "answers": [
        {
          "t": "It's proof of my ambition.",
          "g": {
            "electro": 2
          },
          "a": {
            "drive": 2
          }
        },
        {
          "t": "It's a gift I want to deserve.",
          "g": {
            "hydro": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "It's just a tool.",
          "g": {
            "cryo": 2
          },
          "a": {
            "heart": -1
          }
        },
        {
          "t": "It's part of who I am, like my bones.",
          "g": {
            "geo": 2
          },
          "a": {
            "playful": -1
          }
        }
      ]
    },
    {
      "q": "Pick a final gift for the Traveler.",
      "answers": [
        {
          "t": "A blade I forged myself.",
          "g": {
            "pyro": 2
          },
          "a": {
            "energy": 1,
            "drive": 1
          }
        },
        {
          "t": "A book of everything I know.",
          "g": {
            "dendro": 2
          },
          "a": {
            "mind": 2
          }
        },
        {
          "t": "A promise to always be there.",
          "g": {
            "geo": 2
          },
          "a": {
            "heart": 1
          }
        },
        {
          "t": "A song written just for them.",
          "g": {
            "anemo": 2
          },
          "a": {
            "playful": 1,
            "heart": 1
          }
        }
      ]
    },
    {
      "q": "Pick the scene that feels most like you.",
      "answers": [
        {
          "t": "A crowded tavern late at night.",
          "g": {
            "pyro": 2,
            "anemo": 1
          },
          "a": {
            "social": 2
          }
        },
        {
          "t": "A rain-soaked courtroom.",
          "g": {
            "hydro": 2
          },
          "a": {
            "mind": 1
          }
        },
        {
          "t": "A moonlit temple.",
          "g": {
            "electro": 2
          },
          "a": {
            "energy": -1
          }
        },
        {
          "t": "A quiet frozen forest.",
          "g": {
            "cryo": 2
          },
          "a": {
            "social": -2
          }
        }
      ]
    }
  ]
};
