// Episode 3: Michael Scott - Complete 3-Visit Case Data (The Office Authentic Edition)
// All 48 Michael poses + all 25 Office/Prison Mike thought-bubble sprites + 48 Krista poses wired in!
window.EPISODE_3 = {
  id: "ep3",
  num: 3,
  clientName: "Michael Scott",
  shortName: "MICHAEL",
  speakerKey: "michael",
  origin: "Dunder Mifflin Scranton",
  tabLabel: "CASE FILE #003 • SCRANTON",
  avatar: "assets/michael/portrait_0.webp",
  summary: "Mandated by Corporate after locking his branch in the conference room as \"Prison Mike.\" Unpack abandonment panic, the Warehouse Roast, and his 12-page \"Boom, Roasted\" notebook.",
  wrongMatchLines: [
    "Classic Dunder Mifflin chaos, but those two lines don't actually contradict each other.",
    "Weird, yes, even for Scranton, keep scanning where Michael's story clashes with the branch records.",
    "Not a contradiction. Keep scanning his paperwork before he walks in."
  ],
  wrongSoloLine: "Wildly dramatic, yes, not a standalone red flag though. Look for forged sign-offs or impossible intake entries.",
  rulebook: [],
  visits: [
    // =========================================================================
    // EPISODE 3 - VISIT 1: "The 'Prison Mike' Deflection"
    // =========================================================================
    {
      num: 1,
      title: "The \"Prison Mike\" Deflection",
      startTrust: 62,
      waitingRoom: [
        "Michael just asked the receptionist if Dr. Krista is \"cool like Robin Williams in Good Will Hunting, or a buzzkill like Toby.\"",
        "Michael is holding up his \"World's Best Boss\" mug to the waiting-room mirror and practicing a wink.",
        "Michael whispered \"It's Britney, bitch\" to the potted ficus and is now reaching for the office doorknob."
      ],
      forcedEntryLine: {
        s: "michael", body: "standing_4", port: "portrait_0", kBody: "standing_2", kPort: "portrait_0", sfx: "knock",
        t: "*Michael strolls right in holding his coffee mug.* \"Hello, hello! Knock-knock, who's there? The World's Best Boss! Wait, don't write that down, write down *charismatic enigma*.\""
      },
      docs: [
        {
          id: "m1_intake",
          tab: "Self-Intake",
          title: "Dunder Mifflin Self-Intake Form",
          subtitle: "Filled out by Michael Gary Scott: coffee ring stamped over the date",
          fields: [
            { id: "m1_name", label: "Client Name & Title", value: "Michael Gary Scott. Regional Manager, Dunder Mifflin Scranton (and Comedy Legend)." },
            { id: "m1_reason", label: "Reason for Visit", value: "Routine executive charisma tune-up! Corporate just wants to bottle my leadership magic for the other branches." },
            { id: "m1_loyalty", label: "Branch Morale & Loyalty", value: "Highest workplace loyalty in Pennsylvania! My staff literally begs to stay in the conference room with me, zero turnover." },
            { id: "m1_emerg", label: "Emergency Contact", value: "Ryan Howard, my best friend and protégé (he hasn't answered his phone in 3 weeks because he's super busy being cool)." },
            { id: "m1_hr", label: "Relationship with HR", value: "Toby Flenderson is a joyless lemon-head who ruins fun for sport." },
            { id: "m1_health", label: "Medical History", value: "Once grilled my foot on a George Foreman Grill, healed 100% with Country Crock butter." }
          ]
        },
        {
          id: "m1_hrlog",
          tab: "HR Incident Log",
          title: "Toby Flenderson's HR Incident Report & Corporate Mandate",
          subtitle: "Dunder Mifflin Scranton: Signed by CFO David Wallace",
          fields: [
            { id: "m1_ref", label: "Referring Executive", value: "David Wallace (CFO) via Toby Flenderson (Scranton HR)" },
            { id: "m1_lockdown", label: "Triggering Incident (Nov 12)", value: "After Stamford transfer Martin Nash quit, Michael locked the entire branch in the conference room, put on a purple bandana as \"Prison Mike,\" screamed about \"Dementors\" and \"gruel sandwiches,\" and insisted working at Dunder Mifflin is way better than prison." },
            { id: "m1_mandate", label: "Corporate Directive", value: "Mandatory 3-visit counseling ordered by David Wallace after Jan Levinson refused to take another Scranton panic call. Do NOT clear Michael until he stops staging hostage-style conference room skits whenever someone quits." },
            { id: "m1_tobynote", label: "Toby's Margin Note", value: "He actually looked heartbroken when Martin left. He just doesn't know how to feel sad without turning it into a character." }
          ]
        },
        {
          id: "m1_receipts",
          tab: "Receipts & Notes",
          title: "Branch Expense & Stationery Packet",
          subtitle: "Paper-clipped together by Pam Beesly",
          fields: [
            { id: "m1_bandana", label: "Scranton Party City Receipt (Nov 12, 11:42 AM)", value: "1x Purple Paisley Bandana ($4.99) + 1x Foam Handcuff Set ($7.99), expensed under \"Urgent Employee Retention Training.\"" },
            { id: "m1_martin", label: "Martin Nash Exit Form", value: "Resigned peacefully Nov 12. Noted: \"Nothing personal, just not a cultural fit after Michael kept asking me about prison movies.\"" },
            { id: "m1_waiver", label: "Counseling Waiver Slip", value: "COUNSELING ALREADY COMPLETE. MICHAEL IS CERTIFIED HILARIOUS & MENTALLY INVINCIBLE. SIGNED: DAVID WALLACE (DEFINITELY NOT MICHAEL) [written in blue Sharpie on 'From the Desk of Michael Scott' pad]" }
          ]
        }
      ],
      clues: [
        {
          id: "m1_c_prison",
          type: "pair",
          pair: ["m1_loyalty", "m1_lockdown"],
          title: "The \"Prison Mike\" Lockdown",
          desc: "Claims \"highest loyalty in PA and zero turnover,\" yet locked the branch in the conference room as \"Prison Mike\" the day Martin Nash quit."
        },
        {
          id: "m1_c_mandate",
          type: "pair",
          pair: ["m1_reason", "m1_mandate"],
          title: "David Wallace's Mandatory Order",
          desc: "Claims this is a \"routine executive charisma tune-up,\" yet CFO David Wallace mandated 3 counseling visits after the conference room lockdown."
        },
        {
          id: "m1_c_waiver",
          type: "solo",
          target: "m1_waiver",
          title: "Forged David Wallace Waiver",
          desc: "Wrote himself a \"COUNSELING COMPLETE\" waiver signed \"David Wallace (Definitely Not Michael)\" on his own stationery."
        },
        {
          id: "m1_c_ryan",
          type: "solo",
          target: "m1_emerg",
          title: "Unreachable \"Best Friend\" Contact",
          desc: "Listed Ryan Howard, who hasn't answered his phone in three weeks, as his emergency contact."
        }
      ],
      warmup: {
        lines: [
          { s: "michael", body: "props_0", port: "portrait_1", kBody: "idle_0", kPort: "portrait_0",
            t: "*Michael settles into the chair, tilting his 'World's Best Boss' mug toward Krista.* \"See this? World's Best Boss. Found it at Spencer Gifts, wait, no, my staff *totally* surprised me with it. Anyway, nice office. Very cozy. Reminds me of a cabin where people don't get murdered.\"" },
          { s: "krista", body: "reactions_3", port: "portrait_7", rBody: "idle_0", rPort: "portrait_0",
            t: "\"High praise, Michael. Welcome in, you can set the mug down whenever you're ready, we've got fifty minutes together.\"" },
          { s: "michael", body: "casual_0", port: "portrait_0", kBody: "idle_6", kPort: "portrait_1", tb: "office/toby",
            t: "\"Fifty minutes? Oh, we'll be done in six! Honestly, I'm only here because Toby Flenderson, the silent killer of joy, got his beige pants in a twist over a little improv workshop.\"" }
        ],
        choices: [
          {
            label: "\"Six minutes might be tight, usually takes at least ten to unpack Dementors.\"",
            tag: "Dry Wit", tagKind: "key", trustDelta: 5,
            lines: [
              { s: "michael", body: "props_4", port: "portrait_3", kBody: "reactions_3", kPort: "portrait_7", tb: "office/prison_mike_dementors",
                t: "\"WHOA, Toby told you about the Dementors?! They were flying all over the place, Krista! They were scary! ...Okay, fine, they were from *Harry Potter*, let's move on.\"" }
            ]
          },
          {
            label: "\"No Toby in this room, Michael. Just you and me, no HR write-ups.\"",
            tag: "Warm", tagKind: "gentle", trustDelta: 10,
            lines: [
              { s: "michael", body: "idle_1", port: "portrait_7", kBody: "idle_7", kPort: "portrait_0",
                t: "\"Phew. Already my favorite therapist. If I had a gun with two bullets and was in a room with Hitler, Bin Laden, and Toby, actually, you know what, never mind. Feeling relaxed!\"" }
            ]
          },
          {
            label: "\"David Wallace mandated three full sessions, Michael. Let's get into it.\"",
            tag: "Firm", tagKind: "press", trustDelta: -5,
            lines: [
              { s: "michael", body: "casual_1", port: "portrait_2", kBody: "action_5", kPort: "portrait_2", tb: "office/david_wallace",
                t: "\"Ugh, David Wallace. Nice guy, terrible sense of theatrical timing. Fine. Shrink away.\"" }
            ]
          }
        ]
      },
      waves: [
        {
          title: "WAVE 1: Behind the Purple Bandana",
          sub: "Spot where Michael's bravado collides with Corporate and HR records",
          cards: [
            {
              id: "m1_w1_reason",
              title: "Ask about his \"executive charisma tune-up\"",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "idle_2", rPort: "portrait_1",
                  t: "\"Your intake form says Corporate sent you here for a routine 'executive charisma tune-up' to bottle your magic.\"" },
                { s: "michael", body: "idle_5", port: "portrait_1", kBody: "reactions_5", kPort: "portrait_2", tb: "office/david_wallace",
                  t: "\"One hundred percent! David Wallace practically begged me to share my secrets! In fact, he already signed a waiver saying I'm cured and hilarious, right there in my packet!\"" },
                { s: "michael", body: "casual_2", port: "portrait_1", kBody: "idle_6", kPort: "portrait_1", tb: "office/jan",
                  t: "\"Even Jan couldn't handle how electric my leadership style is! That's why she forwarded all my calls straight to voicemail. Pure intimidation!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: David Wallace's Mandatory Order",
                  reqClue: "m1_c_mandate", isBreakthrough: true, trustDelta: 10, btTitle: "CORPORATE MANDATE EXPOSED",
                  lines: [
                    { s: "krista", body: "action_2", port: "portrait_2", rBody: "props_5", rPort: "portrait_2", tb: "office/david_wallace",
                      t: "\"Michael, David Wallace didn't send you to bottle your charisma. He mandated three counseling visits because you staged a hostage-style conference room skit after someone quit.\"" },
                    { s: "michael", body: "props_6", port: "portrait_3", kBody: "props_7", kPort: "portrait_5",
                      t: "\"It wasn't a hostage situation! The door only stuck because Dwight wedged a mop handle under it! ...Okay, fine. David sounded *really* tired on the phone.\"" },
                    { s: "krista", body: "idle_7", port: "portrait_5", rBody: "emotion_6", rPort: "portrait_6",
                      t: "\"You don't have to sell me a brochure version of yourself in here. Let's talk about what actually rattled you on November 12th.\"" }
                  ]
                },
                {
                  label: "Present Receipt: Forged David Wallace Waiver",
                  reqClue: "m1_c_waiver", isBreakthrough: true, trustDelta: 10, btTitle: "BLUE SHARPIE BUSTED",
                  lines: [
                    { s: "krista", body: "action_0", port: "portrait_4", rBody: "props_4", rPort: "portrait_3",
                      t: "\"About David's waiver, it's written in blue Sharpie on a 'From the Desk of Michael Scott' sticky pad and literally signed 'David Wallace, Definitely Not Michael.'\"" },
                    { s: "michael", body: "props_5", port: "portrait_2", kBody: "reactions_3", kPort: "portrait_0",
                      t: "\"...Maybe David ran out of corporate letterhead and borrowed my pad! ...Okay, no. I wrote it in the parking lot because I hate feeling like I'm in trouble.\"" },
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "idle_7", rPort: "portrait_6",
                      t: "\"You're not in trouble with me, Michael. You don't have to forge a hall pass to be safe in this chair.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"Sounds like Corporate hasn't been giving you much support lately.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "michael", body: "idle_3", port: "portrait_0", kBody: "idle_6", kPort: "portrait_1",
                      t: "\"Oh, they love me in New York! Just... from a safe, muffled conference-call distance.\"" }
                  ]
                },
                {
                  label: "Direct Press: \"Stop spinning it, why did Corporate actually force you here?\"",
                  tag: "Press", tagKind: "press", trustDelta: -10,
                  lines: [
                    { s: "michael", body: "emotion_1", port: "portrait_4", kBody: "action_5", kPort: "portrait_2",
                      t: "\"Whoa! Are you working for Toby?! Because you're giving off major Toby vibes right now!\"" }
                  ]
                }
              ]
            },
            {
              id: "m1_w1_ryan",
              title: "Ask who he leans on outside the office",
              intro: [
                { s: "krista", body: "idle_6", port: "portrait_1", rBody: "idle_3", rPort: "portrait_0",
                  t: "\"When a day at Dunder Mifflin hits hard and you clock out at five, who's actually in your corner?\"" },
                { s: "michael", body: "casual_0", port: "portrait_1", kBody: "reactions_5", kPort: "portrait_2", tb: "office/ryan",
                  t: "\"Oh, my social calendar is *insane*, Krista. Me and Ryan Howard (hottest guy in the office, total wunderkind) we are basically brothers. Thick as thieves! Practically joined at the hip!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Unreachable \"Best Friend\" Contact",
                  reqClue: "m1_c_ryan", isBreakthrough: true, trustDelta: 10, btTitle: "LONELY CONTACT LIST",
                  lines: [
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "idle_4", rPort: "portrait_2", tb: "office/ryan",
                      t: "\"Michael, on your own intake sheet you wrote Ryan hasn't answered your calls in three weeks. Putting someone who ghosts you as your emergency contact tells me you're carrying a lot of this alone.\"" },
                    { s: "michael", body: "idle_7", port: "portrait_6", kBody: "reactions_2", kPort: "portrait_5", tb: "office/dwight",
                      t: "\"...Yeah, okay, Ryan screens my calls. Dwight always picks up on the first ring, which is nice, even if he asks whether I'm being attacked by bears. It just... gets really quiet at my condo.\"" },
                    { s: "krista", body: "idle_7", port: "portrait_0", rBody: "emotion_6", rPort: "portrait_6",
                      t: "\"That quiet at five o'clock is heavy. Especially when you spend all day trying to fill a room with laughter.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"It's hard when the people you root for don't always show up back.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "michael", body: "casual_3", port: "portrait_2", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"He's just really busy with business school! Probably studying... friendship.\"" }
                  ]
                }
              ]
            },
            {
              id: "m1_w1_staff",
              title: "Ask what his Scranton team is like",
              intro: [
                { s: "krista", body: "idle_3", port: "portrait_0", rBody: "idle_0", rPort: "portrait_0",
                  t: "\"Tell me about the crew at Dunder Mifflin Scranton, who makes up your day-to-day?\"" },
                { s: "michael", body: "idle_3", port: "portrait_0", kBody: "reactions_3", kPort: "portrait_7", tb: "office/jim",
                  t: "\"Best family on earth! Jim's my cool tall best friend, always shrugging at me with that witty smile, [and] Pam's like my sweet receptionist daughter!\"" },
                { s: "michael", body: "casual_4", port: "portrait_0", kBody: "idle_7", kPort: "portrait_0", tb: "office/pam",
                  t: "\"And Dwight would literally jump in front of a moving forklift for me. We're not coworkers, Krista. We're a *family*.\"" }
              ],
              responses: [
                {
                  label: "\"You clearly care about them deeply, though mixing 'boss' and 'family' gets tricky.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "michael", body: "idle_6", port: "portrait_2", kBody: "props_7", kPort: "portrait_0",
                      t: "\"Tricky? Why? Dad signs the allowance checks, Boss signs the paychecks, basically identical!\"" }
                  ]
                },
                {
                  label: "\"Wait, does Dwight actually own a forklift?\"",
                  tag: "Dry Wit", tagKind: "key", trustDelta: 5,
                  lines: [
                    { s: "michael", body: "casual_2", port: "portrait_1", kBody: "reactions_3", kPort: "portrait_7", tb: "office/dwight",
                      t: "\"Two! Plus a beet harvester. Very reassuring during quarterly audits.\"" }
                  ]
                }
              ]
            }
          ]
        },
        {
          title: "WAVE 2: Gruel Sandwiches & Dementors",
          sub: "Cut through the \"Prison Mike\" character to reach the abandonment fear underneath",
          cards: [
            {
              id: "m1_w2_prison",
              title: "Bring up \"highest loyalty in PA\"",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "idle_5", rPort: "portrait_1",
                  t: "\"You wrote that Scranton has 'the highest workplace loyalty in Pennsylvania' and zero turnover. Everybody loves staying?\"" },
                { s: "michael", body: "idle_3", port: "portrait_0", kBody: "reactions_5", kPort: "portrait_2", tb: "office/prison_mike_smug",
                  t: "\"Oh, nobody ever wants to leave Dunder Mifflin! Sure, one Stamford guy, Martin, made some ungrateful jokes comparing our office to prison, so I did a *tiny*, completely educational roleplay to show them how good they have it!\"" },
                { s: "michael", body: "emotion_2", port: "portrait_4", kBody: "reactions_0", kPort: "portrait_3", tb: "office/prison_mike_gruel",
                  t: "\"No more omelettes! Gruel sandwiches! Gruel omelettes! Nothing but gruel! Plus you can eat your own hair! Ask anybody. Prison Mike *crushed*!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: The \"Prison Mike\" Lockdown",
                  reqClue: "m1_c_prison", isBreakthrough: true, trustDelta: 15, btTitle: "PRISON MIKE UNMASKED",
                  lines: [
                    { s: "krista", body: "action_2", port: "portrait_2", rBody: "props_6", rPort: "portrait_3", tb: "office/prison_mike_point",
                      t: "\"Michael, Toby's log says you didn't put on that purple bandana until *after* Martin Nash quit, and you locked everyone in the conference room yelling that they'd be 'da belle of da ball.'\"" },
                    { s: "michael", body: "casual_5", port: "portrait_3", kBody: "props_7", kPort: "portrait_5", tb: "office/prison_mike_tough",
                      t: "\"He said my office was WORSE THAN PRISON, Krista! I tried to welcome him! I threw him a party! And then he packed a cardboard box and walked out the door without even looking back!\"" },
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "emotion_6", rPort: "portrait_6",
                      t: "*Krista softens her voice completely.* \"Hey... pause Prison Mike for one second. You didn't lock that door because you're a tyrant. Every time someone quits Dunder Mifflin, it feels like your family is abandoning you.\"" },
                    { s: "michael", body: "emotion_5", port: "portrait_5", kBody: "props_5", kPort: "portrait_5",
                      t: "*Michael dabs his eyes with a tissue, all the bravado suddenly gone.* \"...Every single Stamford transfer left except Andy and Karen. When Martin walked out, I thought, what if Jim leaves? What if Pam leaves? If everybody leaves Dunder Mifflin, who's left to sit at the table with me?\"" },
                    { s: "krista", body: "idle_7", port: "portrait_5", rBody: "emotion_6", rPort: "portrait_6",
                      t: "\"That's an exhausting weight to put on a paper company, Michael. And locking the conference room door can't make people stay, it just hides how much you're hurting.\"" }
                  ]
                },
                {
                  label: "Direct Press: \"Locking employees in a room wearing a bandana is an HR nightmare.\"",
                  tag: "Press", tagKind: "press", trustDelta: -15,
                  lines: [
                    { s: "michael", body: "emotion_3", port: "portrait_4", kBody: "action_5", kPort: "portrait_2",
                      t: "\"LA-LA-LA-LA! I can't hear you! You sound just like Toby AND Jan combined!\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"Watching people walk out after you tried to welcome them hurts.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "michael", body: "idle_7", port: "portrait_6", kBody: "reactions_2", kPort: "portrait_5",
                      t: "\"...I even bought him a welcome-to-Scranton cake. Nobody ate the corner piece.\"" }
                  ]
                }
              ]
            },
            {
              id: "m1_w2_toby",
              title: "Ask why Toby sets him off so hard",
              intro: [
                { s: "krista", body: "idle_6", port: "portrait_1", rBody: "emotion_0", rPort: "portrait_4", tb: "office/toby",
                  t: "\"Real question, Michael. Toby actually wrote in his margin note that he could tell you were heartbroken when Martin left. Why do you hate him so much?\"" },
                { s: "michael", body: "emotion_2", port: "portrait_4", kBody: "idle_6", kPort: "portrait_1",
                  t: "\"Because he's from Corporate, which means he's not part of our family! And he's divorced, so he's not part of *his* family! Every time I try to make the office fun, Toby shows up with a clipboard reminding everybody it's just a job!\"" }
              ],
              responses: [
                {
                  label: "\"Ah, Toby's the guy who breaks the spell that work is your family.\"",
                  tag: "Insight", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "michael", body: "props_1", port: "portrait_6", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"...Whoa. Okay. Don't tell him that, or he'll start smiling, and nobody wants to see Toby smile.\"" }
                  ]
                },
                {
                  label: "\"Well, good news. I'm not Corporate HR either.\"",
                  tag: "Warm", tagKind: "key", trustDelta: 5,
                  lines: [
                    { s: "michael", body: "casual_7", port: "portrait_7", kBody: "reactions_3", kPort: "portrait_7",
                      t: "\"Thank goodness. You're officially invited to the next Dundies.\"" }
                  ]
                }
              ]
            },
            {
              id: "m1_w2_bandana",
              title: "Ask about the $4.99 purple bandana receipt",
              intro: [
                { s: "krista", body: "reactions_3", port: "portrait_7", rBody: "props_5", rPort: "portrait_2",
                  t: "\"Quick detour, you expensed a $4.99 purple paisley bandana and foam handcuffs as 'Urgent Employee Retention Training'?\"" },
                { s: "michael", body: "casual_2", port: "portrait_1", kBody: "reactions_3", kPort: "portrait_7", tb: "office/prison_mike_smug",
                  t: "\"Twelve ninety-eight for pure, raw scared-straight cinema, Krista. Try getting Al Pacino for under thirteen bucks.\"" }
              ],
              responses: [
                {
                  label: "\"Honestly, Oscar in Accounting deserves hazard pay for auditing your receipts.\"",
                  tag: "Dry Wit", tagKind: "key", trustDelta: 5,
                  lines: [
                    { s: "michael", body: "idle_0", port: "portrait_0", kBody: "idle_7", kPort: "portrait_7", tb: "office/oscar",
                      t: "\"Ha! Oscar literally raises one finger and goes 'Actually, Michael, foam handcuffs aren't tax-deductible.' Classic Oscar.\"" }
                  ]
                }
              ]
            }
          ]
        }
      ],
      eval: {
        drivers: [
          { id: "d_true", text: "Fear of Abandonment Masked by Comic Personas", requiresBreakthrough: true, correct: true },
          { id: "d_w1", text: "Genuine Desire to Run a Maximum-Security Penitentiary" },
          { id: "d_w2", text: "Severe Allergic Reaction to Harry Potter Books" },
          { id: "d_w3", text: "Unchecked Corporate Leadership Charisma" }
        ],
        focuses: [
          { id: "f_true", text: "Separate Personal Self-Worth From Employee Turnover", correct: true },
          { id: "f_w1", text: "Sign David Wallace's Forged Sharpie Waiver" },
          { id: "f_w2", text: "Mandate Weekly Gruel-Sandwich Roleplay Drills" }
        ],
        stamps: [
          { id: "APPROVED", label: "APPROVED", cls: "approved" },
          { id: "ONGOING", label: "ONGOING CARE", cls: "ongoing", correct: true },
          { id: "HOLD", label: "HOLD / DENY", cls: "hold" }
        ],
        winHeading: "Exact Clinical Match!",
        winVerdict: "You cut past Prison Mike and reached the loneliness underneath. Michael stays in ongoing care for Visit 2.",
        winMemos: [
          { from: "Next-Morning Email: Pam Beesly (Scranton Reception)", text: "Hi Dr. Krista, Thank you! Michael came in today, tossed the purple bandana in his drawer, and didn't do a single character voice during our morning meeting. He DID announce he's planning a 'totally healthy charity comedy roast of himself' in the warehouse Friday. so maybe brace yourself for Visit 2. - Pam" }
        ],
        failHeading: "Chart Rejected: Insufficient Basis",
        failVerdict: "You either cleared Michael right after the conference room lockdown or missed why he really put on the Prison Mike bandana.",
        failMemos: [
          { from: "CFO David Wallace (New York)", text: "Dr. Krista, please tell me you didn't clear Michael after he locked twelve employees in a room yelling about Dementors! Check Toby's incident log again." },
          { from: "Dr. Krista's Sticky Note", sticky: true, text: "Note to self: Link Michael's \"highest loyalty\" and \"charisma tune-up\" claims to Toby's HR Incident Log, unpack the abandonment fear, and stamp ONGOING CARE." }
        ],
        walkoutLines: [
          { s: "michael", body: "standing_6", port: "portrait_4", kBody: "action_4", kPort: "portrait_3",
            t: "\"You know what?! This office is WORSE than prison! At least in prison nobody judges my improv! Tell Toby I'm leaving!\"" }
        ]
      }
    },

    // =========================================================================
    // EPISODE 3 - VISIT 2: "The Roast of Michael Scott"
    // =========================================================================
    {
      num: 2,
      title: "The Roast of Michael Scott",
      startTrust: 58,
      waitingRoom: [
        "Michael is staring blankly at his knees with a crumpled Wonder Bread wrapper sticking halfway out of his suit pocket.",
        "Michael asked the receptionist softly if \"pigeons hold grudges when you throw whole slices at them.\"",
        "Michael forced a giant fake grin in the hallway mirror, sighed, and tapped lightly on the door."
      ],
      forcedEntryLine: {
        s: "michael", body: "standing_5", port: "portrait_3", kBody: "standing_0", kPort: "portrait_5", sfx: "knock",
        t: "*A distracted, shaky knock. Michael shuffles in clutching his temples before trying to perk up.* \"Hey, Doc. Everything's fine! Great week! Hilarious week! Zero emotional damage!\""
      },
      docs: [
        {
          id: "m2_journal",
          tab: "Weekly Journal",
          title: "Michael's \"Bulletproof Comedian\" Check-In",
          subtitle: "Homework: faint tear smudge next to the smiley face in the corner",
          fields: [
            { id: "m2_skin", label: "Reaction to Warehouse Roast", value: "Bulletproof comedian thick skin! I demanded a comedy roast of myself and loved every single laugh, pure Comedy Central gold!" },
            { id: "m2_att", label: "Work Attendance This Week", value: "Attended every single shift with radiant energy! Never missed a beat at the helm of Dunder Mifflin Scranton." },
            { id: "m2_family", label: "Staff Relationship Check", value: "Closer than ever! My staff looks at me like their cool, fun, universally beloved dad." },
            { id: "m2_coping", label: "Healthy Coping Win", value: "Zero Prison Mike appearances all week, kept the purple bandana locked in my desk." }
          ]
        },
        {
          id: "m2_park",
          tab: "Absence & Park Slip",
          title: "Branch Absence Log & Nay Aug Park Wellness Note",
          subtitle: "Forwarded quietly by Jim Halpert",
          fields: [
            { id: "m2_absent", label: "Unexcused Branch Absence (Nov 19–20)", value: "Michael vanished immediately after Friday's warehouse roast and no-showed two full workdays without calling in, leaving Dwight Schrute to declare \"Emergency Martial Law\" in Sales." },
            { id: "m2_pigeons", label: "Nay Aug Park Ranger Slip (Nov 20, 1:15 PM)", value: "Observed middle-aged male in charcoal suit sitting alone on a frozen park bench throwing entire unsliced loaves of Wonder Bread onto empty grass where zero pigeons were present, softly whispering \"Caw... caw...\"" },
            { id: "m2_jimnote", label: "Jim's Postscript", value: "Hey Dr. Krista, we honestly thought he wanted a real roast. Watching him force a smile and bolt felt awful. Please go easy on him." }
          ]
        },
        {
          id: "m2_roast",
          tab: "Roast Recap",
          title: "Pam & Jim's Warehouse Roast Summary",
          subtitle: "Confidential Context: Handwritten on Dunder Mifflin Memo Paper",
          fields: [
            { id: "m2_quotes", label: "Highlights From the Stage", value: "Stanley laughed till he cried over Michael's cluelessness; Angela called him shallow; Oscar ranted in Spanish about his management; Kelly, Meredith, and Darryl roasted his desperate need for attention, and Pam joked about seeing him naked. Michael stopped smiling halfway through and walked out." },
            { id: "m2_dwight", label: "Dwight's Reaction", value: "Dwight tried to defend Michael's honor by screaming at the crowd, which somehow made the silence even more awkward." },
            { id: "m2_score", label: "Taped to Back of Folder", value: "I AM NOT CRYING. OFFICIAL ROAST SCOREBOARD: MICHAEL 100, UNGRATEFUL STAFF 0 (WINNER: MICHAEL!) [scrawled in shaky black marker]" }
          ]
        }
      ],
      clues: [
        {
          id: "m2_c_pigeons",
          type: "pair",
          pair: ["m2_att", "m2_pigeons"],
          title: "Invisible Pigeons at Nay Aug Park",
          desc: "Claims \"radiant attendance all week,\" yet no-showed two days and sat alone in Nay Aug Park throwing whole slices of bread at zero pigeons."
        },
        {
          id: "m2_c_roast",
          type: "pair",
          pair: ["m2_skin", "m2_quotes"],
          title: "The Shattered Warehouse Roast",
          desc: "Claims \"bulletproof thick skin and loved every laugh,\" yet the staff's brutally honest roast jokes shattered him and drove him out of the warehouse."
        },
        {
          id: "m2_c_dad",
          type: "pair",
          pair: ["m2_family", "m2_absent"],
          title: "The \"Cool Dad\" Illusion Cracked",
          desc: "Claims his staff treats him like a \"beloved dad,\" yet vanished for two days straight the moment their real workplace frustrations came out."
        },
        {
          id: "m2_c_score",
          type: "solo",
          target: "m2_score",
          title: "\"I Am Not Crying\" Scoreboard",
          desc: "Taped a shaky-marker scoreboard claiming \"I AM NOT CRYING. MICHAEL 100, STAFF 0\" to the back of his own folder."
        }
      ],
      warmup: {
        highTrustLines: [
          { s: "michael", body: "idle_4", port: "portrait_2", kBody: "idle_7", kPort: "portrait_0",
            t: "\"First, gold star for me! Zero Prison Mike all week! Put the bandana in a drawer and everything. Totally normal, totally thick-skinned week!\"" },
          { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "idle_7", rPort: "portrait_6",
            t: "\"I'm genuinely proud of you for retiring the bandana, Michael. That said... you look like you haven't slept since Friday.\"" }
        ],
        lowTrustLines: [
          { s: "michael", body: "casual_1", port: "portrait_2", kBody: "idle_6", kPort: "portrait_0",
            t: "\"Alright, I'm here. Zero bandanas, zero conference-room lockdowns. Can we skip the lecturing part today? I already got plenty of that in the warehouse.\"" },
          { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "emotion_6", rPort: "portrait_6",
            t: "\"No lectures today, Michael. I hear you, sounds like Friday really knocked the wind out of you.\"" }
        ],
        choices: [
          {
            label: "\"Zero Prison Mike all week is real progress. How are you *actually* holding up?\"",
            tag: "Warm", tagKind: "gentle", trustDelta: 10,
            lines: [
              { s: "michael", body: "props_5", port: "portrait_2", kBody: "idle_7", kPort: "portrait_0",
                t: "\"Holding up great! Rock solid! Like a rock... that occasionally gets hit with really mean, oddly specific jokes.\"" }
            ]
          },
          {
            label: "\"Just checking, is that a Wonder Bread wrapper sticking out of your pocket?\"",
            tag: "Dry Wit", tagKind: "key", trustDelta: 5,
            lines: [
              { s: "michael", body: "props_6", port: "portrait_3", kBody: "reactions_3", kPort: "portrait_7",
                t: "\"What?! That's, carb-loading! Very popular among elite regional managers!\"" }
            ]
          },
          {
            label: "\"Let's look honestly at what happened at the warehouse roast.\"",
            tag: "Direct", tagKind: "press", trustDelta: 0,
            lines: [
              { s: "michael", body: "casual_3", port: "portrait_2", kBody: "idle_6", kPort: "portrait_1",
                t: "\"Nothing happened! Just a bunch of hilariously brutal comedy legends roasting their beloved leader!\"" }
            ]
          }
        ]
      },
      waves: [
        {
          title: "WAVE 1: Behind the Comedy Roast Smile",
          sub: "Unpack what actually happened in the warehouse, and at Nay Aug Park",
          cards: [
            {
              id: "m2_w1_roast",
              title: "Ask about his \"bulletproof thick skin\" at the roast",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "idle_5", rPort: "portrait_1",
                  t: "\"Your journal says you demanded a comedy roast of yourself and 'loved every single laugh', bulletproof comedian thick skin.\"" },
                { s: "michael", body: "idle_3", port: "portrait_0", kBody: "reactions_5", kPort: "portrait_2", tb: "office/stanley",
                  t: "\"Oh, pure electric banter! Stanley was laughing so hard he almost dropped his crossword! [And] Kelly and Meredith were doing classic Friars Club material! Even Angela got in a zinger! Total lovefest. I won 100 to 0!\"" },
                { s: "michael", body: "idle_4", port: "portrait_2", kBody: "idle_6", kPort: "portrait_1", tb: "office/angela",
                  t: "\"Honestly, if you can't laugh at fifteen coworkers listing every single flaw in your soul under fluorescent warehouse lights, you shouldn't be in showbiz!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: The Shattered Warehouse Roast",
                  reqClue: "m2_c_roast", isBreakthrough: true, trustDelta: 10, btTitle: "THE SMILE CRACKS",
                  lines: [
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "props_7", rPort: "portrait_6", tb: "office/oscar",
                      t: "\"Michael, Pam and Jim wrote to me. Oscar yelled at you in Spanish, Angela called you shallow, Darryl and Kelly roasted how needy you are. and halfway through you stopped smiling and walked right out.\"" },
                    { s: "michael", body: "emotion_4", port: "portrait_5", kBody: "reactions_2", kPort: "portrait_5", tb: "office/pam",
                      t: "\"Even *Pam* went up there, Krista! Sweet little Pam Beesly! And Stanley was laughing harder than I've seen him laugh in ten years. *at me*! I thought we were doing playful ribbing! Instead they just stood up there and told me everything they hate about me!\"" },
                    { s: "krista", body: "idle_7", port: "portrait_5", rBody: "emotion_5", rPort: "portrait_5",
                      t: "\"Of course that gutted you, Michael. You thought you were inviting your family to celebrate you, and instead you got an unfiltered employee grievance session.\"" }
                  ]
                },
                {
                  label: "Present Receipt: \"I Am Not Crying\" Scoreboard",
                  reqClue: "m2_c_score", isBreakthrough: true, trustDelta: 10, btTitle: "SCOREBOARD BUSTED",
                  lines: [
                    { s: "krista", body: "action_2", port: "portrait_5", rBody: "props_5", rPort: "portrait_2",
                      t: "\"You taped a sheet to the back of your own folder in shaking black marker saying 'I AM NOT CRYING. MICHAEL 100, UNGRATEFUL STAFF 0.'\"" },
                    { s: "michael", body: "emotion_5", port: "portrait_5", kBody: "props_5", kPort: "portrait_5",
                      t: "\"...Okay, fine, I was crying a *little*! Maybe a lot! It felt like getting jumped in an alley by everyone you ever bought birthday cake for!\"" },
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "emotion_6", rPort: "portrait_6",
                      t: "\"It's okay that it hurt, Michael. You don't have to keep score against your own feelings in here.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"Asking for a roast when you're already craving approval is brutal.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "michael", body: "casual_3", port: "portrait_2", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"Hey, Dean Martin did roasts! Nobody ever told Dean Martin he was lonely in Spanish!\"" }
                  ]
                },
                {
                  label: "Direct Press: \"You literally demanded the roast, what did you think they'd say?\"",
                  tag: "Press", tagKind: "press", trustDelta: -15,
                  lines: [
                    { s: "michael", body: "emotion_1", port: "portrait_4", kBody: "action_5", kPort: "portrait_2",
                      t: "\"I thought they'd say 'Michael, you're TOO handsome and TOO generous!' Is that so much to ask?!\"" }
                  ]
                }
              ]
            },
            {
              id: "m2_w1_cast",
              title: "Ask whose roast jokes stung the worst",
              intro: [
                { s: "krista", body: "idle_6", port: "portrait_5", rBody: "emotion_6", rPort: "portrait_6",
                  t: "\"When everyone took turns at that microphone, whose jokes actually stuck in your ribs afterward?\"" },
                { s: "michael", body: "idle_7", port: "portrait_6", kBody: "reactions_2", kPort: "portrait_5", tb: "office/darryl",
                  t: "\"Darryl looked so calm up there... Kelly said I only do things for attention... Meredith offered to sleep with me *only* if nobody else was left on earth...\"" },
                { s: "michael", body: "props_7", port: "portrait_6", kBody: "idle_7", kPort: "portrait_5", tb: "office/kelly",
                  t: "\"Even Andy was strumming a banjo! And Creed just stared at me and whispered something about a cult! Only Dwight stood up to defend me!\"" }
              ],
              responses: [
                {
                  label: "\"Hearing real frustrations from people you look up to hits way harder than stranger jokes.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "michael", body: "emotion_6", port: "portrait_6", kBody: "props_7", kPort: "portrait_5", tb: "office/meredith",
                      t: "\"Exactly! When Meredith rejects you on stage in front of Accounting, you really start rethinking your whole life.\"" }
                  ]
                },
                {
                  label: "\"Wait, what did Dwight do to defend you?\"",
                  tag: "Light", tagKind: "key", trustDelta: 5,
                  lines: [
                    { s: "michael", body: "idle_0", port: "portrait_7", kBody: "reactions_3", kPort: "portrait_7", tb: "office/dwight",
                      t: "\"He called them all traitorous swine and threatened to revoke their beet privileges. Honestly... kind of sweet.\"" }
                  ]
                }
              ]
            },
            {
              id: "m2_w1_dwight",
              title: "Check in on Dwight & the rest of the branch",
              intro: [
                { s: "krista", body: "idle_3", port: "portrait_0", rBody: "idle_6", rPort: "portrait_2", tb: "office/kevin",
                  t: "\"Did anyone from the office reach out afterward. Kevin, Phyllis, Andy?\"" },
                { s: "michael", body: "idle_7", port: "portrait_6", kBody: "idle_7", kPort: "portrait_0", tb: "office/phyllis",
                  t: "\"Phyllis left a warm muffin on my desk... Kevin texted me 'Sorry I called you weird, I still like your chili jokes'... and Creed left me a single mung bean.\"" }
              ],
              responses: [
                {
                  label: "\"Notice that? Even after roasting you, they were checking to make sure you were okay.\"",
                  tag: "Insight", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "michael", body: "props_1", port: "portrait_6", kBody: "idle_7", kPort: "portrait_0", tb: "office/creed",
                      t: "\"...Huh. Even the mung bean? Those are very nutritious, though they smell like death.\"" }
                  ]
                }
              ]
            }
          ]
        },
        {
          title: "WAVE 2: Wonder Bread at Nay Aug Park",
          sub: "Confront the two-day vanishing act and the painful gap between \"boss\" and \"family\"",
          cards: [
            {
              id: "m2_w2_pigeons",
              title: "Ask about his \"radiant attendance all week\"",
              isKey: true,
              intro: [
                { s: "krista", body: "idle_6", port: "portrait_5", rBody: "props_5", rPort: "portrait_2",
                  t: "\"You wrote that you attended every single shift with 'radiant energy' after Friday. Be straight with me, Michael, were you actually at Dunder Mifflin?\"" },
                { s: "michael", body: "idle_2", port: "portrait_1", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"Of course! Never missed a beat! Captain never leaves the ship! Just... stepped out briefly for some outdoor strategic brainstorming in nature!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Invisible Pigeons at Nay Aug Park",
                  reqClue: "m2_c_pigeons", isBreakthrough: true, trustDelta: 15, btTitle: "WONDER BREAD BREAKTHROUGH",
                  lines: [
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "props_4", rPort: "portrait_3", tb: "office/jim",
                      t: "\"Michael... Jim sent over the attendance log and a park ranger's wellness slip. You vanished for two days and sat alone on a frozen bench in Nay Aug Park throwing whole slices of Wonder Bread at zero pigeons while whispering 'caw.'\"" },
                    { s: "michael", body: "emotion_4", port: "portrait_5", kBody: "reactions_2", kPort: "portrait_5",
                      t: "*Michael buries his face in both hands, shoulders shaking.* \"...They all flew south for the winter, Krista! Even the *pigeons* left me! I was just sitting there throwing whole pieces of bread onto dead grass thinking, 'God, I'm forty-something years old and the people I thought were my family think I'm a joke.'\"" },
                    { s: "krista", body: "props_5", port: "portrait_5", rBody: "emotion_5", rPort: "portrait_5",
                      t: "\"Look at me, Michael. Take a tissue. Jim sent that note because he felt *awful* watching you walk out. They didn't roast you because they hate you, they roasted you because they thought their boss could take a joke like any regular coworker.\"" },
                    { s: "michael", body: "emotion_6", port: "portrait_6", kBody: "idle_7", kPort: "portrait_5",
                      t: "\"...Regular coworkers don't break your heart like that. I guess... I put my whole heart inside a mid-size regional paper company and forgot they all have real families to go home to.\"" }
                  ]
                },
                {
                  label: "Present Receipt: The \"Cool Dad\" Illusion Cracked",
                  reqClue: "m2_c_dad", isBreakthrough: true, trustDelta: 10, btTitle: "BOSS VS. FAMILY",
                  lines: [
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "emotion_6", rPort: "portrait_6",
                      t: "\"You wrote that the staff sees you as their 'beloved dad', yet you disappeared for two days and left Dwight declaring martial law the second their real workplace frustrations came out.\"" },
                    { s: "michael", body: "emotion_5", port: "portrait_5", kBody: "reactions_2", kPort: "portrait_5",
                      t: "\"...Because when you think of yourself as their dad, hearing them laugh at you feels like betrayal. It's so lonely realizing they're just employees clocking out at five.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"Sometimes hiding on a park bench feels safer than facing people who embarrassed you.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "michael", body: "idle_7", port: "portrait_6", kBody: "reactions_2", kPort: "portrait_5",
                      t: "\"...Parks are quiet. Nobody roasts you on a bench. Except squirrels. Squirrels are very judgmental.\"" }
                  ]
                },
                {
                  label: "Direct Press: \"No-showing for two days and leaving Dwight in charge is wildly irresponsible.\"",
                  tag: "Press", tagKind: "press", trustDelta: -15,
                  lines: [
                    { s: "michael", body: "emotion_0", port: "portrait_4", kBody: "action_5", kPort: "portrait_2",
                      t: "\"Fine! Write me up! Add it to Toby's binder! Everybody loves kicking Michael!\"" }
                  ]
                }
              ]
            },
            {
              id: "m2_w2_jim",
              title: "Share Jim's quiet postscript with him",
              intro: [
                { s: "krista", body: "idle_7", port: "portrait_0", rBody: "emotion_6", rPort: "portrait_6", tb: "office/jim",
                  t: "\"You think everyone in that warehouse hates you. Want to know what Jim actually wrote at the bottom of your folder? He said they genuinely thought you wanted a real roast, and watching you walk out hurt, and asked me to go easy on you.\"" },
                { s: "michael", body: "idle_0", port: "portrait_7", kBody: "props_6", kPort: "portrait_7",
                  t: "\"...Jim wrote that? Tall, cool Jim Halpert actually worried about me? Wait, don't tell him I smiled, he'll look at an invisible camera.\"" }
              ],
              responses: [
                {
                  label: "\"You matter to those people way more than your panicked brain thinks you do.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "michael", body: "emotion_7", port: "portrait_7", kBody: "idle_7", kPort: "portrait_7",
                      t: "\"...Thanks, Dr. Krista. Seriously. Still might stay away from Wonder Bread for a while, though.\"" }
                  ]
                }
              ]
            },
            {
              id: "m2_w2_andy",
              title: "Talk about how he handles awkwardness",
              intro: [
                { s: "krista", body: "idle_6", port: "portrait_1", rBody: "casual_3", rPort: "portrait_2", tb: "office/andy",
                  t: "\"Notice a pattern between Visit 1 and Visit 2? When you feel rejected, you either turn into a cartoon character or vanish completely.\"" },
                { s: "michael", body: "idle_6", port: "portrait_6", kBody: "idle_7", kPort: "portrait_0",
                  t: "\"Huh... yeah. Either I'm Prison Mike, or I'm Ghost Mike feeding invisible birds. Regular Michael never really sticks around to talk it out.\"" }
              ],
              responses: [
                {
                  label: "\"Next week, let's see what happens when Regular Michael stays in the room.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "michael", body: "casual_7", port: "portrait_7", kBody: "reactions_7", kPort: "portrait_0",
                      t: "\"Regular Michael. Alright. No bandanas, no park benches. Deal.\"" }
                  ]
                }
              ]
            }
          ]
        }
      ],
      eval: {
        drivers: [
          { id: "d_true", text: "Painful Boundary Confusion Between Workplace & Family", requiresBreakthrough: true, correct: true },
          { id: "d_w1", text: "Compulsive Wonder Bread & Pigeon Obsession" },
          { id: "d_w2", text: "Pure Indifference to Coworker Opinions" },
          { id: "d_w3", text: "Unresolved Feud Over Dwight's Martial Law" }
        ],
        focuses: [
          { id: "f_true", text: "Process Hurt Honestly & Distinguish Real Care From Applause", correct: true },
          { id: "f_w1", text: "Ban All Warehouse Comedy Events Indefinitely" },
          { id: "f_w2", text: "Approve Immediate Discharge After Park Bench Incident" }
        ],
        stamps: [
          { id: "APPROVED", label: "APPROVED", cls: "approved" },
          { id: "ONGOING", label: "ONGOING CARE", cls: "ongoing", correct: true },
          { id: "HOLD", label: "HOLD / DENY", cls: "hold" }
        ],
        winHeading: "Exact Clinical Match!",
        winVerdict: "Major emotional breakthrough. Michael finally faced the hurt behind the roast. One final session will seal his discharge.",
        winMemos: [
          { from: "Next-Morning Note: Jim Halpert", text: "Dr. Krista, Michael walked back into the office this morning actually smiling, brought Stanley a real pretzel, and didn't snap at anybody. He DID spend three hours furiously scribbling in a spiral notebook with his tongue sticking out. pretty sure he's planning a comeback. Good luck on Visit 3! - Jim" }
        ],
        failHeading: "Chart Rejected: Check the Park Slip!",
        failVerdict: "Compare Michael's \"radiant attendance\" and \"thick skin\" journal against the Nay Aug Park slip and Pam's roast recap.",
        failMemos: [
          { from: "Dr. Krista's Sticky Note", sticky: true, text: "Note to self: Pin the Invisible Pigeons & Warehouse Roast receipts at the Prep Desk, unpack why the boss-vs-family gap hurt so badly, and stamp ONGOING CARE." }
        ],
        walkoutLines: [
          { s: "michael", body: "standing_6", port: "portrait_4", kBody: "action_4", kPort: "portrait_3",
            t: "\"Forget it! First the warehouse, now you! I'm going back to Nay Aug Park, at least the benches listen!\"" }
        ]
      }
    },

    // =========================================================================
    // EPISODE 3 - VISIT 3: "Boom, Roasted" (Episode 3 Finale)
    // =========================================================================
    {
      num: 3,
      title: "Boom, Roasted",
      startTrust: 68,
      waitingRoom: [
        "Michael is sitting calmly in the waiting room, chuckling quietly to himself while flipping through a thick spiral notebook.",
        "Michael complimented the receptionist's sweater without adding \"that's what she said\", a genuine personal record.",
        "Michael tucked his notebook inside his folder, straightened his red-striped tie, and knocked politely."
      ],
      forcedEntryLine: {
        s: "michael", body: "standing_7", port: "portrait_7", kBody: "standing_1", kPort: "portrait_7", sfx: "knock",
        t: "*Polite, cheerful knock.* \"Morning, Dr. Krista! Regular Michael reporting for duty, no bandana, no Wonder Bread, ready to graduate!\""
      },
      docs: [
        {
          id: "m3_discharge",
          tab: "Discharge Form",
          title: "Michael's \"100% Healed & Forgiving\" Self-Clearance",
          subtitle: "Neatly filled out: only two tiny smiley-face doodles in the margins",
          fields: [
            { id: "m3_zen", label: "Current Feelings About the Roast", value: "100% healed and serene! Total Zen forgiveness, zero grudges, zero plans to ever mention the roast again!" },
            { id: "m3_growth", label: "Workplace Boundary Progress", value: "Dropped the characters! Bought Stanley a pretzel, asked Erin and Kevin about their weekend like a normal adult, and actually listened." },
            { id: "m3_fear", label: "Personal Reflection", value: "Still secretly worried that nobody at Dunder Mifflin actually likes *regular* Michael unless I'm putting on a big show." },
            { id: "m3_cured", label: "Final Clearance Checkbox", value: "[X] OFFICIALLY CURED FOREVER. CLEARED TO HEADLINE SCRANTON IMPROV FEST! (checked in thick red crayon by Michael)" }
          ]
        },
        {
          id: "m3_notebook",
          tab: "Revenge Notebook",
          title: "Spiral Notebook Accidentally Left Inside Folder",
          subtitle: "Cover labeled: \"OPERATION BOOM, ROASTED: 12 PAGES OF REVENGE DRAFTS (TOP SECRET)\"",
          fields: [
            { id: "m3_jim_dwight", label: "Page 1: Jim & Dwight Drafts", value: "\"Jim, you're 6'11 and weigh 90 pounds. Gumby has a better body than you. Boom, roasted! Dwight, kiss-ass. Boom, roasted!\"" },
            { id: "m3_kev_stan", label: "Page 4: Stanley, Kevin & Oscar Drafts", value: "\"Stanley, you crush your wife during sex and your heart sucks. Boom, roasted! Kevin, I can't decide between a fat joke and a dumb joke. Boom, roasted! Oscar, you're gay. Boom, roasted!\"" },
            { id: "m3_andy_creed", label: "Page 9: Andy, Angela & Creed Drafts", value: "\"Andy, Cornell called, they think you suck! Boom, roasted! Angela, where's Angela? Oh, didn't see you behind that grain of rice. Boom, roasted! Creed, your teeth called, your breath stinks. Boom, roasted!\"" },
            { id: "m3_margin", label: "Handwritten Note on Page 12", value: "Wait... reading these back, they aren't even mean. They're just goofy. Maybe I actually just want to make them laugh again." }
          ]
        },
        {
          id: "m3_progress",
          tab: "Branch Progress",
          title: "Scranton 2-Week Review & Corporate Sign-Off",
          subtitle: "Co-Signed by Pam Beesly, Jim Halpert & CFO David Wallace",
          fields: [
            { id: "m3_sales", label: "Branch Performance & Morale", value: "Scranton is #1 in Dunder Mifflin quarterly sales again! Zero HR incidents for 14 straight days. Michael even calmed Gabe Lewis down during a corporate visit without mocking him." },
            { id: "m3_warmth", label: "Staff Feedback (Pam & Jim)", value: "The real, unforced Michael, buying Stanley a pretzel, genuinely asking Erin how her week is going, and backing up his team, is why everyone here genuinely cares about him. Zero comedy characters needed!" },
            { id: "m3_holly", label: "Corporate HR Postscript (David Wallace)", value: "Ready to close Michael's mandatory counseling cleanly once Dr. Krista stamps APPROVED. Also: Toby's temporary replacement from Nashua, Holly Flax, starts next Monday. Think Michael might actually get along with her!" }
          ]
        }
      ],
      clues: [
        {
          id: "m3_c_revenge",
          type: "pair",
          pair: ["m3_zen", "m3_jim_dwight"],
          title: "12-Page \"Boom, Roasted\" Notebook",
          desc: "Claims \"zero plans to ever mention the roast again,\" yet tucked a 12-page \"OPERATION BOOM, ROASTED\" retaliation notebook right inside his own folder!"
        },
        {
          id: "m3_c_realcare",
          type: "pair",
          pair: ["m3_fear", "m3_warmth"],
          title: "They Care About Real Michael",
          desc: "Worries nobody likes regular Michael without a big show, directly disproved by Pam & Jim's review praising his genuine, unforced kindness."
        },
        {
          id: "m3_c_crayon",
          type: "solo",
          target: "m3_cured",
          title: "Red-Crayon Self-Clearance",
          desc: "Checked his own \"OFFICIALLY CURED FOREVER. CLEARED TO HEADLINE SCRANTON IMPROV FEST\" box in thick red crayon."
        }
      ],
      warmup: {
        lines: [
          { s: "michael", body: "props_0", port: "portrait_7", kBody: "props_6", kPort: "portrait_7", tb: "office/erin",
            t: "\"Morning, Dr. Krista! Two full weeks, zero HR incidents! I asked Erin how her weekend was and actually *listened* to a twelve-minute story about her ant farm, and didn't interrupt once!\"" },
          { s: "krista", body: "reactions_3", port: "portrait_7", rBody: "idle_0", rPort: "portrait_0", tb: "office/gabe",
            t: "\"And David Wallace wrote that you survived an entire corporate check-in with Gabe Lewis without mocking him once, AND Scranton is back at #1 in sales.\"" },
          { s: "michael", body: "idle_5", port: "portrait_1", kBody: "idle_6", kPort: "portrait_1",
            t: "\"Pure executive Zen! Completely over the roast, totally serene, definitely didn't spend twelve pages writing hilarious zingers in a spiral notebook!\"" }
        ],
        choices: [
          {
            label: "\"You earned that #1 sales review as regular Michael, no stunts required.\"",
            tag: "Warm", tagKind: "gentle", trustDelta: 10,
            lines: [
              { s: "michael", body: "emotion_7", port: "portrait_7", kBody: "idle_7", kPort: "portrait_7",
                t: "\"...Feels weirdly nice when people like you without you having to jump off a roof onto a bouncy castle.\"" }
            ]
          },
          {
            label: "\"Hold on, why is a thick spiral notebook poking out of your folder right now?\"",
            tag: "Dry Wit", tagKind: "key", trustDelta: 5,
            lines: [
              { s: "michael", body: "props_3", port: "portrait_2", kBody: "reactions_3", kPort: "portrait_7",
                t: "\"Oh! That's just... quarterly paper-density sketches! Definitely not twelve pages of comedy payback!\"" }
            ]
          },
          {
            label: "\"Let's check through your discharge packet so we can wrap this up cleanly.\"",
            tag: "Grounded", tagKind: "gentle", trustDelta: 5,
            lines: [
              { s: "michael", body: "idle_0", port: "portrait_0", kBody: "idle_0", kPort: "portrait_0",
                t: "\"Hit me with it, Doc. Ready for my diploma!\"" }
            ]
          }
        ]
      },
      waves: [
        {
          title: "WAVE 1: Operation \"Boom, Roasted\"",
          sub: "Call out the retaliation notebook gently, and show him what's really underneath it",
          cards: [
            {
              id: "m3_w1_revenge",
              title: "Ask about his \"zero grudges\" over the roast",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "idle_1", rPort: "portrait_1",
                  t: "\"Your discharge form says you've achieved 'total Zen forgiveness' and have zero plans to ever bring up the roast again.\"" },
                { s: "michael", body: "idle_2", port: "portrait_1", kBody: "reactions_5", kPort: "portrait_2", tb: "office/jim",
                  t: "\"Total Zen! Water under the Scranton bridge! Would I ever stand up and roast Jim, Dwight, Kevin, or Stanley back? Never! Way above it!\"" },
                { s: "michael", body: "props_2", port: "portrait_0", kBody: "reactions_3", kPort: "portrait_7", tb: "office/stanley",
                  t: "\"...Though purely hypothetically, if someone *did* compare Jim's body to Gumby, that would just be objective anatomical humor, right?\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: 12-Page \"Boom, Roasted\" Notebook",
                  reqClue: "m3_c_revenge", isBreakthrough: true, trustDelta: 15, btTitle: "BOOM, ROASTED!",
                  lines: [
                    { s: "krista", body: "action_2", port: "portrait_7", rBody: "props_5", rPort: "portrait_2", tb: "office/kevin",
                      t: "\"Michael, you literally left your twelve-page 'OPERATION BOOM, ROASTED' notebook inside your folder. 'Gumby has a better body than you'? 'Angela, didn't see you behind that grain of rice'? 'Cornell called, they think you suck'?\"" },
                    { s: "michael", body: "props_6", port: "portrait_3", kBody: "reactions_3", kPort: "portrait_7", tb: "office/andy",
                      t: "\"WAIT, DON'T READ PAGE FOUR OUT LOUD! ...Okay, fine, busted! I stayed up all night writing comebacks for every single person in the branch! I just didn't want to feel like the only guy who got laughed at!\"" },
                    { s: "krista", body: "idle_7", port: "portrait_7", rBody: "props_1", rPort: "portrait_6", tb: "office/angela",
                      t: "\"Look at what you wrote on Page 12, though, even your 'revenge' jokes are affectionate and goofy. You don't actually want to hurt them, Michael. You just realized you can trade a goofy jab back, laugh at yourself, and let the sting go.\"" },
                    { s: "michael", body: "emotion_7", port: "portrait_7", kBody: "props_6", kPort: "portrait_7", tb: "office/stanley",
                      t: "*Michael laughs, a real, relaxed, unforced laugh.* \"...Yeah! Wait, if I just hit Stanley with one ridiculous 'Boom, roasted!' tomorrow morning, he's gonna crack up laughing *with* me instead of at me. That actually feels. way better than holding a grudge.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"It's okay if part of you still wants one playful comeback.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "michael", body: "casual_2", port: "portrait_1", kBody: "reactions_3", kPort: "portrait_7",
                      t: "\"Heh... strictly playful! Maybe just one tiny 'Boom, roasted' for closure.\"" }
                  ]
                },
                {
                  label: "Direct Press: \"Plotting revenge against your own staff proves you haven't learned anything.\"",
                  tag: "Press", tagKind: "press", trustDelta: -15,
                  lines: [
                    { s: "michael", body: "emotion_0", port: "portrait_4", kBody: "action_5", kPort: "portrait_2",
                      t: "\"It's NOT revenge, it's comedy parity! You don't understand the craft!\"" }
                  ]
                }
              ]
            },
            {
              id: "m3_w1_realcare",
              title: "Address his fear that nobody likes \"regular Michael\"",
              isKey: true,
              intro: [
                { s: "krista", body: "props_7", port: "portrait_5", rBody: "emotion_6", rPort: "portrait_6",
                  t: "\"Down at the bottom of your form, you wrote something really honest, that you're still worried nobody at Dunder Mifflin actually likes *regular* Michael without a show.\"" },
                { s: "michael", body: "idle_7", port: "portrait_6", kBody: "idle_7", kPort: "portrait_5", tb: "office/meredith",
                  t: "\"Well, yeah... if I'm not Prison Mike, or Date Mike, or throwing a crazy party, why would anybody bother hanging around a weird middle-aged guy in a grey suit?\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: They Care About Real Michael",
                  reqClue: "m3_c_realcare", isBreakthrough: true, trustDelta: 15, btTitle: "REAL MICHAEL WINS",
                  lines: [
                    { s: "krista", body: "idle_7", port: "portrait_7", rBody: "idle_0", rPort: "portrait_7", tb: "office/pam",
                      t: "\"Read Pam and Jim's review, Michael. They didn't praise Prison Mike. They wrote that buying Stanley a pretzel, listening to Erin, and having your team's back is *why* everyone genuinely cares about you.\"" },
                    { s: "michael", body: "emotion_5", port: "portrait_5", kBody: "props_5", kPort: "portrait_5", tb: "office/creed",
                      t: "*Michael smiles through happy tears.* \"...They really said that? Without me even bribing them with pizza from Alfredo's Pizza Cafe? ...Not Pizza by Alfredo, obviously, that's a hot circle of garbage.\"" },
                    { s: "krista", body: "reactions_3", port: "portrait_7", rBody: "emotion_7", rPort: "portrait_7",
                      t: "\"Zero bribes required. The real guy in that chair is already enough.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"Look at the last two weeks, people warmed right up when you just listened.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "michael", body: "casual_7", port: "portrait_7", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"Yeah... Erin did seem really happy someone cared about her ant farm.\"" }
                  ]
                }
              ]
            },
            {
              id: "m3_w1_crayon",
              title: "Ask about the red-crayon clearance checkbox",
              intro: [
                { s: "krista", body: "reactions_3", port: "portrait_7", rBody: "props_5", rPort: "portrait_2",
                  t: "\"One tiny paperwork note at the bottom of Page 1, Michael.\"" },
                { s: "michael", body: "casual_2", port: "portrait_1", kBody: "reactions_3", kPort: "portrait_7",
                  t: "\"Ah! Just trying to save you some hand cramps, Doc!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Red-Crayon Self-Clearance",
                  reqClue: "m3_c_crayon", isBreakthrough: true, trustDelta: 10, btTitle: "CRAYON CLEARANCE",
                  lines: [
                    { s: "krista", body: "reactions_3", port: "portrait_7", rBody: "idle_6", rPort: "portrait_1",
                      t: "\"You checked 'OFFICIALLY CURED FOREVER. CLEARED TO HEADLINE SCRANTON IMPROV FEST' in thick red crayon.\"" },
                    { s: "michael", body: "casual_7", port: "portrait_7", kBody: "idle_7", kPort: "portrait_7",
                      t: "\"Okay, fair. I'll stick to regular therapy graduation and let you handle the official rubber stamp.\"" }
                  ]
                },
                {
                  label: "\"Points for enthusiasm, though I'll do the official stamping myself.\"",
                  tag: "Light", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "michael", body: "idle_0", port: "portrait_0", kBody: "idle_7", kPort: "portrait_7",
                      t: "\"Fair enough! You do have a very authoritative stamp wrist.\"" }
                  ]
                }
              ]
            }
          ]
        },
        {
          title: "WAVE 2: Ready for What's Next",
          sub: "One warm, unmasked goodbye before stamping Michael's discharge",
          cards: [
            {
              id: "m3_w2_holly",
              title: "Mention David Wallace's postscript about Nashua HR",
              intro: [
                { s: "krista", body: "idle_3", port: "portrait_7", rBody: "idle_0", rPort: "portrait_0", tb: "office/david_wallace",
                  t: "\"Before I grab my stamp. David Wallace added a quick note at the bottom of your review. While Toby's away, a temporary HR rep is transferring in from Nashua next Monday. Name's Holly Flax.\"" },
                { s: "michael", body: "emotion_0", port: "portrait_4", kBody: "reactions_3", kPort: "portrait_7", tb: "office/holly",
                  t: "\"Another HR person?! Ugh, great, probably another joyless Toby clone who hates comedy and. wait. You think she actually likes goofy jokes?\"" },
                { s: "krista", body: "idle_7", port: "portrait_7", rBody: "emotion_7", rPort: "portrait_7", tb: "office/holly",
                  t: "\"Who knows, Michael? Just meet her as *regular* Michael (no Date Mike, no Prison Mike) and see what happens when you don't try to force a connection.\"" }
              ],
              responses: [
                {
                  label: "\"You don't need employees to be your family, you're ready for real connection.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "michael", body: "emotion_7", port: "portrait_7", kBody: "standing_7", kPort: "portrait_7",
                      t: "\"Thank you, Dr. Krista. Seriously... you're the World's Best Therapist. And I didn't even have to buy a mug at Spencer Gifts to prove it.\"" }
                  ]
                },
                {
                  label: "\"Just promise me you won't do a Yoda voice on Day One.\"",
                  tag: "Dry Wit", tagKind: "key", trustDelta: 10,
                  lines: [
                    { s: "michael", body: "casual_2", port: "portrait_1", kBody: "reactions_3", kPort: "portrait_7",
                      t: "\"No promises on Day Two! If she does Yoda back, I'm marrying her. See you around, Doc!\"" }
                  ]
                }
              ]
            },
            {
              id: "m3_w2_roast_plan",
              title: "Ask how he'll handle the \"Boom, Roasted\" jokes tomorrow",
              intro: [
                { s: "krista", body: "reactions_3", port: "portrait_7", rBody: "idle_3", rPort: "portrait_0",
                  t: "\"So tomorrow morning when you walk into Dunder Mifflin, what happens to the notebook?\"" },
                { s: "michael", body: "emotion_7", port: "portrait_7", kBody: "idle_7", kPort: "portrait_7", tb: "office/oscar",
                  t: "\"I'm gonna walk in, hit everybody with a quick thirty-second 'Boom, roasted!' round, laugh *with* them when Stanley loses it, and then get back to selling paper. Zero hurt feelings. Just good vibes.\"" }
              ],
              responses: [
                {
                  label: "\"Now *that* actually sounds like a World's Best Boss.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "michael", body: "casual_7", port: "portrait_7", kBody: "props_6", kPort: "portrait_7",
                      t: "\"Boom, healed! Thanks for everything, Dr. Krista.\"" }
                  ]
                }
              ]
            }
          ]
        }
      ],
      eval: {
        isEpisodeFinale: true,
        drivers: [
          { id: "d_true", text: "Shifting From Performative Approval to Genuine Connection", requiresBreakthrough: true, correct: true },
          { id: "d_w1", text: "Unresolved Vengeance Plot Against Cornell University" },
          { id: "d_w2", text: "Permanent Cure via Red-Crayon Self-Certification" },
          { id: "d_w3", text: "Chronic Gumby-Related Jealousy Syndrome" }
        ],
        focuses: [
          { id: "f_true", text: "Close Mandated Care + Encourage Authentic Relationships Outside Work", correct: true },
          { id: "f_w1", text: "Mandate Permanent Exile to Warehouse Improv Detention" },
          { id: "f_w2", text: "Confiscate All Spiral Notebooks & Coffee Mugs" }
        ],
        stamps: [
          { id: "APPROVED", label: "APPROVED", cls: "approved", correct: true },
          { id: "ONGOING", label: "ONGOING CARE", cls: "ongoing" },
          { id: "HOLD", label: "HOLD / DENY", cls: "hold" }
        ],
        winHeading: "Episode 3 Cleared: Boom, Healed!",
        winVerdict: "Case closed with an APPROVED discharge! Michael dropped the characters, owned his real warmth, and walked out ready for genuine connection.",
        winMemos: [
          { from: "Next-Morning Email: Jim & Pam Halpert", text: "Dr. Krista, You should have seen it. Michael walked in at 9 AM, rattled off the goofiest 45-second 'Boom, roasted!' monologue in history, and had Stanley laughing so hard he nearly fell out of his chair. Everyone clapped, for real this time. And five minutes later he met Holly Flax in the annex and immediately started doing a Yoda impression. and she did one RIGHT BACK. We owe you one! - Jim & Pam" },
          { from: "Handwritten Postcard: Michael Scott", text: "Dr. Krista, Thank you for listening to regular Michael without making me feel weird. Left a box of Alfredo's Pizza Cafe (the GOOD one) with your receptionist. Also I think I just met my soulmate in HR?! Wild world. Boom, grateful! - Michael" }
        ],
        failHeading: "Discharge Held: Check the Notebook!",
        failVerdict: "Michael is ready for APPROVED, just gently call out his \"Boom, Roasted\" notebook or real-care review first!",
        failMemos: [
          { from: "CFO David Wallace", text: "Wait, you denied Michael after two spotless #1 sales weeks, OR cleared him without addressing his 12-page revenge notebook?! Check his folder again." },
          { from: "Dr. Krista's Sticky Note", sticky: true, text: "Note to self: Call out the \"Boom, Roasted\" notebook in Wave 1, pick Genuine Connection + Close Mandated Care, then slam APPROVED." }
        ],
        walkoutLines: [
          { s: "michael", body: "standing_6", port: "portrait_4", kBody: "action_4", kPort: "portrait_3",
            t: "\"Unbelievable! I brought my best zingers and you're treating me like Toby! Boom, walking out!\"" }
        ]
      }
    }
  ]
};
