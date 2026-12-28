// Episode 1: Det. Rad Cunningham - Complete 3-Visit Case Data (Moonbeam City Edition)
window.EPISODE_1 = {
  id: "ep1",
  num: 1,
  clientName: "Det. Rad Cunningham",
  shortName: "DET. RAD",
  speakerKey: "rad",
  origin: "Moonbeam City PD",
  tabLabel: "CASE FILE #001 • MCPD",
  avatar: "assets/rad/portrait_0.webp",
  summary: "Stripped of his badge after a 2:00 AM cruiser sabotage meltdown. Peel back the neon bravado to reach the overworked try-hard underneath.",
  wrongMatchLines: [
    "Definitely weird, even for Moonbeam City, but those two lines don't actually contradict each other.",
    "Hmm, no. Those records actually line up. Keep scanning for where his story clashes with the precinct.",
    "Not a contradiction. Keep scanning his file before he knocks."
  ],
  wrongSoloLine: "Aggressively dramatic, yes, but not a standalone red flag. Look for obvious forgeries or invalid intake entries.",
  rulebook: [],
  visits: [
    // =========================================================================
    // EPISODE 1 - VISIT 1: "The Try-Hard & The Golden Boy"
    // =========================================================================
    {
      num: 1,
      title: "The Try-Hard & The Golden Boy",
      startTrust: 60,
      waitingRoom: [
        "Rad is loudly asking the receptionist if the office has any glass-block walls or an indoor waterfall he can lean against.",
        "Rad is aggressively snapping his fingers to the faint smooth-jazz elevator music, trying to look \"effortlessly dangerous.\"",
        "Rad just whispered \"Showtime, Radster\" into the waiting-room mirror and adjusted his purple lapel. He's coming in."
      ],
      forcedEntryLine: {
        s: "rad", body: "standing_4", port: "portrait_1", kBody: "standing_2", kPort: "portrait_3", sfx: "knock",
        t: "*The door swings open a beat too fast. Rad pauses for dramatic backlighting that isn't there and smirks.* \"Hope your notepad is fireproof, Doc. The Radster doesn't do *small* breakthroughs.\""
      },
      docs: [
        {
          id: "rad_v1_intake",
          tab: "Self-Intake",
          title: "MCPD Self-Intake Form",
          subtitle: "Filled out on neon-bordered precinct stationery",
          fields: [
            { id: "r1_name", label: "Client Name", value: "Det. Rad Cunningham" },
            { id: "r1_date", label: "Appointment", value: "Tuesday, Oct 14, 10:00 AM" },
            { id: "r1_stand", label: "Precinct Standing", value: "Co-Lead Alpha Detective & Chief Pizzaz Miller's Most Trusted Tactical Advisor." },
            { id: "r1_emerg", label: "Emergency Contact", value: "My Keytar (\"Synthia\", she's always plugged in for me)." },
            { id: "r1_cowork", label: "Coworker Dynamics", value: "Smooth, mature professionalism. Det. Dazzle Novak and I share a healthy, mutual respect, zero bad blood." },
            { id: "r1_reason", label: "Reason for Referral", value: "Routine executive wellness check for high-performing mavericks who care too much about justice." },
            { id: "r1_med", label: "Medical Notes", value: "Mild carpal tunnel from aggressive finger-gunning; allergic to beige decor." }
          ]
        },
        {
          id: "rad_v1_pizzaz",
          tab: "Pizzaz Memo",
          title: "Chief Pizzaz Miller's Mandatory Psych Referral",
          subtitle: "MCPD Internal: Smells faintly of scotch and hairspray",
          sharpieTutorial: "DOC, COMPARE HIS DELUSIONAL \"PRECINCT STANDING\" ON TAB 1 TO MY DUTY STATUS LINE RIGHT HERE. HE MONITORS A FAX MACHINE!! - PIZZAZ",
          fields: [
            { id: "r1_ref", label: "Referring Supervisor", value: "Chief Pizzaz Miller, Moonbeam City Police Department" },
            { id: "r1_duty", label: "Current Duty Status", value: "Stripped of field badge Oct 9. Assigned to Evidence Filing & Precinct Fax-Machine Monitoring until further notice." },
            { id: "r1_inc", label: "Triggering Incident (Oct 11)", value: "Caught on security footage sneaking into the MCPD garage at 2:00 AM to spray-paint \"LOSER\" onto Det. Dazzle Novak's cruiser and swap his siren audio for a looping baby crying. When confronted, Rad dove into a decorative palm planter and screamed \"I'M A SHARK!\" for eleven minutes." },
            { id: "r1_budget", label: "Budget Note", value: "The Mayor's insurance auditor made me send him here. Fix his pathetic little meltdown so I don't hear him whining outside my office door. Do NOT clear him today." }
          ]
        },
        {
          id: "rad_v1_packet",
          tab: "Commendations",
          title: "MCPD Personnel & Commendation Packet",
          subtitle: "Paper-clipped by Rad with a shiny silver star",
          fields: [
            { id: "r1_log", label: "Performance Log (Oct 1–10)", value: "Filed 42 consecutive incident reports on time; zero civilian property destruction." },
            { id: "r1_dazzle", label: "Dazzle Comparison Sheet (Stapled by Rad)", value: "Dazzle drove a speedboat through the Moonbeam Mall food court last Tuesday and got a Key to the City. Unbelievable." },
            { id: "r1_cert", label: "Precinct Excellence Certificate", value: "\"Det. Rad Cunningham is hereby named Sexiest, Most Competent Cop in Moonbeam City. Better than Dazzle in every way. Signed: Chief Pizazz Miler (100% Real)\" [written in neon-teal marker]" },
            { id: "r1_item", label: "Confiscated Desk Item", value: "One laminated seating chart titled \"Who Gets Invited to Dazzle's Circuit Lake Yacht Party (Not Me).\"" }
          ]
        }
      ],
      clues: [
        {
          id: "r1_c_fax",
          type: "pair",
          pair: ["r1_stand", "r1_duty"],
          title: "Fax-Machine Alpha",
          desc: "Claims to be Pizzaz's \"Co-Lead Alpha Detective,\" but Pizzaz stripped his badge on Oct 9 and stuck him on Fax-Machine Monitoring."
        },
        {
          id: "r1_c_siren",
          type: "pair",
          pair: ["r1_cowork", "r1_inc"],
          title: "The Crying-Baby Siren Sabotage",
          desc: "Claims \"healthy, mutual respect\" with Dazzle, yet broke into the garage at 2 AM to vandalize Dazzle's cruiser and screamed \"I'M A SHARK!\" in a fern."
        },
        {
          id: "r1_c_forgery",
          type: "solo",
          target: "r1_cert",
          title: "The \"Pizazz Miler\" Forgery",
          desc: "Forged a \"Sexiest, Most Competent Cop\" certificate signed \"Chief Pizazz Miler (100% Real)\" in neon-teal marker."
        },
        {
          id: "r1_c_keytar",
          type: "solo",
          target: "r1_emerg",
          title: "Keytar Emergency Contact",
          desc: "Listed his keytar (\"Synthia\") as his emergency contact, an obvious red flag with zero human support on file."
        }
      ],
      warmup: {
        lines: [
          { s: "rad", body: "props_5", port: "portrait_0", kBody: "idle_6", kPort: "portrait_0",
            t: "\"Whoa. Okay. Not a single neon tube. Zero indoor palm trees. No glass-block accent wall. Just... aggressive mahogany. Are you *sure* you're licensed in Moonbeam City, Krista?\"" },
          { s: "krista", body: "reactions_3", port: "portrait_7", rBody: "casual_0", rPort: "portrait_0",
            t: "\"Fully licensed, Detective. Turns out people actually open up a little faster when they aren't being blinded by hot-pink mood lighting.\"" },
          { s: "rad", body: "swagger_0", port: "portrait_1", kBody: "idle_0", kPort: "portrait_0",
            t: "\"Speak for yourself! A sleek predator like me thrives in magenta backlighting. Look, Pizzaz probably sent over some wild paperwork, she's intimidated by my tactical aura, so let's knock this out in five minutes.\"" }
        ],
        choices: [
          {
            label: "\"Five minutes might be pushing it, takes at least ten to unpack diving into a palm planter.\"",
            tag: "Dry Wit", tagKind: "key", trustDelta: 5,
            lines: [
              { s: "rad", body: "panic_0", port: "portrait_3", kBody: "reactions_3", kPort: "portrait_7",
                t: "\"W-WHOA! First of all, that was a *tactical concealment roll*! Second of all, the potting soil was damp, which compromised my traction!\"" },
              { s: "krista", body: "idle_3", port: "portrait_0", rBody: "sulking_0", rPort: "portrait_2",
                t: "\"Noted. Why don't we take a breath and talk about how you actually ended up in my chair?\"" }
            ]
          },
          {
            label: "\"Take your time, Rad. Nobody in here is going to yell or compare you to anyone else.\"",
            tag: "Warm", tagKind: "gentle", trustDelta: 10,
            lines: [
              { s: "rad", body: "panic_1", port: "portrait_3", kBody: "idle_7", kPort: "portrait_0",
                t: "\"Heh. Well... good! Because there's nobody to compare me to anyway. Especially not certain over-moisturized detectives who skate by on bone structure.\"" },
              { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "casual_4", rPort: "portrait_6",
                t: "\"Sounds like it's been a pretty brutal couple of weeks at the precinct.\"" }
            ]
          },
          {
            label: "\"Chief Miller mandated a full evaluation, Detective. We're using the whole session.\"",
            tag: "Firm", tagKind: "press", trustDelta: -5,
            lines: [
              { s: "rad", body: "sulking_7", port: "portrait_2", kBody: "action_5", kPort: "portrait_2",
                t: "\"Ugh. Pure clipboard energy. You sound just like Chrysalis Tate reminding me to read Miranda rights. Fine. Do your worst.\"" }
            ]
          }
        ]
      },
      waves: [
        {
          title: "WAVE 1: Behind the \"Alpha Maverick\"",
          sub: "Peel back Rad's inflated job title and see what he hides behind",
          cards: [
            {
              id: "r1_w1_advisor",
              title: "Ask about being Pizzaz's \"Most Trusted Advisor\"",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "idle_0", rPort: "portrait_0",
                  t: "\"Your intake sheet lists you as Chief Miller's 'Most Trusted Tactical Advisor.' Sounds like a massive load at MCPD.\"" },
                { s: "rad", body: "swagger_2", port: "portrait_0", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"Massive, Krista. Herculean. Pizzaz leans on me for everything, high-stakes intelligence feeds, rapid incoming transmissions, executive strategy. She just gave me an official Excellence Certificate last week!\"" },
                { s: "krista", body: "props_0", port: "portrait_2", rBody: "swagger_5", rPort: "portrait_1",
                  t: "\"Rapid incoming transmissions.\"" },
                { s: "rad", body: "idle_4", port: "portrait_1", kBody: "idle_6", kPort: "portrait_1",
                  t: "\"Cutting-edge stuff! Top-secret thermal paper! You wouldn't understand the pressure of being the *real* star of the precinct.\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Fax-Machine Alpha",
                  reqClue: "r1_c_fax", isBreakthrough: true, trustDelta: 10, btTitle: "FAX-MACHINE ALPHA",
                  lines: [
                    { s: "krista", body: "action_0", port: "portrait_4", rBody: "panic_7", rPort: "portrait_3",
                      t: "\"Thermal paper, as in the precinct fax machine? Chief Miller's memo says she pulled your badge on October 9th and put you on Evidence Filing and Fax Monitoring.\"" },
                    { s: "rad", body: "panic_3", port: "portrait_3", kBody: "reactions_3", kPort: "portrait_0",
                      t: "\"HEY! Do you have *any* idea how many crucial municipal faxes come through that tray?! One paper jam and. okay, fine! It's mostly coupons for a sushi place on Fifth!\"" },
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "sulking_6", rPort: "portrait_6",
                      t: "\"You don't have to inflate your title for me, Rad. Getting benched to a fax machine after filing forty-two clean reports is humiliating.\"" },
                    { s: "rad", body: "sincere_0", port: "portrait_6", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"...Wait. You actually noticed I filed forty-two reports? Nobody even *looks* at those. Pizzaz used my last three as coasters for her morning scotch.\"" }
                  ]
                },
                {
                  label: "Present Receipt: The \"Pizazz Miler\" Forgery",
                  reqClue: "r1_c_forgery", isBreakthrough: true, trustDelta: 10, btTitle: "SELF-MADE AWARD",
                  lines: [
                    { s: "rad", body: "props_0", altBody: "altprops_2", port: "portrait_1", kBody: "action_2", kPort: "portrait_2",
                      t: "\"Right here, Doc! Signed and sealed! Totally authentic precinct gold!\"" },
                    { s: "krista", body: "props_2", port: "portrait_2", rBody: "panic_2", rPort: "portrait_3",
                      t: "\"Naming yourself 'Sexiest, Most Competent Cop', signed *Chief Pizazz Miler*, spelled wrong, in neon-teal marker?\"" },
                    { s: "rad", body: "angry_1", port: "portrait_3", kBody: "idle_7", kPort: "portrait_5",
                      t: "\"Maybe her hand cramped from admiring my work ethic! You're not a handwriting analyst, Krista!\"" },
                    { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "crying_1", rPort: "portrait_6",
                      t: "\"No, I'm a therapist. When someone writes themselves an award from their boss, it usually means they're starving for somebody to notice they're trying.\"" },
                    { s: "rad", body: "crying_5", port: "portrait_6", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"...If I don't write it down myself, nobody in that building will ever say it out loud. Not once.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"It wears on you when hard work goes unseen.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "krista", body: "idle_3", port: "portrait_0", rBody: "idle_5", rPort: "portrait_0",
                      t: "\"Sounds like you put a huge amount of pride into your work, and it wears on you when nobody notices.\"" },
                    { s: "rad", body: "swagger_4", port: "portrait_1", kBody: "idle_6", kPort: "portrait_1",
                      t: "\"Unseen? Please. I'm a blinding flash of competence. Pizzaz just plays hard-to-get with her praise.\"" }
                  ]
                },
                {
                  label: "Direct Press: \"Tell me what you're really assigned to.\"",
                  tag: "Press", tagKind: "press", trustDelta: -10,
                  lines: [
                    { s: "krista", body: "action_5", port: "portrait_4", rBody: "angry_0", rPort: "portrait_4",
                      t: "\"I don't think you're Chief Miller's top advisor at all, Rad. What are you actually assigned to right now?\"" },
                    { s: "rad", body: "angry_7", port: "portrait_4", kBody: "reactions_0", kPort: "portrait_3",
                      t: "\"Excuse me?! Calling a seasoned detective a liar without a shred of proof?! Unbelievable! Just like Pizzaz!\"" }
                  ]
                }
              ]
            },
            {
              id: "r1_w1_reports",
              title: "Bring up his 42 clean incident reports",
              intro: [
                { s: "krista", body: "idle_4", port: "portrait_0", rBody: "casual_4", rPort: "portrait_0",
                  t: "\"I actually read your log in the packet. Forty-two consecutive reports filed on time, zero civilian property damage. That's solid police work.\"" },
                { s: "rad", body: "sincere_0", port: "portrait_6", kBody: "idle_7", kPort: "portrait_7",
                  t: "\"...Wait. You're not doing a bit right now? You actually read the log?\"" },
                { s: "krista", body: "props_6", port: "portrait_7", rBody: "sulking_1", rPort: "portrait_2",
                  t: "\"I read everything in the folder. Most of Moonbeam City seems to treat basic competence like an optional hobby.\"" },
                { s: "rad", body: "angry_1", port: "portrait_4", kBody: "idle_5", kPort: "portrait_0",
                  t: "\"Tell me about it! I show up early, I iron my lapels, I actually fill out arrest forms, and what does it get me? Nothing!\"" }
              ],
              responses: [
                {
                  label: "\"Doing the unglamorous work while louder people get credit burns you out fast.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "rad", body: "sincere_1", port: "portrait_7", kBody: "reactions_7", kPort: "portrait_0",
                      t: "\"...Yeah. Literally feels like I'm losing my mind watching it happen every single day.\"" }
                  ]
                },
                {
                  label: "\"To be fair, 'Filled Out Form 109-B Correctly' is a tough billboard.\"",
                  tag: "Dry Wit", tagKind: "key", trustDelta: 5,
                  lines: [
                    { s: "rad", body: "swagger_7", port: "portrait_1", kBody: "reactions_3", kPort: "portrait_7",
                      t: "\"See?! Meanwhile some guy blows up a frozen-yogurt kiosk and gets a parade!\"" }
                  ]
                }
              ]
            },
            {
              id: "r1_w1_support",
              title: "Ask who he vents to after work",
              isKey: true,
              intro: [
                { s: "krista", body: "idle_5", port: "portrait_1", rBody: "idle_0", rPort: "portrait_0",
                  t: "\"When a shift goes sideways and you clock out, who do you actually call or grab a drink with?\"" },
                { s: "rad", body: "swagger_5", port: "portrait_1", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"Oh, don't worry about the Radster's social calendar, Doc. VIP booths, velvet ropes, a whole inner circle who totally text me back.\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Keytar Emergency Contact",
                  reqClue: "r1_c_keytar", isBreakthrough: true, trustDelta: 10, btTitle: "SYNTHIA THE KEYTAR",
                  lines: [
                    { s: "krista", body: "props_5", port: "portrait_5", rBody: "panic_5", rPort: "portrait_3",
                      t: "\"Out of that whole inner circle, you listed your keytar, 'Synthia', as your emergency contact. Aside from not being an actual human being, that sounds like a pretty quiet apartment.\"" },
                    { s: "rad", body: "crying_6", altBody: "altprops_4", port: "portrait_6", kBody: "reactions_2", kPort: "portrait_5",
                      t: "\"...Hey, Synthia's got a really warm bass patch, okay? When I eat microwave Salisbury steak at nine, she doesn't tell me I'm 'trying too hard' or leave me off the yacht list.\"" },
                    { s: "krista", body: "idle_7", port: "portrait_0", rBody: "sincere_0", rPort: "portrait_6",
                      t: "\"Being surrounded by coworkers all day and still feeling like nobody's in your corner is brutal, Rad.\"" }
                  ]
                },
                {
                  label: "\"It gets lonely performing 'cool' all day just to survive at work.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "rad", body: "panic_1", port: "portrait_3", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"Perform? Nah, this is ninety-eight percent organic swagger. Maybe two percent hair mousse.\"" }
                  ]
                }
              ]
            }
          ]
        },
        {
          title: "WAVE 2: The Dazzle Novak Meltdown",
          sub: "Stop dancing around the elephant in the neon-lit room",
          cards: [
            {
              id: "r1_w2_dazzle",
              title: "Bring up \"healthy, mutual respect\" with Dazzle Novak",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "casual_5", rPort: "portrait_0",
                  t: "\"Let's talk about October 11th. You wrote that you and Detective Novak share 'healthy, mutual respect' and zero bad blood.\"" },
                { s: "rad", body: "idle_2", port: "portrait_0", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"One hundred percent! Water under the neon bridge! Look, does Dazzle stumble ass-backwards into glory while I get screamed at for breathing too loud? Sure. Do I care? *Not even a little!*\"" },
                { s: "krista", body: "action_7", port: "portrait_7", rBody: "angry_5", rPort: "portrait_4",
                  t: "\"Your eye just twitched.\"" },
                { s: "rad", body: "angry_4", port: "portrait_4", kBody: "reactions_0", kPort: "portrait_3",
                  t: "\"THAT'S A DRY CONTACT LENS, KRISTA! He drove a speedboat through the Moonbeam Mall food court (killed an Auntie Anne's, flooded a Wetzel's) and got a KEY TO THE CITY! How is that fair?!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Crying-Baby Siren Sabotage",
                  reqClue: "r1_c_siren", isBreakthrough: true, trustDelta: 15, btTitle: "ROOT DRIVER UNLOCKED",
                  lines: [
                    { s: "krista", body: "action_0", port: "portrait_4", rBody: "panic_0", rPort: "portrait_3",
                      t: "\"Is that why cameras caught you at 2:00 AM spray-painting 'LOSER' on Dazzle's cruiser, wiring a crying-baby tape into his siren, and diving into a palm planter screaming 'I'M A SHARK!'?\"" },
                    { s: "rad", body: "idle_4", port: "portrait_3", kBody: "reactions_3", kPort: "portrait_0",
                      t: "\"WAIT A SECOND, that siren prank was *comedic gold*! And the planter was. the security guard had a really bright flashlight!\"" },
                    { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "crying_1", rPort: "portrait_6",
                      t: "\"Rad, listen to yourself. You aren't crazy or evil. You're exhausted from watching a guy put in zero effort and take everything you're killing yourself to earn.\"" },
                    { s: "rad", body: "crying_0", port: "portrait_5", kBody: "idle_7", kPort: "portrait_5",
                      t: "\"...God. I stood there at two in the morning with Krylon on my knuckles thinking Pizzaz would finally respect me. Dazzle didn't even notice, he thought it said 'LOVER' and winked at me.\"" },
                    { s: "krista", body: "idle_7", port: "portrait_0", rBody: "crying_7", rPort: "portrait_6",
                      t: "\"Tragicomic, sure. More importantly, trying to tear Dazzle down only ever hurts you.\"" }
                  ]
                },
                {
                  label: "Press Hard: \"Vandalizing a cruiser is petty, juvenile sabotage.\"",
                  tag: "Press", tagKind: "press", trustDelta: -15,
                  lines: [
                    { s: "rad", body: "angry_2", port: "portrait_4", kBody: "action_4", kPort: "portrait_3",
                      t: "\"Oh, awesome! Pile on Rad! Go ahead and high-five Dazzle on your way out!\"" }
                  ]
                },
                {
                  label: "\"Watching someone coast on charm while you grind is infuriating.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "rad", body: "sulking_2", port: "portrait_2", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"Resentful? Nah. Just... deeply, spiritually nauseated by his jawline. Totally under control.\"" }
                  ]
                }
              ]
            },
            {
              id: "r1_w2_pizzaz",
              title: "Ask about chasing Chief Pizzaz Miller's approval",
              intro: [
                { s: "krista", body: "idle_5", port: "portrait_1", rBody: "panic_2", rPort: "portrait_3",
                  t: "\"You seem terrified of Chief Miller and desperate for her approval at the exact same time.\"" },
                { s: "rad", body: "panic_1", port: "portrait_3", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"Terrified? No! Healthy respect for a woman who keeps a loaded crossbow behind her liquor cart. If she ever said 'Good work, Rad,' I'd black out from serotonin on the linoleum.\"" }
              ],
              responses: [
                {
                  label: "\"Chasing approval from someone who refuses to give it is what's draining you.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "rad", body: "sincere_0", port: "portrait_6", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"...Huh. Nobody's ever put it like that. Usually they just tell me to shut up.\"" }
                  ]
                },
                {
                  label: "\"Pizzaz would definitely deny that workers' comp claim.\"",
                  tag: "Dry Wit", tagKind: "key", trustDelta: 5,
                  lines: [
                    { s: "rad", body: "swagger_7", port: "portrait_1", kBody: "reactions_3", kPort: "portrait_7",
                      t: "\"Oh, immediately. She'd charge me for scuffing the wax.\"" }
                  ]
                }
              ]
            },
            {
              id: "r1_w2_yacht",
              title: "Ask about the Circuit Lake Yacht seating chart",
              intro: [
                { s: "krista", body: "action_7", port: "portrait_7", rBody: "panic_5", rPort: "portrait_3",
                  t: "\"Quick question on the laminated seating chart in your file: 'Who Gets Invited to Dazzle's Circuit Lake Yacht Party.'\"" },
                { s: "rad", body: "panic_3", port: "portrait_3", kBody: "props_7", kPort: "portrait_0",
                  t: "\"Purely investigative! I didn't *want* to go on his dumb yacht with the hot tub and the dolphin-shaped ice luge!\"" },
                { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "crying_1", rPort: "portrait_6",
                  t: "\"It's okay to admit it stings when the whole office gets invited somewhere and you're left out, Rad.\"" },
                { s: "rad", body: "sulking_6", port: "portrait_6", kBody: "idle_7", kPort: "portrait_5",
                  t: "\"...I even bought boat shoes, Krista. Pastel teal loafers. Never even took the cardboard out of the toes.\"" }
              ],
              responses: [
                {
                  label: "\"Leaving the cardboard in says everything. You deserve real invitations.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "rad", body: "sincere_3", port: "portrait_7", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"...Thanks, Doc. Maybe I'll wear 'em somewhere that doesn't require an ice luge.\"" }
                  ]
                }
              ]
            }
          ]
        }
      ],
      eval: {
        drivers: [
          { id: "d_true", text: "Resentful Overcompensation & Craving Validation", requiresBreakthrough: true, correct: true },
          { id: "d_w1", text: "Genuine Sociopathic Hatred of Watercraft" },
          { id: "d_w2", text: "Uncontrollable Apex-Shark Instincts" },
          { id: "d_w3", text: "Pure, Unprovoked Office Vandalism" }
        ],
        focuses: [
          { id: "f_true", text: "Separate Self-Worth from Dazzle's Scoreboard & Pizzaz's Praise", correct: true },
          { id: "f_w1", text: "Approve Immediate Return to Armed Field Duty" },
          { id: "f_w2", text: "Confiscate Purple Suit & Keytar Indefinitely" }
        ],
        stamps: [
          { id: "APPROVED", label: "APPROVED", cls: "approved" },
          { id: "ONGOING", label: "ONGOING CARE", cls: "ongoing", correct: true },
          { id: "HOLD", label: "HOLD / DENY", cls: "hold" }
        ],
        winHeading: "Exact Clinical Match!",
        winVerdict: "Smart clinical call. Rad stays on desk duty with ongoing care while starting real clinical work.",
        winMemos: [
          { from: "Next-Morning Slip: Chief Pizzaz Miller", text: "Doc, I don't know what shrink sorcery you pulled, but Cunningham didn't leave a single passive-aggressive sticky note on Dazzle's locker today. He just sat at the fax machine, did his filing, and only muttered \"I'm not a shark, I'm a person\" twice. Keep him in that chair. - Pizzaz" }
        ],
        failHeading: "Chart Rejected: Insufficient Basis",
        failVerdict: "Either you cleared Rad right after his garage meltdown or missed the real driver behind Program/Dazzle resentment.",
        failMemos: [
          { from: "Chief Pizzaz Miller", text: "ARE YOU KIDDING ME?! Either you cleared a man who dove into my favorite fern or you completely missed why he's losing his mind over Dazzle! Read my referral memo again!" },
          { from: "Dr. Krista's Sticky Note", sticky: true, text: "Note to self: Rad's Intake Form clashes hard with Pizzaz's Referral Memo, pin those receipts at the Prep Desk and spring them when he brags about being \"Co-Lead Alpha\" or claims \"zero bad blood\" with Dazzle. Stamp ONGOING CARE while he stays on desk duty." }
        ],
        walkoutLines: [
          { s: "rad", body: "angry_0", port: "portrait_4", kBody: "action_4", kPort: "portrait_3",
            t: "\"Forget this! Beige office, zero neon, and you're treating me just like Pizzaz! I'm going back to the Moonbeam Mall where people appreciate a guy in shoulder pads!\"" }
        ]
      }
    },

    // =========================================================================
    // EPISODE 1 - VISIT 2: "Neon Mirrors & Glass Blocks"
    // =========================================================================
    {
      num: 2,
      title: "Neon Mirrors & Glass Blocks",
      startTrust: 58,
      waitingRoom: [
        "Rad is nervously tapping his knees while staring at a crumpled precinct mixer flyer.",
        "Rad asked the receptionist if Dr. Krista \"seemed disappointed\" in him this week.",
        "Rad took off his sunglasses, put them back on, then shoved them into his pocket."
      ],
      forcedEntryLine: {
        s: "rad", body: "standing_3", port: "portrait_6", kBody: "standing_3", kPort: "portrait_0", sfx: "knock",
        t: "*A tentative knock. Rad steps in without the doorframe pose.* \"Hey, Doc. Clock hit ten. Hope I'm not interrupting anything... deeply beige.\""
      },
      docs: [
        {
          id: "rad_v2_log",
          tab: "Weekly Log",
          title: "Rad's \"Self-Actualization\" Log",
          subtitle: "Homework: written on the back of blank MCPD parking citations",
          fields: [
            { id: "r2_mood", label: "Weekly Mood Score", value: "10/10. Unbothered. Zen. Totally above precinct drama." },
            { id: "r2_diet", label: "Diet & Sleep", value: "Slept 7 hours; upgraded from microwave Salisbury steak to actual rotisserie chicken." },
            { id: "r2_social", label: "Precinct Social Progress", value: "Crushed the MCPD Fall Mixer at the Moonbeam Mall! Worked the room like a natural; everybody loved hanging with the Radster." },
            { id: "r2_mug", label: "Impulse Control Win", value: "Dazzle accidentally drank out of my \"World's Most Tactical Cop\" mug and I DIDN'T scream. Just bleached it later." },
            { id: "r2_team", label: "Teamwork Reflection", value: "I don't need partners or friends. I'm a solitary neon wolf who prefers flying solo." }
          ]
        },
        {
          id: "rad_v2_tate",
          tab: "Tate's Note",
          title: "Det. Chrysalis Tate's Confidential Note",
          subtitle: "Slipped under Krista's door in crisp, exhausted handwriting",
          fields: [
            { id: "r2_tate_from", label: "From", value: "Det. Chrysalis Tate, MCPD. Friday, Oct 17" },
            { id: "r2_case449", label: "Case File #449 Note", value: "Rad actually helped me crack a legitimate jewelry-fencing ring using his obsessive filing system. Impressive, until Pizzaz walked by, and Rad shoved me out of frame, grabbed a megaphone, and took 100% of the credit. When Pizzaz rolled her eyes anyway, he looked like someone kicked his dog." },
            { id: "r2_fountain", label: "After-Hours Sighting (11:15 PM)", value: "Saw Rad sitting alone by the Moonbeam Mall indoor fountain after closing, softly playing sad minor chords on his keytar while eating cold curly fries. He pretended he was \"doing undercover surveillance on the mall koi.\"" },
            { id: "r2_ps", label: "Chrysalis's Postscript", value: "He's a nightmare half the time, yet I know what it feels like to be invisible here. Under all the scheming, he's terrified that if he's normal, nobody will remember he was in the room." }
          ]
        },
        {
          id: "rad_v2_mixer",
          tab: "Mixer Report",
          title: "Moonbeam Mall Mixer & Facility Report",
          subtitle: "MCPD Social Committee",
          fields: [
            { id: "r2_event", label: "Event", value: "Annual MCPD Fall Mixer. Moonbeam Mall Atrium (Oct 16)" },
            { id: "r2_exp", label: "Expense Line", value: "$4,200 on dry-ice fog machines; $1,900 on shrimp towers (Dazzle ate two entire tiers)." },
            { id: "r2_booth", label: "Mall Security Incident #812", value: "At 8:10 PM, Rad tried to join Chief Pizzaz and Dazzle's VIP table. Pizzaz looked dead at him and said, \"Thanks, waiter, two more gimlets, wait, oh, it's Chad.\" Rad whispered \"It's Rad,\" then locked himself inside an unplugged photo booth behind the Orange Julius for fifty minutes." },
            { id: "r2_jan", label: "Attendant Note", value: "Mall janitor slipped him a wet napkin under the curtain. \"Sounded like he was practicing cool comebacks while crying.\"" },
            { id: "r2_rsvp", label: "Altered RSVP Header", value: "\"CO-HOST & LIFE OF THE PARTY: RAD CUNNINGHAM (Everybody's Favorite!)\" [scrawled over the printed banner in trembling cyan highlighter]" }
          ]
        }
      ],
      clues: [
        {
          id: "r2_c_koi",
          type: "pair",
          pair: ["r2_mood", "r2_fountain"],
          title: "Midnight Keytar by the Fountain",
          desc: "Claims \"10/10 Unbothered Zen,\" yet Chrysalis saw him alone at the closed mall playing sad chords on his keytar with cold curly fries."
        },
        {
          id: "r2_c_chad",
          type: "pair",
          pair: ["r2_social", "r2_booth"],
          title: "The \"Waiter / Chad\" Photo Booth",
          desc: "Claims he crushed the mixer, yet Pizzaz called him \"Chad\" the waiter and he hid in an unplugged photo booth for 50 minutes."
        },
        {
          id: "r2_c_mega",
          type: "pair",
          pair: ["r2_team", "r2_case449"],
          title: "The Megaphone Credit Steal",
          desc: "Claims he's a \"solitary wolf,\" yet solved Case #449 with Chrysalis and shoved her aside with a megaphone chasing Pizzaz's attention."
        },
        {
          id: "r2_c_rsvp",
          type: "solo",
          target: "r2_rsvp",
          title: "Highlighter Co-Host Forgery",
          desc: "Scrawled \"CO-HOST & LIFE OF THE PARTY: RAD CUNNINGHAM\" over the printed mixer sheet in cyan highlighter."
        }
      ],
      warmup: {
        highTrustLines: [
          { s: "rad", body: "sincere_4", port: "portrait_7", kBody: "idle_3", kPort: "portrait_7",
            t: "\"Hey, Doc. Notice anything different? No sunglasses indoors. Figured I'd try letting a human being look at my eyeballs. Still feels deeply illegal, though.\"" },
          { s: "krista", body: "props_6", port: "portrait_7", rBody: "sincere_3", rPort: "portrait_7",
            t: "\"Look at that, real eye contact, *and* you upgraded from microwave Salisbury steak to rotisserie chicken. That's momentum.\"" }
        ],
        lowTrustLines: [
          { s: "rad", body: "sulking_0", port: "portrait_2", kBody: "idle_6", kPort: "portrait_0",
            t: "\"Alright, I showed up. Didn't vandalize a single car, didn't hide in a shrub. Are we gonna do the part where you call me a joke?\"" },
          { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "sulking_2", rPort: "portrait_2",
            t: "\"Last week got rough, Rad, and I'm not here to pile on you. You put real work in this week, let's talk about what really happened.\"" }
        ],
        choices: [
          {
            label: "\"Hold on, Dazzle used your '#1 Cop' mug and you didn't blow up? Give yourself credit!\"",
            tag: "Warm", tagKind: "gentle", trustDelta: 10,
            lines: [
              { s: "rad", body: "props_7", altBody: "altprops_7", port: "portrait_1", kBody: "reactions_3", kPort: "portrait_7",
                t: "\"Right?! Two weeks ago I'd throw a stapler through drywall! Instead I smiled, waited till he left, and soaked it in industrial bleach for four hours. Growth!\"" }
            ]
          },
          {
            label: "\"Writing homework on blank parking citations is peak Moonbeam City.\"",
            tag: "Dry Wit", tagKind: "key", trustDelta: 5,
            lines: [
              { s: "rad", body: "idle_5", port: "portrait_0", kBody: "reactions_3", kPort: "portrait_0",
                t: "\"Hey, I'm on desk duty. I've got a stack of 'em two feet tall. Might as well monetize my feelings.\"" }
            ]
          },
          {
            label: "\"How did it actually feel walking back into the precinct this week?\"",
            tag: "Check-In", tagKind: "key", trustDelta: 5,
            lines: [
              { s: "rad", body: "sulking_6", port: "portrait_6", kBody: "idle_7", kPort: "portrait_5",
                t: "\"Weird. Like trying to act normal in a sitcom where everybody already decided you're the guy who slips on the banana peel.\"" }
            ]
          }
        ]
      },
      waves: [
        {
          title: "WAVE 1: The Cost of Trying Too Hard",
          sub: "Dig beneath Rad's \"Life of the Party\" and \"Solitary Wolf\" masks",
          cards: [
            {
              id: "r2_w1_mixer",
              title: "Ask about the Moonbeam Mall Mixer",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "casual_0", rPort: "portrait_0",
                  t: "\"Your log says you crushed the MCPD Fall Mixer at the Moonbeam Mall. Worked the room like a natural?\"" },
                { s: "rad", body: "swagger_0", port: "portrait_1", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"Oh, total magnetism, Krista. Practically the Co-Host! Mingling right at Pizzaz's VIP table, she even called out to me across the atrium!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: The \"Waiter / Chad\" Photo Booth",
                  reqClue: "r2_c_chad", isBreakthrough: true, trustDelta: 10, btTitle: "CALLED \"CHAD\"",
                  lines: [
                    { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "panic_0", rPort: "portrait_3",
                      t: "\"Rad... the security report says Pizzaz mistook you for a waiter, called you *'Chad,'* and you hid inside an unplugged photo booth behind the Orange Julius for fifty minutes.\"" },
                    { s: "rad", body: "crying_0", port: "portrait_5", kBody: "props_5", kPort: "portrait_5",
                      t: "\"The janitor told?! We had a *moment*! ...God, yeah. Six years at MCPD, Krista, and she thought my purple jacket was a catering uniform. Dazzle didn't even laugh, he just asked if I had crab puffs.\"" },
                    { s: "krista", body: "idle_7", port: "portrait_5", rBody: "crying_7", rPort: "portrait_6",
                      t: "\"Working beside someone for years and having them look right through you? Anyone would want to vanish behind a curtain.\"" }
                  ]
                },
                {
                  label: "Present Receipt: Highlighter Co-Host Forgery",
                  reqClue: "r2_c_rsvp", isBreakthrough: true, trustDelta: 5, btTitle: "UNINVITED CO-HOST",
                  lines: [
                    { s: "krista", body: "action_2", port: "portrait_2", rBody: "panic_2", rPort: "portrait_3",
                      t: "\"Was 'Co-Host & Life of the Party' the part you wrote over the banner in shaking cyan highlighter?\"" },
                    { s: "rad", body: "sulking_6", port: "portrait_6", kBody: "idle_7", kPort: "portrait_5",
                      t: "\"...Nobody asked me to co-host. Nobody even left me a chair. You happy?\"" },
                    { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "crying_1", rPort: "portrait_6",
                      t: "\"No, it breaks my heart a little. You shouldn't have to write your own name onto the guest list just to feel welcome.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"Work mixers are brutal when you feel on the outside.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "rad", body: "swagger_2", port: "portrait_0", kBody: "idle_6", kPort: "portrait_1",
                      t: "\"Outside? Please. I *am* the inside. Too busy networking to sit down.\"" }
                  ]
                },
                {
                  label: "Direct Press: \"Show me you didn't embarrass yourself.\"",
                  tag: "Press", tagKind: "press", trustDelta: -10,
                  lines: [
                    { s: "rad", body: "angry_7", port: "portrait_4", kBody: "action_5", kPort: "portrait_2",
                      t: "\"Oh, a guy can't have one good night without you assuming he bombed?! Show me proof or drop it!\"" }
                  ]
                }
              ]
            },
            {
              id: "r2_w1_tate",
              title: "Ask about Case File #449 with Chrysalis Tate",
              isKey: true,
              intro: [
                { s: "krista", body: "idle_5", port: "portrait_1", rBody: "sulking_0", rPort: "portrait_2",
                  t: "\"You wrote that you're a 'solitary neon wolf' who prefers flying solo. What happened on Thursday's jewelry-fencing case?\"" },
                { s: "rad", body: "idle_4", port: "portrait_0", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"Lone predator, Doc. Partners like Chrysalis Tate just slow down my instincts with 'statutes' and 'admissible evidence.'\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: The Megaphone Credit Steal",
                  reqClue: "r2_c_mega", isBreakthrough: true, trustDelta: 10, btTitle: "CHRYSALIS & THE MEGAPHONE",
                  lines: [
                    { s: "krista", body: "action_0", port: "portrait_4", rBody: "panic_1", rPort: "portrait_3",
                      t: "\"Chrysalis says your filing system actually cracked that case wide open, until Pizzaz walked by, and you shoved Chrysalis aside with a megaphone to take 100% of the credit.\"" },
                    { s: "rad", body: "panic_3", port: "portrait_3", kBody: "idle_7", kPort: "portrait_5",
                      t: "\"You only get a *three-second window* before Pizzaz locks her office door! ...And then she rolled her eyes anyway, and Chrysalis wouldn't look at me all shift. I blew the one person who respected my work.\"" },
                    { s: "krista", body: "props_7", port: "portrait_0", rBody: "sincere_0", rPort: "portrait_6",
                      t: "\"That's the whole trap right there, Rad. Turning every moment into a scramble for Pizzaz's spotlight pushes away the people who actually see you.\"" }
                  ]
                },
                {
                  label: "\"Cracking a fencing ring through clean detective work proves you've got skill.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "rad", body: "sincere_1", port: "portrait_7", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"...Yeah. Honestly, for twenty minutes before I blew it, it felt awesome.\"" }
                  ]
                }
              ]
            },
            {
              id: "r2_w1_mirror",
              title: "Compare how Pizzaz treats Chrysalis too",
              intro: [
                { s: "krista", body: "idle_3", port: "portrait_0", rBody: "casual_7", rPort: "portrait_6",
                  t: "\"Have you noticed Chrysalis gets overlooked by Chief Miller just as much as you do?\"" },
                { s: "rad", body: "sincere_0", port: "portrait_6", kBody: "props_7", kPort: "portrait_0",
                  t: "\"...Okay, yeah, Pizzaz does call her 'Intern' even though she's been a detective two years. She just sighs and drinks black coffee while I try to launch indoor fireworks. Put side by side, I look unhinged.\"" }
              ],
              responses: [
                {
                  label: "\"Same invisibility, different coping strategy. You're not alone in it.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "rad", body: "sincere_3", port: "portrait_7", kBody: "reactions_7", kPort: "portrait_0",
                      t: "\"...I guess I actually owe Tate a decent cup of coffee.\"" }
                  ]
                }
              ]
            }
          ]
        },
        {
          title: "WAVE 2: After Closing at the Moonbeam Mall",
          sub: "Drop the \"10/10 Unbothered\" act and reach the real fear underneath",
          cards: [
            {
              id: "r2_w2_zen",
              title: "Check in on his \"10/10 Zen\" mood score",
              isKey: true,
              intro: [
                { s: "krista", body: "props_7", port: "portrait_5", rBody: "panic_2", rPort: "portrait_3",
                  t: "\"Rad... drop the '10 out of 10 Unbothered' act for two minutes. Were you really unbothered after your shift ended?\"" },
                { s: "rad", body: "swagger_4", port: "portrait_1", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"Stone cold, Krista! Ice in my veins! Zero brooding. Zero self-pity. Definitely no sad snacking.\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Midnight Keytar by the Fountain",
                  reqClue: "r2_c_koi", isBreakthrough: true, trustDelta: 15, btTitle: "ROOT DRIVER UNLOCKED",
                  lines: [
                    { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "panic_0", rPort: "portrait_3",
                      t: "\"Chrysalis saw you at the Moonbeam Mall at 11:15 Friday night, Rad. Alone by the fountain, playing sad minor chords on your keytar with cold curly fries.\"" },
                    { s: "rad", body: "crying_4", port: "portrait_5", kBody: "props_5", kPort: "portrait_5",
                      t: "\"...Did she not buy the mall-koi surveillance story?\"" },
                    { s: "krista", body: "idle_7", port: "portrait_0", rBody: "crying_5", rPort: "portrait_6",
                      t: "\"She didn't tell a soul. She slipped a note under my door asking me to go easy on you, because even after the megaphone, she saw how much you're hurting.\"" },
                    { s: "rad", body: "crying_6", port: "portrait_5", kBody: "reactions_2", kPort: "portrait_5",
                      t: "\"...I'm terrified that if I stop putting on this stupid neon act, there's nobody left underneath that anyone would ever want to hang out with.\"" },
                    { s: "krista", body: "idle_3", port: "portrait_0", rBody: "sincere_0", rPort: "portrait_6",
                      t: "\"The guy who cracked #449, kept his cool over his mug, and made Chrysalis care enough to write me? *That's* the guy underneath. The act is hiding the best parts of you.\"" }
                  ]
                },
                {
                  label: "Press Hard: \"Writing 10/10 wastes both our time.\"",
                  tag: "Press", tagKind: "press", trustDelta: -15,
                  lines: [
                    { s: "rad", body: "angry_1", port: "portrait_4", kBody: "action_5", kPort: "portrait_2",
                      t: "\"I'm trying to hold it together! Sorry I don't cry on command to make your chart tidy!\"" }
                  ]
                },
                {
                  label: "\"This is the one room where you're allowed to just be tired.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "rad", body: "sulking_6", port: "portrait_6", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"...Appreciate that, Doc. Maybe I'll downgrade it to a slightly damp seven.\"" }
                  ]
                }
              ]
            },
            {
              id: "r2_w2_chad",
              title: "Ask why being ignored hurts more than getting yelled at",
              intro: [
                { s: "krista", body: "props_7", port: "portrait_5", rBody: "crying_1", rPort: "portrait_6",
                  t: "\"Why did getting called 'Chad' sting so much worse than Pizzaz throwing a stapler?\"" },
                { s: "rad", body: "crying_7", port: "portrait_6", kBody: "reactions_2", kPort: "portrait_5",
                  t: "\"Because when someone throws office supplies, you still *exist* in the movie. When they hand you an empty glass and call you Chad... you're just furniture.\"" }
              ],
              responses: [
                {
                  label: "\"Negative attention feels safer than feeling invisible. Seeing it lets you stop chasing it.\"",
                  tag: "Insight", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "rad", body: "sincere_2", port: "portrait_7", kBody: "reactions_7", kPort: "portrait_0",
                      t: "\"...Yeah. Furniture doesn't deserve six years of elbow grease.\"" }
                  ]
                }
              ]
            },
            {
              id: "r2_w2_apology",
              title: "Practice what he wants to say to Chrysalis",
              intro: [
                { s: "krista", body: "idle_3", port: "portrait_0", rBody: "casual_4", rPort: "portrait_6",
                  t: "\"Tomorrow morning (no megaphone, no excuses) what would you actually want to say to Chrysalis?\"" },
                { s: "rad", body: "sincere_3", port: "portrait_7", kBody: "props_6", kPort: "portrait_7",
                  t: "\"'Hey, I panicked, you did half the work on #449, and I'm sorry I shoved you out of frame.' ...Whoa. Saying that out loud almost gave me hives, yet my chest feels lighter.\"" }
              ],
              responses: [
                {
                  label: "\"That's real detective bravery. Keep it simple like that.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "rad", body: "sincere_4", port: "portrait_7", kBody: "idle_7", kPort: "portrait_7",
                      t: "\"Simple. Normal. Zero megaphones. I think I can actually do that.\"" }
                  ]
                }
              ]
            }
          ]
        }
      ],
      eval: {
        drivers: [
          { id: "d_true", text: "Core Fear of Invisibility & Feeling Unlikable Without the Act", requiresBreakthrough: true, correct: true },
          { id: "d_w1", text: "Pure Narcissistic Indifference" },
          { id: "d_w2", text: "Chronic Mall-Fountain Loitering Compulsion" },
          { id: "d_w3", text: "Genuine Lone-Wolf Antisocial Detachment" }
        ],
        focuses: [
          { id: "f_true", text: "Repair Peer Trust (Chrysalis) & Build Authentic Self-Worth", correct: true },
          { id: "f_w1", text: "Ban Keytars & Curly Fries Inside Moonbeam Mall" },
          { id: "f_w2", text: "Assign Permanent Unplugged Photo-Booth Duty" }
        ],
        stamps: [
          { id: "APPROVED", label: "APPROVED", cls: "approved" },
          { id: "ONGOING", label: "ONGOING CARE", cls: "ongoing", correct: true },
          { id: "HOLD", label: "HOLD / DENY", cls: "hold" }
        ],
        winHeading: "Exact Clinical Match!",
        winVerdict: "Major breakthrough unlocked. One final check-in needed before returning Rad's field badge.",
        winMemos: [
          { from: "Next-Morning Slip: Det. Chrysalis Tate", text: "Dr. Krista, I'm genuinely floored. Rad walked up at 8 AM, apologized for the megaphone without a single joke, and filed an amended report putting MY name first on Case #449. Then he asked to grab normal coffee, no keytar, no schemes. Keep going. - Chrysalis" }
        ],
        failHeading: "Chart Rejected: Deeper Read Needed",
        failVerdict: "You haven't captured why Rad was really alone by the fountain or why he blew his partnership with Chrysalis.",
        failMemos: [
          { from: "Dr. Krista's Sticky Note", sticky: true, text: "Note to self: Compare Rad's \"10/10 Zen\" log against Chrysalis's note and the Mall Mixer report. He isn't indifferent, he's terrified of being invisible. Stamp ONGOING CARE so he can prove it on Visit 3." }
        ],
        walkoutLines: [
          { s: "rad", body: "angry_7", port: "portrait_4", kBody: "action_4", kPort: "portrait_3",
            t: "\"I can't do this right now! Just tell Pizzaz I'm moving to the Orange Julius photo booth permanently!\"" }
        ]
      }
    },

    // =========================================================================
    // EPISODE 1 - VISIT 3: "Off the Scoreboard" (FINALE)
    // =========================================================================
    {
      num: 3,
      title: "Off the Scoreboard",
      startTrust: 68,
      waitingRoom: [
        "Rad is sitting calmly, flipping through a regular magazine. No dramatic silhouettes, no finger guns.",
        "Rad smiled politely at the receptionist and actually remembered her name (\"Morning, Linda\").",
        "Rad checks his watch, straightens a neat manila binder, and takes a steady breath."
      ],
      forcedEntryLine: {
        s: "rad", body: "standing_7", port: "portrait_7", kBody: "standing_1", kPort: "portrait_7", sfx: "knock",
        t: "*Polite two-knuckle knock.* \"Morning, Dr. Krista. Ready when you are.\""
      },
      docs: [
        {
          id: "rad_v3_binder",
          tab: "Recovery Binder",
          title: "Rad's \"New & Improved Maverick\" Recovery Binder",
          subtitle: "Only mildly neon: two pastel divider tabs instead of twelve",
          fields: [
            { id: "r3_h1", label: "Habit #1", value: "Keep partnering with Det. Chrysalis Tate and sharing credit 50/50 like a normal adult." },
            { id: "r3_h2", label: "Habit #2", value: "When Pizzaz ignores me, breathe through it instead of grabbing a megaphone or diving into shrubbery." },
            { id: "r3_h3", label: "Habit #3 (The Final Test)", value: "Maintain total inner peace, and quietly rack up more felony busts than Dazzle Novak by Friday night so everyone realizes I'm the real alpha!" },
            { id: "r3_emerg", label: "Emergency Contact Update", value: "Det. Chrysalis Tate. MCPD (Verified Mobile: 555-0194)." },
            { id: "r3_box", label: "Self-Clearance Checkbox", value: "[X] 100% MENTALLY INVINCIBLE. AUTHORIZED FOR SOLO LASER-BIKE PATROL! (checked in Rad's own cyan gel pen)" }
          ]
        },
        {
          id: "rad_v3_pizzaz",
          tab: "Pizzaz Review",
          title: "Chief Pizzaz Miller's 3-Week Progress Review",
          subtitle: "MCPD Official: Stamped \"WAIT, IS HE ACTUALLY NORMAL NOW?!\"",
          fields: [
            { id: "r3_att", label: "Attendance & Behavior", value: "14 straight shifts on time. Zero vandalized cruisers, zero screaming fits, zero unauthorized megaphone usage." },
            { id: "r3_case", label: "Case Performance", value: "Partnered cleanly with Det. Tate to dismantle a Circuit Lake smuggling ring. Filed arrest paperwork before Dazzle even woke up." },
            { id: "r3_prox", label: "Dazzle Proximity Check", value: "Passed Dazzle's golden \"Cop of the Decade\" bust twelve times without touching it, though Tate heard him muttering \"Just wait till Friday, Novak, your reign ends\" near the water cooler." },
            { id: "r3_cond", label: "Chief's Final Condition", value: "Mayor's auditor is off my back. Ready to hand Rad his field badge back today IF Dr. Krista confirms he's off the Dazzle obsession and stamps APPROVED." }
          ]
        },
        {
          id: "rad_v3_check",
          tab: "Discharge Check",
          title: "Clinic Discharge & Return-to-Duty Checklist",
          subtitle: "Dr. Krista's Final Readiness Verification",
          fields: [
            { id: "r3_p104", label: "14-Day Workplace Safety Check", value: "CLEARED, zero hostility or sabotage incidents in 14+ days." },
            { id: "r3_p312", label: "Verified Emergency Contact", value: "CLEARED. Det. Chrysalis Tate confirmed as a real human support." },
            { id: "r3_p415", label: "Discharge Readiness", value: "Eligible for APPROVED once client recognizes his final Dazzle-scoreboard relapse trigger." }
          ]
        }
      ],
      clues: [
        {
          id: "r3_c_score",
          type: "pair",
          pair: ["r3_h3", "r3_prox"],
          title: "Still Watching Dazzle's Scoreboard",
          desc: "Habit #3 sneaks in beating Dazzle's arrests by Friday, matching Tate hearing \"Just wait till Friday, Novak\" by the water cooler."
        },
        {
          id: "r3_c_bike",
          type: "solo",
          target: "r3_box",
          title: "Self-Authorized Laser-Bike Clearance",
          desc: "Checked his own \"100% MENTALLY INVINCIBLE. AUTHORIZED FOR SOLO LASER-BIKE PATROL!\" box in cyan gel pen."
        }
      ],
      warmup: {
        lines: [
          { s: "rad", body: "sincere_4", port: "portrait_7", kBody: "idle_7", kPort: "portrait_7",
            t: "\"Morning, Doc. Yes, I updated my emergency contact, turns out Synthia lacks opposable thumbs for hospital forms. Chrysalis signed on, provided I never play a minor-key mall ballad again.\"" },
          { s: "krista", body: "props_6", port: "portrait_7", rBody: "sincere_3", rPort: "portrait_7",
            t: "\"That's huge, Rad. And Chief Miller literally wrote 'cleanly dismantled a Circuit Lake smuggling ring' before Dazzle even woke up.\"" },
          { s: "rad", body: "swagger_7", port: "portrait_1", kBody: "reactions_3", kPort: "portrait_7",
            t: "\"He rolled in at 11:30 holding a mimosa, blinked, went 'Whoa, nice job, buddy!' and wandered off to inspect a shiny doorknob. Nothing left to steal!\"" }
        ],
        choices: [
          {
            label: "\"You earned your badge back the real way, no glitter markers, no megaphones.\"",
            tag: "Warm", tagKind: "gentle", trustDelta: 10,
            lines: [
              { s: "rad", body: "sincere_1", port: "portrait_7", kBody: "reactions_7", kPort: "portrait_0",
                t: "\"...Weirdly feels ten times better than any fake certificate ever did.\"" }
            ]
          },
          {
            label: "\"Only two neon tabs in that binder? Losing your Moonbeam City edge?\"",
            tag: "Playful", tagKind: "key", trustDelta: 5,
            lines: [
              { s: "rad", body: "casual_5", port: "portrait_0", kBody: "reactions_3", kPort: "portrait_7",
                t: "\"Relax, Krista. My closet is still eighty percent purple. Just keeping the volume under 'noise violation.'\"" }
            ]
          }
        ]
      },
      waves: [
        {
          title: "WAVE 1: Catching the Last Relapse Habit",
          sub: "Spot the sneaky scoreboard still hiding in Habit #3",
          cards: [
            {
              id: "r3_w1_h3",
              title: "Ask about Habit #3 in his Recovery Binder",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "sincere_4", rPort: "portrait_7",
                  t: "\"Habits #1 and #2 are rock solid. Tell me about Habit #3, though, you seem oddly pumped about Friday night.\"" },
                { s: "rad", body: "idle_5", port: "portrait_0", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"Strictly healthy ambition, Doc! Total inner peace! Zero rivalry in my heart, just gonna quietly prove by Friday I'm the superior detective!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Still Watching Dazzle's Scoreboard",
                  reqClue: "r3_c_score", isBreakthrough: true, trustDelta: 15, btTitle: "OFF THE SCOREBOARD!",
                  lines: [
                    { s: "krista", body: "action_7", port: "portrait_7", rBody: "panic_1", rPort: "portrait_3",
                      t: "\"Habit #3 literally says 'rack up more felony busts than Dazzle by Friday.' And Tate heard you muttering 'Your reign ends Friday, Novak' at the water cooler.\"" },
                    { s: "rad", body: "sincere_3", port: "portrait_6", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"Hey, I didn't spray-paint his golden bust! ...Okay, busted. I still check the arrest board every morning.\"" },
                    { s: "krista", body: "props_7", port: "portrait_0", rBody: "sincere_0", rPort: "portrait_6",
                      t: "\"If Dazzle trips over a drug lord on Friday and gets another parade... does that erase the smuggling ring you and Chrysalis actually solved?\"" },
                    { s: "rad", body: "sincere_2", port: "portrait_7", kBody: "reactions_7", kPort: "portrait_7",
                      t: "\"...No. Those smugglers are still in jail. Chrysalis still had my back. Fighting a scoreboard only one person looks at is exhausting.\"" }
                  ]
                },
                {
                  label: "\"Notice how your 'inner peace' still has Dazzle sitting right in the middle?\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "rad", body: "panic_1", port: "portrait_3", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"Heh... okay, eighty-five percent zen and fifteen percent petty. Personal best!\"" }
                  ]
                }
              ]
            },
            {
              id: "r3_w1_bike",
              title: "Ask about the bottom of Page 1",
              intro: [
                { s: "krista", body: "action_2", port: "portrait_2", rBody: "swagger_6", rPort: "portrait_1",
                  t: "\"Quick administrative question about the checkbox at the bottom of your binder.\"" },
                { s: "rad", body: "idle_0", port: "portrait_0", kBody: "reactions_3", kPort: "portrait_7",
                  t: "\"Just trying to save your stamping wrist some mileage, Krista. Pure consideration.\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Self-Authorized Laser-Bike",
                  reqClue: "r3_c_bike", isBreakthrough: true, trustDelta: 10, btTitle: "NO SOLO LASER-BIKE",
                  lines: [
                    { s: "krista", body: "action_6", port: "portrait_7", rBody: "panic_1", rPort: "portrait_3",
                      t: "\"You checked 'AUTHORIZED FOR SOLO LASER-BIKE PATROL!' in cyan gel pen. Does MCPD trust anyone with a solo laser-bike?\"" },
                    { s: "rad", body: "sincere_3", port: "portrait_7", kBody: "reactions_3", kPort: "portrait_7",
                      t: "\"They trusted Dazzle once and he jumped it through a planetarium! ...Fair point. I'll stick to the regular cruiser.\"" }
                  ]
                },
                {
                  label: "\"The state board gets weird when patients clear themselves.\"",
                  tag: "Dry Wit", tagKind: "key", trustDelta: 5,
                  lines: [
                    { s: "rad", body: "idle_2", port: "portrait_0", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"Bureaucracy. Fine, leaving the official checkboxes to you, Doc.\"" }
                  ]
                }
              ]
            },
            {
              id: "r3_w1_tate_ok",
              title: "Ask how partnering with Chrysalis has felt",
              intro: [
                { s: "krista", body: "idle_3", port: "portrait_0", rBody: "sincere_1", rPort: "portrait_7",
                  t: "\"How's it felt actually letting Chrysalis be a partner instead of competition?\"" },
                { s: "rad", body: "sincere_6", port: "portrait_7", kBody: "reactions_7", kPort: "portrait_7",
                  t: "\"Terrifying for two days. Then she slid files across the desk and said, 'Your cross-reference saved us six hours.' First time in six years I didn't need a stunt to feel useful.\"" }
              ],
              responses: [
                {
                  label: "\"Keep letting good people be on your team.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "rad", body: "sincere_4", port: "portrait_7", kBody: "idle_7", kPort: "portrait_7",
                      t: "\"Plan on it, Krista.\"" }
                  ]
                }
              ]
            }
          ]
        },
        {
          title: "WAVE 2: Dropping the Scoreboard",
          sub: "One final honest beat before slamming APPROVED",
          cards: [
            {
              id: "r3_w2_real",
              title: "\"Who is Rad without the scoreboard?\"",
              isKey: true,
              intro: [
                { s: "krista", body: "props_7", port: "portrait_0", rBody: "sincere_6", rPort: "portrait_7",
                  t: "\"Before I grab my stamp, five honest seconds. No 'Radster' voice, no Dazzle. Who do you want to be back on that precinct floor?\"" },
                { s: "rad", body: "sincere_1", port: "portrait_7", kBody: "reactions_7", kPort: "portrait_7",
                  t: "\"Just a good cop. Slightly intense, obsessive about files, genuinely fond of his keytar, and starting to think that guy is alright. I just want to have Chrysalis's back and go home without hating myself.\"" },
                { s: "krista", body: "idle_7", port: "portrait_7", rBody: "swagger_2", rPort: "portrait_1",
                  t: "\"That guy right there? That's the detective Moonbeam City actually needs.\"" },
                { s: "rad", body: "sincere_5", port: "portrait_7", kBody: "reactions_3", kPort: "portrait_7",
                  t: "\"Still keeping the shoulder pads, though. Non-negotiable.\"" }
              ],
              responses: [
                {
                  label: "\"Keep the shoulder pads. Leave the megaphone in the closet.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "rad", body: "sincere_7", port: "portrait_7", kBody: "standing_7", kPort: "portrait_7",
                      t: "\"Deal. Thanks for seeing past the neon, Dr. Krista.\"" }
                  ]
                },
                {
                  label: "\"Shoulder pads approved. Cruiser spray-paint remains frowned upon.\"",
                  tag: "Dry Wit", tagKind: "key", trustDelta: 10,
                  lines: [
                    { s: "rad", body: "swagger_6", port: "portrait_1", kBody: "reactions_3", kPort: "portrait_7",
                      t: "\"Noted. Strictly legal, slightly dorky police work from here on out.\"" }
                  ]
                }
              ]
            },
            {
              id: "r3_w2_shoes",
              title: "\"What happened to the pastel teal boat shoes?\"",
              intro: [
                { s: "krista", body: "action_7", port: "portrait_7", rBody: "sincere_5", rPort: "portrait_7",
                  t: "\"Before I clear you. I have to ask. What happened to the pastel boat shoes?\"" },
                { s: "rad", body: "sincere_4", port: "portrait_7", kBody: "reactions_3", kPort: "portrait_7",
                  t: "\"Wore 'em for diner waffles with Chrysalis on Saturday. Turns out they're super comfortable when you aren't waiting on an invitation that's never coming.\"" }
              ],
              responses: [
                {
                  label: "\"Now that's a discharge-worthy answer.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "rad", body: "sincere_4", port: "portrait_7", kBody: "action_6", kPort: "portrait_7",
                      t: "\"Waffles fix a lot of things, Doc.\"" }
                  ]
                }
              ]
            },
            {
              id: "r3_w2_chad",
              title: "\"What if Pizzaz calls you 'Chad' again?\"",
              intro: [
                { s: "krista", body: "idle_3", port: "portrait_0", rBody: "casual_5", rPort: "portrait_0",
                  t: "\"Final test: what happens next week if Chief Miller looks right at you and calls you 'Chad'?\"" },
                { s: "rad", body: "swagger_2", port: "portrait_0", kBody: "props_6", kPort: "portrait_7",
                  t: "\"I'll say 'It's Rad, Chief, and here's the closed smuggling report,' set it on her desk, and walk away. Zero photo booths required.\"" }
              ],
              responses: [
                {
                  label: "\"Perfect. Ready to make it official.\"",
                  tag: "Approve", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "rad", body: "sincere_6", port: "portrait_7", kBody: "action_6", kPort: "portrait_0",
                      t: "\"Stamp away, Doc.\"" }
                  ]
                }
              ]
            }
          ]
        }
      ],
      eval: {
        drivers: [
          { id: "d_true", text: "Shifting From Comparison-Driven Validation to Authentic Self-Worth", requiresBreakthrough: true, correct: true },
          { id: "d_w1", text: "Unresolved Dazzle Novak Vendetta Spiral" },
          { id: "d_w2", text: "Total Enlightenment via Pastel Tailoring" },
          { id: "d_w3", text: "Severe Solo Laser-Bike Deprivation" }
        ],
        focuses: [
          { id: "f_true", text: "Restore Active Duty + Voluntary Monthly Check-Ins", correct: true },
          { id: "f_w1", text: "Permanent Fax-Machine & Mall-Koi Detail" },
          { id: "f_w2", text: "Mandatory Apology Tour to Wetzel's Pretzels" }
        ],
        stamps: [
          { id: "APPROVED", label: "APPROVED", cls: "approved", correct: true },
          { id: "ONGOING", label: "ONGOING CARE", cls: "ongoing" },
          { id: "HOLD", label: "HOLD / DENY", cls: "hold" }
        ],
        isEpisodeFinale: true,
        winHeading: "EPISODE 1 CLEARED: Return to Active Duty!",
        winVerdict: "Det. Rad Cunningham earned his field badge back without a single megaphone or spray-paint can.",
        winMemos: [
          { from: "Next-Morning Slip: Chief Pizzaz Miller", text: "Doc, Cunningham took his badge back without a single speech, partnered with Tate to bust an illegal synth-smuggling warehouse before lunch, and when Dazzle accidentally called him \"Brad\" in the hallway, Rad just laughed and handed him a coffee. Mayor's auditor is off my neck. Moonbeam City owes you one. (P.S. Still NOT giving him a laser-bike.) - Chief Pizzaz Miller" },
          { from: "Postcard Taped to Your Door: Det. Rad Cunningham", text: "Dr. Krista, Thanks for not calling me Chad, and thanks for reading all 42 reports. Left a fresh box of normal black ballpoint pens with Linda (zero glitter ink). Turns out being a slightly dorky guy who does good work isn't so bad after all. - Det. Rad Cunningham" },
          { from: "Filing Cabinet Unlocked", sticky: true, text: "NEW CASE FILE ARRIVED ON DESK: Episode 2. Lt. Reginald Barclay (USS Enterprise NCC-1701-D)" }
        ],
        failHeading: "Discharge Held: Check Habit #3!",
        failVerdict: "Rad is ready for APPROVED, just call out Habit #3 first and confirm he's stepped off Dazzle's scoreboard.",
        failMemos: [
          { from: "Chief Pizzaz Miller", text: "Wait, you denied him OR cleared him without checking whether he's still trying to out-arrest Dazzle by Friday?! Check his binder against my review!" },
          { from: "Dr. Krista's Sticky Note", sticky: true, text: "Note to self: Call out Habit #3 (Dazzle scoreboard) inside Wave 1, pick Authentic Self-Worth + Restore Active Duty, then slam APPROVED." }
        ],
        walkoutLines: [
          { s: "rad", body: "standing_6", port: "portrait_4", kBody: "action_4", kPort: "portrait_3",
            t: "\"Unbelievable. I came this close and you still don't trust me! Tell Pizzaz to keep the badge!\"" }
        ]
      }
    }
  ]
};
