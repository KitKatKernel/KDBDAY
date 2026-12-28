// Episode 4: Phillip "Lip" Gallagher - Complete 3-Visit Case Data (Shameless US Authentic Edition)
// All 80 Lip poses + 12 Shameless cast thought-bubble sprites + 48 Krista poses wired in!
window.EPISODE_4 = {
  id: "ep4",
  num: 4,
  clientName: "Lip Gallagher",
  shortName: "LIP",
  speakerKey: "lip",
  origin: "South Side Chicago",
  tabLabel: "CASE FILE #004 • SOUTH SIDE",
  avatar: "assets/lip/portrait_0.webp",
  summary: "Court-referred after smashing his mentor's car at Chicago Polytechnic and finishing 30 days of rehab. Unpack self-sabotage, the shadow of Frank Gallagher, and building a sober life on his own terms.",
  wrongMatchLines: [
    "Rough South Side story, sure, but those two lines don't actually contradict each other.",
    "Lip's being defensive there, yeah, but those records line up fine. Keep scanning his file.",
    "Not a contradiction. Keep cross-checking his paperwork before he walks in."
  ],
  wrongSoloLine: "Cynical phrasing, sure, not a standalone red flag though. Look for forged sign-offs or invalid intake entries.",
  rulebook: [],
  visits: [
    // =========================================================================
    // EPISODE 4 - VISIT 1: "The Smartest Guy in the Wreckage"
    // =========================================================================
    {
      num: 1,
      title: "The Smartest Guy in the Wreckage",
      startTrust: 55,
      trustGoal: 75,
      waitingRoom: [
        "Lip is leaning against the waiting-room doorframe with an unlit cigarette behind his ear, scanning the diplomas on the wall with a skeptical smirk.",
        "Lip drank half a gas-station coffee in one gulp and muttered something about probation offices having better chairs than this.",
        "Lip shoved both hands deep into his olive jacket pockets, exhaled hard, and gave the office door two sharp knocks."
      ],
      forcedEntryLine: {
        s: "lip", body: "standing_4", port: "portrait_0", kBody: "standing_2", kPort: "portrait_0", sfx: "knock",
        t: "*Two crisp knocks. Lip steps in with his hands buried in his jacket pockets, glancing around the warm wood office.* \"Dr. Krista? Lip Gallagher. Let's get the probation box checked so I can make my shift.\""
      },
      docs: [
        {
          id: "l1_intake",
          tab: "Self-Intake",
          title: "Outpatient Follow-Up Self-Intake",
          subtitle: "Filled out by Phillip \"Lip\" Gallagher: rushed ballpoint handwriting",
          fields: [
            { id: "l1_name", label: "Client Name & Occupation", value: "Phillip \"Lip\" Gallagher. Mechanic at Born Free Motorcycles, South Side Chicago." },
            { id: "l1_reason", label: "Reason for Referral", value: "Pure bureaucratic hoop. Got into a minor parking-lot misunderstanding on campus, already did my 30 days at rehab, and I'm 100% fine." },
            { id: "l1_quit", label: "Education & Career History", value: "Walked away from Chicago Polytechnic voluntarily. Rich-kid academia is a rigged scam anyway, I'd rather turn wrenches and keep my head down." },
            { id: "l1_emerg", label: "Sobriety Emergency Contact", value: "The Alibi Room bar payphone (ask Kev to lean out the door and yell down the block)." },
            { id: "l1_family", label: "Home & Family Situation", value: "Standard South Side chaos. Everybody's fine, I'm just helping keep the roof over the Gallagher house." },
            { id: "l1_drink", label: "Current Substance Use", value: "34 days sober. Strictly black coffee and cigarettes now." }
          ]
        },
        {
          id: "l1_poly",
          tab: "Polytech & Rehab",
          title: "Chicago Polytechnic Disciplinary & Rehab Summary",
          subtitle: "Forwarded by Cook County Probation & Prof. Clyde Youens",
          fields: [
            { id: "l1_hearing", label: "Campus Disciplinary Record", value: "Expelled from Chicago Polytechnic after smashing Professor Clyde Youens's car windshield with a tire iron at 2:00 AM (BAC 0.21) and cursing out the disciplinary board." },
            { id: "l1_rehab", label: "Rehab Discharge & Appeal Status", value: "Completed 30-day inpatient program paid directly by Prof. Youens. Academic appeal packet for reinstatement remains open and unsigned on Lip's desk. Lip scored a 2400 SAT and held full financial aid." },
            { id: "l1_youens_note", label: "Prof. Youens's Margin Note", value: "Kid's got a mind like a steel trap and a self-destruct switch to match. He blows up every good thing before it can disappoint him. Don't lecture him, just keep him in the chair." }
          ]
        },
        {
          id: "l1_southside",
          tab: "Family & Waiver",
          title: "Probation Intake Notes & Attached Slip",
          subtitle: "Clipped together with a stained cardboard bar coaster",
          fields: [
            { id: "l1_fiona", label: "Note From Fiona Gallagher", value: "Dr. Krista, thanks for taking him on sliding scale. Lip's pulling 12-hour shifts at the bike shop to pay our property taxes, dodging calls from Mandy Milkovich, and pretending he didn't care about getting kicked out of college. Please get through that thick skull." },
            { id: "l1_probation", label: "Probation Compliance Check", value: "Requires 3 completed outpatient sessions and active sobriety support to clear campus vandalism probation without jail time." },
            { id: "l1_signoff", label: "Attached Waiver (Alibi Room Coaster)", value: "OUTPATIENT THERAPY WAIVED. SUBJECT COMPLETED INDEPENDENT PSYCHOLOGY SEMINAR AT HOME. SIGNED: DR. FRANK GALLAGHER, PHD (written in smudged blue ballpoint on an Alibi Room beer coaster)." }
          ]
        }
      ],
      clues: [
        {
          id: "l1_c_expel",
          type: "pair",
          pair: ["l1_reason", "l1_hearing"],
          title: "Youens's Smashed Windshield",
          desc: "Calls it a \"minor parking-lot misunderstanding,\" yet he smashed Professor Youens's car with a tire iron at 0.21 BAC and got expelled."
        },
        {
          id: "l1_c_appeal",
          type: "pair",
          pair: ["l1_quit", "l1_rehab"],
          title: "Unsigned Reinstatement Appeal",
          desc: "Claims he \"walked away voluntarily\" from a \"rich-kid scam,\" yet Prof. Youens paid his rehab slot and left an open appeal packet Lip won't touch."
        },
        {
          id: "l1_c_frank",
          type: "solo",
          target: "l1_signoff",
          title: "Frank's Bar-Coaster Waiver",
          desc: "A forged outpatient waiver signed \"Dr. Frank Gallagher, PhD\" on a stained Alibi Room beer coaster."
        },
        {
          id: "l1_c_alibi",
          type: "solo",
          target: "l1_emerg",
          title: "Alibi Room Payphone Contact",
          desc: "Listed the local neighborhood bar's payphone (\"ask Kev to yell down the block\") as his sobriety emergency contact."
        }
      ],
      warmup: {
        lines: [
          { s: "lip", body: "props_4", port: "portrait_1", kBody: "idle_0", kPort: "portrait_0",
            t: "*Lip drops into the chair, takes a sip of his takeaway coffee, and gives a wry smirk.* \"Nice mahogany setup. Look, I'll save us both forty-five minutes. I did my thirty days, I'm sober, I'm working wrenches at Brad's bike shop. Just sign the court slip and I'm out of your hair.\"" },
          { s: "krista", body: "idle_6", port: "portrait_0", rBody: "idle_0", rPort: "portrait_0",
            t: "\"Appreciate the efficiency, Lip. Probation actually wants three full sessions, so since you're stuck with me for fifty minutes, you might as well get something useful out of it.\"" },
          { s: "lip", body: "talking_2", port: "portrait_2", kBody: "idle_3", kPort: "portrait_0", tb: "shameless/fiona",
            t: "\"Great. Let me guess, Fiona already slipped you a dramatic essay about my wasted potential and how I'm supposedly spiraling?\"" }
        ],
        choices: [
          {
            label: "\"No lectures on wasted potential today. Just two adults talking straight.\"",
            tag: "Grounded", tagKind: "gentle", trustDelta: 10,
            lines: [
              { s: "lip", body: "talking_5", port: "portrait_1", kBody: "idle_7", kPort: "portrait_0",
                t: "\"Alright. First therapist who didn't immediately ask me how my childhood made me feel in thirty seconds flat. Points for that.\"" }
            ]
          },
          {
            label: "\"Wait, your dad's 'PhD waiver' on an Alibi Room coaster didn't convince probation?\"",
            tag: "Dry Wit", tagKind: "key", trustDelta: 5,
            lines: [
              { s: "lip", body: "sincere_5", port: "portrait_7", kBody: "reactions_3", kPort: "portrait_7", tb: "shameless/frank",
                t: "*Lip lets out a short, genuine laugh.* \"God, Frank actually shoved that in my folder? The man will forge a medical degree before he gets a real job.\"" }
            ]
          },
          {
            label: "\"You're on probation for felony vandalism, Lip. Drop the attitude.\"",
            tag: "Firm", tagKind: "press", trustDelta: -10,
            lines: [
              { s: "lip", body: "defensive_0", port: "portrait_2", kBody: "action_5", kPort: "portrait_2",
                t: "\"There it is. The probation-officer voice. Gonna be a long fifty minutes.\"" }
            ]
          }
        ]
      },
      waves: [
        {
          title: "WAVE 1: Behind the Cynic Armor",
          sub: "Spot where Lip's \"I don't care\" posture clashes with the campus and family records",
          cards: [
            {
              id: "l1_w1_expel",
              title: "Ask about his \"minor parking-lot misunderstanding\"",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "defensive_1", rPort: "portrait_2",
                  t: "\"Your intake form calls what happened at Chicago Polytechnic a 'minor parking-lot misunderstanding.' Care to fill in the blanks?\"" },
                { s: "lip", body: "talking_1", port: "portrait_1", kBody: "reactions_5", kPort: "portrait_2", tb: "shameless/youens",
                  t: "\"Bunch of trust-fund administrators overreacting to a bad night. Look, Professor Youens and I had a disagreement, things got loud, and I figured I was done playing campus mascot anyway.\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Youens's Smashed Windshield",
                  reqClue: "l1_c_expel", isBreakthrough: true, trustDelta: 10, btTitle: "TIRE IRON AT 2 AM",
                  lines: [
                    { s: "krista", body: "action_2", port: "portrait_2", rBody: "nervous_0", rPort: "portrait_3", tb: "shameless/youens",
                      t: "\"Lip, the disciplinary record says you blew a 0.21 BAC at two in the morning and took a tire iron to Professor Youens's windshield, the same guy who actually fought for you.\"" },
                    { s: "lip", body: "defensive_4", port: "portrait_5", kBody: "props_7", kPort: "portrait_5",
                      t: "*Lip rubs the back of his neck, the smirk dropping fast.* \"...Yeah. Okay. Fine. I blacked out, lost my mind, and wrecked the car of the one professor who ever took me seriously. Happy?\"" },
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "idle_6", rPort: "portrait_5",
                      t: "\"Not trying to rub your nose in it. I'm trying to figure out why you aimed a tire iron right at the person who believed in you.\"" }
                  ]
                },
                {
                  label: "Present Receipt: Frank's Bar-Coaster Waiver",
                  reqClue: "l1_c_frank", isBreakthrough: true, trustDelta: 10, btTitle: "DR. FRANK GALLAGHER",
                  lines: [
                    { s: "krista", body: "action_0", port: "portrait_0", rBody: "props_6", rPort: "portrait_5", tb: "shameless/frank",
                      t: "\"Also, your dad clipped an Alibi Room beer coaster to your probation file claiming 'Dr. Frank Gallagher, PhD' cleared you for independent home psychology.\"" },
                    { s: "lip", body: "props_6", port: "portrait_5", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"Classic Frank. Probably traded my folder for a free draft while I was tying my boots. Look, I'm not him, Doc. I'm actually showing up here.\"" },
                    { s: "krista", body: "idle_7", port: "portrait_0", rBody: "sincere_0", rPort: "portrait_0",
                      t: "\"You are showing up. And I can see how hard you're working to prove you're nothing like Frank.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"Sounds like campus started feeling like a pressure cooker.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "lip", body: "idle_3", port: "portrait_5", kBody: "idle_6", kPort: "portrait_1",
                      t: "\"Try sitting in a robotics lab surrounded by kids whose dads own skyscrapers while your sister texts you that the gas got shut off again.\"" }
                  ]
                },
                {
                  label: "Direct Press: \"You threw away a full ride over a drunken tantrum.\"",
                  tag: "Press", tagKind: "press", trustDelta: -15,
                  lines: [
                    { s: "lip", body: "angry_0", port: "portrait_4", kBody: "action_5", kPort: "portrait_2",
                      t: "\"Oh, thanks for the fresh insight! Nobody on the entire South Side thought to yell that at me yet!\"" }
                  ]
                }
              ]
            },
            {
              id: "l1_w1_alibi",
              title: "Ask about his sobriety support network",
              intro: [
                { s: "krista", body: "idle_6", port: "portrait_1", rBody: "props_5", rPort: "portrait_0",
                  t: "\"Thirty-four days sober is real work, Lip. When a craving hits at midnight, who's on your call list?\"" },
                { s: "lip", body: "talking_5", port: "portrait_1", kBody: "reactions_5", kPort: "portrait_2", tb: "shameless/kev",
                  t: "\"I handle my own stuff. Worst case, Kev and Veronica live right next door. Kev's got the lungs of a foghorn, he can hear a fire alarm three blocks away.\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Alibi Room Payphone Contact",
                  reqClue: "l1_c_alibi", isBreakthrough: true, trustDelta: 10, btTitle: "BAR PAYPHONE CONTACT",
                  lines: [
                    { s: "krista", body: "props_7", port: "portrait_1", rBody: "nervous_1", rPort: "portrait_3", tb: "shameless/veronica",
                      t: "\"You listed the payphone inside the Alibi Room as your sobriety emergency contact, Lip. Calling a neighborhood tavern when you're trying not to drink feels like setting your own trap.\"" },
                    { s: "lip", body: "defensive_4", port: "portrait_5", kBody: "idle_7", kPort: "portrait_0", tb: "shameless/kev",
                      t: "\"...Okay, yeah, fair shot. Kev and V are family, I didn't even think about how dumb writing down a bar number looks on a rehab form. Brad from the bike shop gave me his cell for AA stuff. I'll put him down.\"" },
                    { s: "krista", body: "idle_7", port: "portrait_7", rBody: "sincere_3", rPort: "portrait_7",
                      t: "\"Letting one sober guy in your corner isn't weakness. It's smart logistics.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"Doing sobriety solo is brutal, even for someone tough.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "lip", body: "props_5", port: "portrait_5", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"Yeah, well. Asking for help usually comes with strings attached where I'm from.\"" }
                  ]
                }
              ]
            },
            {
              id: "l1_w1_mandy",
              title: "Ask about Mandy Milkovich & who pushed him to apply",
              intro: [
                { s: "krista", body: "idle_3", port: "portrait_0", rBody: "idle_6", rPort: "portrait_5", tb: "shameless/mandy",
                  t: "\"Fiona mentioned you've been dodging calls from Mandy Milkovich too. She's the one who originally got you into college, right?\"" },
                { s: "lip", body: "nervous_4", port: "portrait_5", kBody: "idle_7", kPort: "portrait_5", tb: "shameless/mandy",
                  t: "\"Mandy literally stole my transcripts and submitted my college applications behind my back because she swore I was the one Gallagher who'd make it out. Kinda hard looking her in the eye after lighting it all on fire.\"" }
              ],
              responses: [
                {
                  label: "\"Being everyone's golden ticket is a crushing amount of pressure to carry alone.\"",
                  tag: "Insight", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "lip", body: "sincere_0", port: "portrait_5", kBody: "props_7", kPort: "portrait_5",
                      t: "\"Yeah... nobody asks if you *want* to be the savior. They just hand you the cape and tell you not to screw up.\"" }
                  ]
                }
              ]
            }
          ]
        },
        {
          title: "WAVE 2: The Unsigned Appeal Packet",
          sub: "Cut past Lip's \"college is a scam\" defense to uncover why he's terrified to try again",
          cards: [
            {
              id: "l1_w2_appeal",
              title: "Bring up quitting Chicago Polytechnic \"voluntarily\"",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "defensive_0", rPort: "portrait_2",
                  t: "\"You wrote that you walked away from Chicago Polytechnic because 'rich-kid academia is a rigged scam' and you'd rather stay at the bike shop.\"" },
                { s: "lip", body: "talking_6", port: "portrait_1", kBody: "idle_6", kPort: "portrait_1",
                  t: "\"It's basic math, Doc. Four years playing lab monkey for rich professors, buried in debt, just to wear a polo shirt and forget where I came from? Turning wrenches is honest work. I don't miss that campus for a second.\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Unsigned Reinstatement Appeal",
                  reqClue: "l1_c_appeal", minTrust: 75, isBreakthrough: true, trustDelta: 15, btTitle: "SELF-SABOTAGE EXPOSED",
                  failTrustDelta: -5,
                  failLines: [
                    { s: "krista", body: "action_2", port: "portrait_1", rBody: "defensive_0", rPort: "portrait_2",
                      t: "\"You didn't throw Youens's reinstatement appeal away, Lip. It's sitting unsigned on your desk.\"" },
                    { s: "lip", body: "angry_6", port: "portrait_4", kBody: "action_5", kPort: "portrait_2", tb: "shameless/youens",
                      t: "*Lip's jaw locks shut immediately.* \"Whoa, slow down. You've known me twenty minutes and you're already waving my SAT score and Youens's paperwork in my face? We aren't there yet, Doc. Stay off my desk.\"" }
                  ],
                  lines: [
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "nervous_2", rPort: "portrait_3", tb: "shameless/youens",
                      t: "\"If you didn't care, Lip, you would've thrown Youens's reinstatement appeal packet in the trash. Instead it's sitting unopened on your desk while you work twelve-hour shifts to pay Fiona's property tax bill.\"" },
                    { s: "lip", body: "angry_3", port: "portrait_4", kBody: "idle_7", kPort: "portrait_5",
                      t: "*Lip slams his fist onto his knee, then freezes, chest heaving.* \"What if I open it, go back, and blow it AGAIN?! Every time anybody puts hope on me, Fiona, Mandy, Youens, I wait until it's high enough to hurt and then I torch it!\"" },
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "crying_1", rPort: "portrait_5",
                      t: "\"Listen to what you just said. Burning it down yourself hurts less than trying your hardest and finding out you're still Frank Gallagher's kid. That's not apathy, Lip. That's terror.\"" },
                    { s: "lip", body: "crying_3", port: "portrait_5", kBody: "reactions_2", kPort: "portrait_5", tb: "shameless/frank",
                      t: "*Lip drags both hands through his hair, voice dropping to a quiet rasp.* \"...My whole life, Frank told me brains don't mean squat when you're born with Gallagher blood. Part of me thinks if I stay broke on the South Side, at least I can't fall any further.\"" }
                  ]
                },
                {
                  label: "Direct Press: \"You're making excuses because you're too proud to admit you failed.\"",
                  tag: "Press", tagKind: "press", trustDelta: -15,
                  lines: [
                    { s: "lip", body: "angry_7", port: "portrait_4", kBody: "action_5", kPort: "portrait_2",
                      t: "\"You don't know a damn thing about my life, Doc. Keep your textbook diagnosis to yourself.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"Walking away first feels safer than getting kicked out of a room you never felt invited to.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "lip", body: "idle_6", port: "portrait_5", kBody: "idle_7", kPort: "portrait_5",
                      t: "\"...Yeah. Exactly. Nobody can fire you if you slam the door first.\"" }
                  ]
                }
              ]
            },
            {
              id: "l1_w2_fiona",
              title: "Ask how things are between him and Fiona",
              intro: [
                { s: "krista", body: "idle_7", port: "portrait_0", rBody: "idle_4", rPort: "portrait_0", tb: "shameless/fiona",
                  t: "\"Fiona wrote that she's grateful you're helping with the property taxes, even if you two butt heads constantly.\"" },
                { s: "lip", body: "talking_4", port: "portrait_0", kBody: "idle_7", kPort: "portrait_0", tb: "shameless/fiona",
                  t: "\"Fiona raised five kids while she was still a kid herself. I love her, I do. It's just... whenever she makes one bad call, I jump straight down her throat like I'm the warden of the house.\"" }
              ],
              responses: [
                {
                  label: "\"Two people trying to hold up the same collapsing roof usually bump elbows.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "lip", body: "sincere_3", port: "portrait_7", kBody: "reactions_7", kPort: "portrait_0",
                      t: "\"Huh. Yeah, that's actually pretty accurate. I'll try not to bite her head off tonight.\"" }
                  ]
                }
              ]
            }
          ]
        }
      ],
      eval: {
        drivers: [
          { id: "d_true", text: "Preemptive Self-Sabotage & Fear of Becoming Frank", requiresBreakthrough: true, requiresTrustGoal: true, correct: true },
          { id: "d_w1", text: "Genuine Academic Disinterest & Lack of Aptitude" },
          { id: "d_w2", text: "Unprovoked Hatred of Motorcycle Repair Work" },
          { id: "d_w3", text: "Successful Completion of Frank's Home Psychology Seminar" }
        ],
        focuses: [
          { id: "f_true", text: "Unpack Savior Pressure & Build Real Sober Support", correct: true },
          { id: "f_w1", text: "Accept Frank's Alibi Room Coaster Waiver Immediately" },
          { id: "f_w2", text: "Force Immediate College Return Without Sobriety Anchors" }
        ],
        stamps: [
          { id: "APPROVED", label: "APPROVED", cls: "approved" },
          { id: "ONGOING", label: "ONGOING CARE", cls: "ongoing", correct: true },
          { id: "HOLD", label: "HOLD / DENY", cls: "hold" }
        ],
        winHeading: "Exact Clinical Match!",
        winVerdict: "You got past Lip's sharp-tongued armor without triggering a lecture reflex. He stays in ongoing care for Visit 2.",
        winMemos: [
          { from: "Next-Morning Text: Fiona Gallagher", text: "Dr. Krista, don't know what you said to him, but Lip actually came home, switched his emergency contact from the Alibi to his sponsor Brad, and didn't fight me once over dinner. Thank you! -Fiona" }
        ],
        failHeading: "Chart Rejected: Look Closer at the Appeal",
        failVerdict: "You either cleared Lip after 34 shaky sober days or missed why he really smashed Youens's car and froze on the appeal.",
        failMemos: [
          { from: "Dr. Krista's Sticky Note", sticky: true, text: "Note to self: Link Lip's \"minor misunderstanding\" and \"walked away voluntarily\" claims to the Polytech/Rehab tab, unpack his self-sabotage fear, and stamp ONGOING CARE." }
        ],
        walkoutLines: [
          { s: "lip", body: "standing_6", port: "portrait_4", kBody: "action_4", kPort: "portrait_3",
            t: "\"Forget this! I don't need another rich-office lecture about my potential. Tell probation to lock me up!\"" }
        ]
      }
    },

    // =========================================================================
    // EPISODE 4 - VISIT 2: "Turning Into Frank"
    // =========================================================================
    {
      num: 2,
      title: "Turning Into Frank",
      startTrust: 52,
      trustGoal: 75,
      waitingRoom: [
        "Lip has dark circles under his eyes and is staring down at his phone screen, thumb hovering over a deleted voicemail.",
        "Lip keeps rolling an unlit cigarette between his fingers, jaw tight, like he hasn't slept in forty-eight hours.",
        "Lip shoves his phone into his pocket, rubs his temples, and knocks once before walking in."
      ],
      forcedEntryLine: {
        s: "lip", body: "standing_5", port: "portrait_5", kBody: "standing_0", kPort: "portrait_5", sfx: "knock",
        t: "*A heavy single knock. Lip walks in looking wrung-out, hand dragging through his hair.* \"Hey, Doc. Before you ask, still sober. Still turning wrenches. Just a long week.\""
      },
      docs: [
        {
          id: "l2_log",
          tab: "Weekly Check-In",
          title: "Lip's Weekly Sobriety & Stress Log",
          subtitle: "Submitted by Lip Gallagher: coffee stain over the sleep hours box",
          fields: [
            { id: "l2_unbothered", label: "Reaction to Prof. Youens's Court Hearing", value: "Completely unbothered. Grown man makes his own bed, not my circus, not my monkey. Sleeping like a baby with zero cravings." },
            { id: "l2_aa_claim", label: "AA Meeting Attendance", value: "Hitting my three South Side meetings a week religiously. Working the steps like a champ." },
            { id: "l2_hands_off", label: "Gallagher Household Boundaries", value: "Totally hands-off this week. Letting Fiona, Debbie, and Carl handle their own messes without me jumping in." },
            { id: "l2_work", label: "Bike Shop Status", value: "Rebuilt two vintage carburetors at Born Free Motorcycles, zero missed shifts." }
          ]
        },
        {
          id: "l2_aa",
          tab: "Sponsor & AA Log",
          title: "AA Verification Card & Note From Brad (Born Free)",
          subtitle: "Sealed envelope dropped off by Lip's sponsor",
          fields: [
            { id: "l2_skip", label: "South Side AA Group Log", value: "Lip missed his last 4 consecutive meetings right after Professor Youens caught his fifth DUI and refused to contest prison time in court." },
            { id: "l2_brad", label: "Sponsor Note (Brad, Born Free Motorcycles)", value: "Doc, Lip hasn't drunk a drop, I'm proud of him for that, but he's been crashing on a shop cot till 4 AM, chain-smoking, and bought a fifth of cheap whiskey Tuesday. He left it unopened on his workbench and just stares at it like he's daring himself." },
            { id: "l2_card", label: "Lip's Submitted AA Sign-In Sheet", value: "ATTENDED 14 MEETINGS THIS WEEK! GOLD STAR SOBRIETY! (signed in Lip's exact slanted handwriting using four different colored pens)." }
          ]
        },
        {
          id: "l2_family",
          tab: "Ian's Note",
          title: "Quick Note From Ian Gallagher (EMT Shift Break)",
          subtitle: "Written on the back of a Chicago EMS supply checklist",
          fields: [
            { id: "l2_ian", label: "Kitchen Blowout (Thursday Night)", value: "Lip blew up at Fiona in the kitchen over Debbie's bills and Carl's latest scheme, then snapped at Liam when the kid just asked for help with his fifth-grade fractions. Walked out yelling he's the only one keeping the house from collapsing." },
            { id: "l2_ian_feel", label: "Ian's Observation", value: "He doesn't yell at us because he hates us. Watching Youens go down just freaked him out. Whenever Lip can't save somebody, he tries to micromanage the rest of us so he doesn't feel helpless." },
            { id: "l2_veronica", label: "Veronica's Postscript", value: "V here: told him to sit his stubborn ass down and talk to you before he cracks that bottle open." }
          ]
        }
      ],
      clues: [
        {
          id: "l2_c_youens",
          type: "pair",
          pair: ["l2_unbothered", "l2_brad"],
          title: "Unopened Whiskey on the Workbench",
          desc: "Claims he's \"completely unbothered\" and sleeping great, yet crashed on a shop cot staring at an unopened bottle of whiskey after Youens's sentencing."
        },
        {
          id: "l2_c_meetings",
          type: "pair",
          pair: ["l2_aa_claim", "l2_skip"],
          title: "Four Skipped AA Meetings",
          desc: "Claims he's hitting \"three meetings a week religiously,\" yet skipped 4 straight meetings after Prof. Youens's court hearing."
        },
        {
          id: "l2_c_family",
          type: "pair",
          pair: ["l2_hands_off", "l2_ian"],
          title: "The Gallagher Kitchen Blowout",
          desc: "Claims he's \"totally hands-off\" with his siblings, yet blew up at Fiona, Debbie, and Carl and snapped at Liam over math homework."
        },
        {
          id: "l2_c_forged_aa",
          type: "solo",
          target: "l2_card",
          title: "Four-Pen Forged AA Card",
          desc: "Signed \"ATTENDED 14 MEETINGS THIS WEEK\" in his own slanted handwriting using four different pens."
        }
      ],
      warmup: {
        highTrustLines: [
          { s: "lip", body: "props_5", port: "portrait_5", kBody: "idle_7", kPort: "portrait_5",
            t: "*Lip sits heavily, spinning an unlit cigarette between his fingers.* \"Still haven't touched a drop, Doc. Switched my emergency contact to Brad like I said. Just... rough couple days.\"" },
          { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "idle_1", rPort: "portrait_5",
            t: "\"I'm glad you made it in, Lip. You look like you've been running on fumes and spite since Tuesday.\"" }
        ],
        lowTrustLines: [
          { s: "lip", body: "defensive_1", port: "portrait_2", kBody: "idle_6", kPort: "portrait_0",
            t: "\"Before you start flipping through Brad's tattle-tale envelope, I didn't drink. So technically I'm passing probation.\"" },
          { s: "krista", body: "idle_7", port: "portrait_5", rBody: "idle_0", rPort: "portrait_2",
            t: "\"Not drinking through a week like this actually takes real grit, Lip. I'm not here to grade you.\"" }
        ],
        choices: [
          {
            label: "\"Staying sober when your gut is screaming for a drink is huge. Tell me what hit you this week.\"",
            tag: "Warm", tagKind: "gentle", trustDelta: 10,
            lines: [
              { s: "lip", body: "props_6", port: "portrait_5", kBody: "props_7", kPort: "portrait_5",
                t: "*Lip pinches the bridge of his nose.* \"...Just a lot of reminders that smart guys still drown if they aren't careful.\"" }
            ]
          },
          {
            label: "\"Four different pen colors on your AA sheet? Creative forgery, I'll give you that.\"",
            tag: "Dry Wit", tagKind: "key", trustDelta: 5,
            lines: [
              { s: "lip", body: "nervous_1", port: "portrait_1", kBody: "reactions_3", kPort: "portrait_7",
                t: "\"Hey, I even switched to my left hand on line nine! Guess I'm losing my Gallagher touch.\"" }
            ]
          },
          {
            label: "\"Let's talk straight about Professor Youens and what happened Thursday night.\"",
            tag: "Direct", tagKind: "press", trustDelta: 0,
            lines: [
              { s: "lip", body: "defensive_5", port: "portrait_2", kBody: "idle_6", kPort: "portrait_1",
                t: "\"Fine. Everybody on the South Side's already talking about it anyway.\"" }
            ]
          }
        ]
      },
      waves: [
        {
          title: "WAVE 1: The Control Spiral at Home",
          sub: "Call out the skipped meetings and the Gallagher kitchen blowout gently",
          cards: [
            {
              id: "l2_w1_family",
              title: "Ask about being \"totally hands-off\" with his siblings",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "talking_2", rPort: "portrait_1",
                  t: "\"Your check-in says you've been totally hands-off at the Gallagher house, letting Fiona, Debbie, and Carl handle their own messes.\"" },
                { s: "lip", body: "talking_3", port: "portrait_1", kBody: "reactions_5", kPort: "portrait_2", tb: "shameless/debbie",
                  t: "\"Total Zen detachment, Doc. Debbie wants to play boss with her little clipboard, Carl wants to play tough guy in his leather jacket, Fiona wants to run her own show? Fine by me. I'm staying in my lane.\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: The Gallagher Kitchen Blowout",
                  reqClue: "l2_c_family", isBreakthrough: true, trustDelta: 10, btTitle: "SAVIOR OVERDRIVE",
                  lines: [
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "nervous_5", rPort: "portrait_3", tb: "shameless/ian",
                      t: "\"Lip, Ian wrote to me on his EMT break. You exploded at Fiona in the kitchen over Debbie and Carl, and snapped at Liam when he just wanted help with fifth-grade fractions.\"" },
                    { s: "lip", body: "crying_0", port: "portrait_5", kBody: "reactions_2", kPort: "portrait_5", tb: "shameless/liam",
                      t: "*Lip drops his face into his hands, voice cracking.* \"God, Liam just stood there holding his math workbook looking at me like I was Frank. I felt like total garbage the second I walked out the door.\"" },
                    { s: "krista", body: "idle_7", port: "portrait_5", rBody: "crying_4", rPort: "portrait_5", tb: "shameless/carl",
                      t: "\"Ian noticed something sharp, Lip. You don't blow up because you hate them. When you feel powerless to save someone you care about, you grab the wheel at home and squeeze until it breaks.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"Letting go of people you helped raise is easier on paper than in a loud kitchen.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "lip", body: "idle_6", port: "portrait_5", kBody: "idle_7", kPort: "portrait_0", tb: "shameless/fiona",
                      t: "\"Yeah... especially when every crisis in that house feels one missed bill away from eviction.\"" }
                  ]
                },
                {
                  label: "Direct Press: \"Snapping at a ten-year-old over math homework is completely out of line.\"",
                  tag: "Press", tagKind: "press", trustDelta: -15,
                  lines: [
                    { s: "lip", body: "angry_4", port: "portrait_4", kBody: "action_5", kPort: "portrait_2",
                      t: "\"You think I don't KNOW that?! You think I didn't hate myself the entire walk back to the shop?!\"" }
                  ]
                }
              ]
            },
            {
              id: "l2_w1_aa",
              title: "Ask how AA meetings have been going",
              intro: [
                { s: "krista", body: "idle_6", port: "portrait_1", rBody: "nervous_7", rPort: "portrait_2",
                  t: "\"Your log says you've been hitting three AA meetings a week religiously.\"" },
                { s: "lip", body: "talking_1", port: "portrait_1", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"Yep. Stale basement coffee, folding chairs, Serenity Prayer on repeat. Look at my sign-in card if you don't believe me.\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Four Skipped AA Meetings",
                  reqClue: "l2_c_meetings", isBreakthrough: true, trustDelta: 10, btTitle: "SKIPPED MEETINGS",
                  lines: [
                    { s: "krista", body: "action_2", port: "portrait_2", rBody: "nervous_4", rPort: "portrait_5",
                      t: "\"You skipped your last four meetings straight, Lip. Right after Professor Youens's court hearing.\"" },
                    { s: "lip", body: "defensive_6", port: "portrait_5", kBody: "props_7", kPort: "portrait_5",
                      t: "\"Because sitting in a circle listening to guys say 'one day at a time' felt like a joke after watching the smartest man I know drink himself straight into a prison cell!\"" }
                  ]
                },
                {
                  label: "Present Receipt: Four-Pen Forged AA Card",
                  reqClue: "l2_c_forged_aa", isBreakthrough: true, trustDelta: 10, btTitle: "FOUR-PEN FORGERY",
                  lines: [
                    { s: "krista", body: "action_0", port: "portrait_0", rBody: "nervous_6", rPort: "portrait_3",
                      t: "\"Lip, 'ATTENDED 14 MEETINGS THIS WEEK! GOLD STAR SOBRIETY!' is written in your exact slanted handwriting in four different pens.\"" },
                    { s: "lip", body: "defensive_4", port: "portrait_5", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"...Okay, yeah. Didn't want probation breathing down my neck while my head was spinning. I'll go back to Brad's Thursday meeting for real.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"When meetings start feeling hollow, it's usually when you need them most.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "lip", body: "idle_3", port: "portrait_5", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"Yeah... I know. Just couldn't stand listening to anybody talk this week.\"" }
                  ]
                }
              ]
            },
            {
              id: "l2_w1_brad",
              title: "Ask how work at Born Free Motorcycles is holding up",
              intro: [
                { s: "krista", body: "idle_3", port: "portrait_0", rBody: "idle_4", rPort: "portrait_0",
                  t: "\"Tell me about the bike shop this week. Rebuilding two vintage carburetors while running on zero sleep is no joke.\"" },
                { s: "lip", body: "talking_0", port: "portrait_0", kBody: "idle_7", kPort: "portrait_0",
                  t: "\"Engines make sense, Krista. If a carburetor's flooded, you strip it down, clean the jets, put it back together, and it runs. People aren't like that. Brad's been solid though, didn't even yell when he caught me sleeping on the back cot.\"" }
              ],
              responses: [
                {
                  label: "\"Having a steady place where your hands know what to do matters a lot right now.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "lip", body: "sincere_3", port: "portrait_7", kBody: "reactions_7", kPort: "portrait_0",
                      t: "\"Yeah. Honestly, that shop's the only quiet square footage I've got on the South Side.\"" }
                  ]
                },
                {
                  label: "\"You're easier on vintage motorcycles than you are on yourself, Lip.\"",
                  tag: "Insight", tagKind: "key", trustDelta: 10,
                  lines: [
                    { s: "lip", body: "talking_7", port: "portrait_1", kBody: "reactions_3", kPort: "portrait_7",
                      t: "\"Heh. Fair. Motorcycles don't have Gallagher genetics.\"" }
                  ]
                }
              ]
            }
          ]
        },
        {
          title: "WAVE 2: The Bottle on the Workbench",
          sub: "Confront Professor Youens's downfall and Lip's deepest fear of becoming Frank",
          cards: [
            {
              id: "l2_w2_whiskey",
              title: "Ask about being \"completely unbothered\" by Youens's sentencing",
              isKey: true,
              intro: [
                { s: "krista", body: "props_7", port: "portrait_5", rBody: "defensive_0", rPort: "portrait_2", tb: "shameless/youens",
                  t: "\"Be straight with me, Lip. Your sheet says Youens getting sentenced on his fifth DUI is 'not your circus, not your monkey' and you're sleeping like a baby.\"" },
                { s: "lip", body: "angry_6", port: "portrait_2", kBody: "idle_6", kPort: "portrait_5", tb: "shameless/youens",
                  t: "\"He stood right in front of the judge and threw his own life away, Krista! I begged him to fight it! I drove him to court! And he looked right at me and chose the bottle anyway! So screw him, I'm done caring!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Unopened Whiskey on the Workbench",
                  reqClue: "l2_c_youens", minTrust: 75, isBreakthrough: true, trustDelta: 15, btTitle: "I AM NOT FRANK",
                  failTrustDelta: -5,
                  failLines: [
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "defensive_0", rPort: "portrait_2",
                      t: "\"Brad told me about the unopened bottle of whiskey sitting on your workbench, Lip.\"" },
                    { s: "lip", body: "angry_7", port: "portrait_4", kBody: "action_5", kPort: "portrait_2", tb: "shameless/frank",
                      t: "*Lip's eyes flash cold and guarded.* \"Brad had zero business going behind my back, and I didn't touch a drop of it! If you're just waiting for me to turn into Frank, save your breath. I'm not talking about that bottle with you.\"" }
                  ],
                  lines: [
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "nervous_0", rPort: "portrait_3", tb: "shameless/veronica",
                      t: "\"You aren't done caring, Lip. Brad wrote that you've been sleeping on a cot in the back of the shop till four in the morning, staring at an unopened fifth of cheap whiskey on your workbench like you're daring yourself.\"" },
                    { s: "lip", body: "crying_5", port: "portrait_6", kBody: "props_5", kPort: "portrait_5", tb: "shameless/frank",
                      t: "*Lip's guard finally shatters, tears welling in his eyes.* \"Because Youens was supposed to be the proof, Krista! The proof that you could be brilliant and broken and still make it! And watching him give up just looked like looking thirty years into a mirror at Frank!\"" },
                    { s: "krista", body: "props_5", port: "portrait_5", rBody: "crying_2", rPort: "portrait_6",
                      t: "*Krista hands him a tissue, voice steady and warm.* \"Look at that bottle on your workbench again, Lip. Frank would've finished it in the liquor-store parking lot. Youens would've hidden it in his desk. *You left the seal unbroken and walked into therapy.*\"" },
                    { s: "lip", body: "crying_7", port: "portrait_6", kBody: "idle_7", kPort: "portrait_5",
                      t: "*Lip exhales shakily, holding the tissue in his lap.* \"...I really wanted to drink it. I stared at it for three hours. And I didn't.\"" },
                    { s: "krista", body: "idle_7", port: "portrait_5", rBody: "sincere_2", rPort: "portrait_5",
                      t: "\"That unbroken seal is the proof you were looking for. You are not Frank, and you are not Clyde Youens. You don't have to save Youens to save yourself.\"" }
                  ]
                },
                {
                  label: "Direct Press: \"Keeping a bottle of whiskey on your workbench is asking for a relapse.\"",
                  tag: "Press", tagKind: "press", trustDelta: -15,
                  lines: [
                    { s: "lip", body: "angry_1", port: "portrait_4", kBody: "action_5", kPort: "portrait_2",
                      t: "\"Yeah, no kidding, Doc! Thanks for the brilliant clinical breakdown!\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"Losing a mentor to the exact demon you're fighting is terrifying.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "lip", body: "crying_1", port: "portrait_5", kBody: "reactions_2", kPort: "portrait_5",
                      t: "\"...He paid for my rehab, Krista. And I couldn't even keep him out of a cell.\"" }
                  ]
                }
              ]
            },
            {
              id: "l2_w2_liam",
              title: "Talk about making things right with Liam & Fiona",
              intro: [
                { s: "krista", body: "idle_7", port: "portrait_0", rBody: "sincere_0", rPort: "portrait_5", tb: "shameless/liam",
                  t: "\"Tonight, after you pour that whiskey down the sink, what do you want to say to Liam?\"" },
                { s: "lip", body: "sincere_1", port: "portrait_5", kBody: "props_6", kPort: "portrait_7", tb: "shameless/liam",
                  t: "\"That I'm sorry I yelled. That fractions are stupidly annoying anyway, and I'll sit at the kitchen table with him till he nails the quiz. And... I'll tell Fiona I'm sorry for jumping down her throat.\"" }
              ],
              responses: [
                {
                  label: "\"That right there? That's the exact opposite of Frank Gallagher.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "lip", body: "sincere_3", port: "portrait_7", kBody: "idle_7", kPort: "portrait_7",
                      t: "\"...Thanks, Krista. Seriously. Needed to hear that today.\"" }
                  ]
                }
              ]
            }
          ]
        }
      ],
      eval: {
        drivers: [
          { id: "d_true", text: "Grief Over Youens Triggering Terror of Turning Into Frank", requiresBreakthrough: true, requiresTrustGoal: true, correct: true },
          { id: "d_w1", text: "Total Indifference to Professor Youens's Fate" },
          { id: "d_w2", text: "Hostile Resentment Toward Liam's Math Curriculum" },
          { id: "d_w3", text: "Genuine Desire to Manage All South Side Finances" }
        ],
        focuses: [
          { id: "f_true", text: "Grieve Helplessness Without Relapsing or Micromanaging Family", correct: true },
          { id: "f_w1", text: "Sign Off Probation Immediately Because Bottle Was Unopened" },
          { id: "f_w2", text: "Cut Off All Contact With Fiona, Ian, and Liam" }
        ],
        stamps: [
          { id: "APPROVED", label: "APPROVED", cls: "approved" },
          { id: "ONGOING", label: "ONGOING CARE", cls: "ongoing", correct: true },
          { id: "HOLD", label: "HOLD / DENY", cls: "hold" }
        ],
        winHeading: "Exact Clinical Match!",
        winVerdict: "Huge breakthrough. Lip faced his grief over Youens and recognized his own sober strength. One final visit to seal his discharge.",
        winMemos: [
          { from: "Next-Morning Slip: Brad (Born Free Motorcycles)", text: "Dr. Krista, Lip walked in at 7 AM sharp, cracked the seal on that whiskey, and poured the whole damn bottle down the shop sink right in front of me. Then he showed up to Thursday AA early and made the coffee. One hell of a turnaround. -Brad" },
          { from: "Text From Ian Gallagher", text: "Update: Lip apologized to Fiona, helped Liam ace his fractions sheet, and didn't lose his cool once. Also I think he's seeing some girl named Tami? Wild times. -Ian" }
        ],
        failHeading: "Chart Rejected: Check the Workbench Note!",
        failVerdict: "Compare Lip's \"completely unbothered\" log against Brad's note about the unopened whiskey and Ian's note from Thursday night.",
        failMemos: [
          { from: "Dr. Krista's Sticky Note", sticky: true, text: "Note to self: Pin the Unopened Whiskey and Gallagher Kitchen Blowout clues, unpack Lip's terror of becoming Frank, and stamp ONGOING CARE." }
        ],
        walkoutLines: [
          { s: "lip", body: "standing_6", port: "portrait_4", kBody: "action_4", kPort: "portrait_3",
            t: "\"I stayed sober all week and you're still treating me like a ticking time bomb! Screw this, I'm out!\"" }
        ]
      }
    },

    // =========================================================================
    // EPISODE 4 - VISIT 3: "South Side, Own Terms" (Episode 4 Finale)
    // =========================================================================
    {
      num: 3,
      title: "South Side, Own Terms",
      startTrust: 60,
      trustGoal: 80,
      waitingRoom: [
        "Lip is sitting calmly in the waiting room, reading a repair manual with genuine focus and zero leg bouncing.",
        "Lip texted Liam a quick \"good luck on the quiz, kid\" and smiled before tucking his phone away.",
        "Lip stood up, grabbed his coffee, and knocked politely on Dr. Krista's door."
      ],
      forcedEntryLine: {
        s: "lip", body: "standing_7", port: "portrait_7", kBody: "standing_1", kPort: "portrait_7", sfx: "knock",
        t: "*Polite, steady knock.* \"Morning, Dr. Krista. Sixty-three days sober, zero forged coasters, zero whiskey bottles. Probation finish line.\""
      },
      docs: [
        {
          id: "l3_self",
          tab: "Discharge Form",
          title: "Final Probation & Self-Assessment Sheet",
          subtitle: "Neatly filled out by Lip Gallagher: calm, legible handwriting",
          fields: [
            { id: "l3_sobriety", label: "Sobriety & Sponsor Check", value: "63 days clean. Hitting 3 real meetings a week with Brad and even started helping a new kid out of detox." },
            { id: "l3_decline", label: "Career Update (Born Free Motorcycles)", value: "Keeping my regular mechanic shift. Turned down Brad's Lead Mechanic & Profit-Share offer strictly for practical scheduling reasons." },
            { id: "l3_tami_wall", label: "Personal Relationships", value: "Met Brad's sister-in-law Tami Tamietti at his wedding, dinner went great, so I'm keeping her at arm's length on purpose so nobody gets hurt when chaos hits." },
            { id: "l3_box", label: "Final Clearance Checkbox", value: "[X] DISCHARGE APPROVED. SUBJECT PERMANENTLY IMMUNE TO FUTURE GALLAGHER CHAOS (checked in thick black shop grease pencil by Lip)." }
          ]
        },
        {
          id: "l3_shop",
          tab: "Bike Shop & AA",
          title: "Born Free Motorcycles Review & Verified AA Card",
          subtitle: "Signed by Brad (Shop Owner & AA Sponsor)",
          fields: [
            { id: "l3_aa_ok", label: "Verified AA Attendance (30 Days)", value: "100% genuine signatures, 63 days sober, poured out the workbench whiskey in front of Brad and never looked back." },
            { id: "l3_partner", label: "Lead Mechanic & Profit-Share Offer", value: "Offered Lip a real Lead Mechanic role with shop profit-sharing because he's the sharpest diagnostic tech in South Chicago. Lip slipped a folded note under my office door at 6 AM saying: \"No thanks, give it to someone reliable who won't blow it.\"" },
            { id: "l3_brad_note", label: "Brad's Postscript", value: "The offer is still open until 5 PM today if you can convince this knucklehead he actually earned it." }
          ]
        },
        {
          id: "l3_notes",
          tab: "Tami & Fiona",
          title: "Personal Notes Tucked Into Final Packet",
          subtitle: "From Tami Tamietti & Fiona Gallagher",
          fields: [
            { id: "l3_tami_note", label: "Note From Tami Tamietti", value: "Look, Jabroni, ever since Brad and Cami's wedding you've been acting like the second I see your real life I'm gonna bolt. I don't need a rich college professor, I just need you to stop self-sabotaging before dinner number two." },
            { id: "l3_fiona_note", label: "Sticky Note From Fiona", value: "Liam got a 96 on his math quiz! Ian, Kev, and V say hi. And listen to me for once, Lip: the Gallagher house won't burn down if you take care of yourself too. Proud of you, asshole." },
            { id: "l3_prob_ok", label: "Cook County Probation Sign-Off", value: "All restitution and outpatient hours satisfied. Eligible for full APPROVED discharge upon Dr. Krista's final stamp." }
          ]
        }
      ],
      clues: [
        {
          id: "l3_c_offer",
          type: "pair",
          pair: ["l3_decline", "l3_partner"],
          title: "The \"Give It to Someone Reliable\" Note",
          desc: "Claims he passed on the Lead Mechanic partnership for \"scheduling reasons,\" yet slipped a note under Brad's door saying \"give it to someone reliable who won't blow it.\""
        },
        {
          id: "l3_c_tami",
          type: "pair",
          pair: ["l3_tami_wall", "l3_tami_note"],
          title: "Pushing Tami Away Before She Leaves",
          desc: "Claims keeping Tami at arm's length \"protects her,\" while Tami wrote she doesn't need perfection, just for Lip to stop waiting for disaster."
        },
        {
          id: "l3_c_grease",
          type: "solo",
          target: "l3_box",
          title: "Grease-Pencil Immunity Stamp",
          desc: "Checked his own \"PERMANENTLY IMMUNE TO FUTURE GALLAGHER CHAOS\" discharge box in black shop grease pencil."
        }
      ],
      warmup: {
        lines: [
          { s: "lip", body: "sincere_4", port: "portrait_7", kBody: "props_6", kPort: "portrait_7", tb: "shameless/liam",
            t: "\"Sixty-three days, Krista. Poured the bottle down the shop drain, made peace with Fiona, and Liam pulled a ninety-six on his math quiz. Even Kev and V threw me a zero-proof toast with club soda.\"" },
          { s: "krista", body: "reactions_3", port: "portrait_7", rBody: "sincere_3", rPort: "portrait_7", tb: "shameless/kev",
            t: "\"Club soda at the Alibi Room? That might actually be a South Side miracle. Seriously, Lip, you did the real heavy lifting these past few weeks.\"" },
          { s: "lip", body: "talking_0", port: "portrait_0", kBody: "idle_6", kPort: "portrait_1",
            t: "\"Yeah, feels decent keeping my head above water. Keep my shift simple, keep my guard up, don't reach too high, don't fall too hard. Solid plan, right?\"" }
        ],
        choices: [
          {
            label: "\"You earned every single one of those 63 days. Though 'don't reach too high' sounds familiar.\"",
            tag: "Warm", tagKind: "gentle", trustDelta: 10,
            lines: [
              { s: "lip", body: "talking_7", port: "portrait_1", kBody: "idle_7", kPort: "portrait_7",
                t: "\"Heh. Alright, sharp catch. Didn't figure I'd sneak much past you by Visit 3.\"" }
            ]
          },
          {
            label: "\"Wait, black shop grease pencil on the clearance box? Step up from Frank's beer coaster.\"",
            tag: "Dry Wit", tagKind: "key", trustDelta: 5,
            lines: [
              { s: "lip", body: "sincere_5", port: "portrait_7", kBody: "reactions_3", kPort: "portrait_7",
                t: "\"Hey, grease pencil's waterproof! Figured it adds a professional touch.\"" }
            ]
          }
        ]
      },
      waves: [
        {
          title: "WAVE 1: Stepping Out of the Wreckage",
          sub: "Call out Lip's last self-protective reflex before signing his graduation",
          cards: [
            {
              id: "l3_w1_offer",
              title: "Ask why he passed on Brad's Lead Mechanic partnership",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "idle_5", rPort: "portrait_0",
                  t: "\"Your sheet says you turned down Brad's Lead Mechanic and Profit-Share offer strictly for 'practical scheduling reasons.'\"" },
                { s: "lip", body: "talking_3", port: "portrait_1", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"Yeah, extra paperwork, early mornings, inventory headaches. Hourly wrench work is cleaner. Less responsibility to trip over.\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: The \"Give It to Someone Reliable\" Note",
                  reqClue: "l3_c_offer", minTrust: 80, isBreakthrough: true, trustDelta: 15, btTitle: "EARNED STABILITY",
                  failTrustDelta: -5,
                  failLines: [
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "defensive_1", rPort: "portrait_2",
                      t: "\"Lip, Brad showed me the note you slipped under his door saying to give the Lead Mechanic role to someone reliable who won't blow it.\"" },
                    { s: "lip", body: "defensive_2", port: "portrait_2", kBody: "action_5", kPort: "portrait_2",
                      t: "*Lip pulls back, folding his arms tight.* \"Look, Brad's my sponsor, not my shrink, and turning down extra headaches isn't a cry for help. Don't push it, Krista, I'm not in the mood for a pep talk right now.\"" }
                  ],
                  lines: [
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "nervous_2", rPort: "portrait_3",
                      t: "\"Lip, Brad told me what you actually slipped under his door at six in the morning: 'No thanks, give it to someone reliable who won't blow it.' That's not scheduling, that's the exact same reflex that left your Polytech appeal unopened.\"" },
                    { s: "lip", body: "sincere_1", port: "portrait_5", kBody: "idle_7", kPort: "portrait_5",
                      t: "*Lip lets out a long breath, resting a hand over his chest.* \"...Every time I start doing well, my brain starts waiting for the siren. Part of me thought if I stay small, I can't ruin Brad's shop too.\"" },
                    { s: "krista", body: "idle_7", port: "portrait_7", rBody: "sincere_0", rPort: "portrait_0",
                      t: "\"Brad didn't offer you profit-sharing out of pity, Lip. He offered it because you poured whiskey down the sink, showed up every morning, and fixed bikes nobody else could diagnose. You *are* the reliable guy now.\"" },
                    { s: "lip", body: "sincere_3", port: "portrait_7", kBody: "props_6", kPort: "portrait_7",
                      t: "*Lip smiles, really taking it in.* \"...He said the offer's open till five? Guess I'm making a phone call the second I walk out your door.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"Sometimes turning down a promotion is just armor against failing in front of someone you respect.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "lip", body: "idle_7", port: "portrait_5", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"...Yeah. Brad's been good to me. Last thing I want is to let him down like I did Youens.\"" }
                  ]
                },
                {
                  label: "Direct Press: \"You're sabotaging yourself again just like you did at Polytech.\"",
                  tag: "Press", tagKind: "press", trustDelta: -15,
                  lines: [
                    { s: "lip", body: "defensive_2", port: "portrait_4", kBody: "action_5", kPort: "portrait_2",
                      t: "\"I'm sixty-three days sober, Krista! Turning down extra hours isn't smashing a car windshield!\"" }
                  ]
                }
              ]
            },
            {
              id: "l3_w1_tami",
              title: "Ask about keeping Tami Tamietti \"at arm's length\"",
              isKey: true,
              intro: [
                { s: "krista", body: "idle_6", port: "portrait_0", rBody: "props_7", rPort: "portrait_0", tb: "shameless/tami",
                  t: "\"You also wrote that dinner with Tami went great, so naturally you're keeping her at arm's length so nobody gets hurt.\"" },
                { s: "lip", body: "talking_4", port: "portrait_5", kBody: "idle_7", kPort: "portrait_5", tb: "shameless/tami",
                  t: "\"She's got her life together, Krista. Steady job, normal family, zero South Side baggage. Once she sees the real Gallagher circus up close, she's gonna bolt anyway. Might as well save us both the bruise.\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Pushing Tami Away Before She Leaves",
                  reqClue: "l3_c_tami", isBreakthrough: true, trustDelta: 15, btTitle: "LET SOMETHING GOOD STAY",
                  lines: [
                    { s: "krista", body: "idle_7", port: "portrait_7", rBody: "sincere_0", rPort: "portrait_0", tb: "shameless/tami",
                      t: "\"Tami wrote right here that ever since Brad and Cami's wedding you've been acting like she's about to bolt. She called you a 'Jabroni' and said she doesn't need a rich college professor, just for you to stop self-sabotaging before dinner two.\"" },
                    { s: "lip", body: "sincere_5", port: "portrait_7", kBody: "reactions_3", kPort: "portrait_7", tb: "shameless/tami",
                      t: "*Lip grins, genuinely floored.* \"She actually called me Jabroni in a note to my therapist? Yeah, that is 100% Tami. Okay... maybe I don't have to pre-dump myself before dinner number two.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"Letting somebody choose you freely is scarier than chasing chaos.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "lip", body: "sincere_4", port: "portrait_7", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"Way scarier. Chaos I know how to survive. Calm is brand-new territory.\"" }
                  ]
                }
              ]
            },
            {
              id: "l3_w1_grease",
              title: "Ask about the grease-pencil immunity checkbox",
              intro: [
                { s: "krista", body: "reactions_3", port: "portrait_7", rBody: "talking_7", rPort: "portrait_1",
                  t: "\"Quick note on the bottom of your form, Lip.\"" },
                { s: "lip", body: "talking_5", port: "portrait_1", kBody: "reactions_3", kPort: "portrait_7",
                  t: "\"What, 'permanently immune to Gallagher chaos' doesn't hold up clinically?\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Grease-Pencil Immunity Stamp",
                  reqClue: "l3_c_grease", isBreakthrough: true, trustDelta: 10, btTitle: "GREASE-PENCIL HUMOR",
                  lines: [
                    { s: "krista", body: "reactions_3", port: "portrait_7", rBody: "sincere_5", rPort: "portrait_7", tb: "shameless/frank",
                      t: "\"As long as Frank lives in Chicago, nobody's immune to Gallagher chaos. The difference now is you don't have to light yourself on fire every time he starts a mess.\"" },
                    { s: "lip", body: "sincere_6", port: "portrait_7", kBody: "idle_7", kPort: "portrait_7",
                      t: "\"Fair point. I'll leave the official stamping to the pro.\"" }
                  ]
                },
                {
                  label: "\"Good humor, though I'll use the actual clinic ink for probation.\"",
                  tag: "Light", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "lip", body: "sincere_3", port: "portrait_7", kBody: "idle_7", kPort: "portrait_7",
                      t: "\"Deal. Wouldn't want Cook County flagging my art project.\"" }
                  ]
                }
              ]
            }
          ]
        },
        {
          title: "WAVE 2: A Life of His Own",
          sub: "One grounded goodbye before stamping Lip's final probation discharge",
          cards: [
            {
              id: "l3_w2_future",
              title: "Share Fiona's sticky note about building his own life",
              intro: [
                { s: "krista", body: "idle_7", port: "portrait_7", rBody: "sincere_0", rPort: "portrait_7", tb: "shameless/fiona",
                  t: "\"One last thing before I stamp your discharge, Lip. Fiona wrote that the South Side won't collapse if you build a real, stable life of your own, and that she's proud of you.\"" },
                { s: "lip", body: "sincere_2", port: "portrait_7", kBody: "props_6", kPort: "portrait_7", tb: "shameless/mandy",
                  t: "*Lip closes his eyes for a quiet beat, then looks up with a real, steady smile.* \"You know, for years I thought either I win a Nobel Prize or I end up face-down at the Alibi like Frank. Turns out... staying sober, running a shop I'm proud of, helping Liam with math, and actually showing up for Tami? That's a pretty damn good life.\"" }
              ],
              responses: [
                {
                  label: "\"That's not settling, Lip. That's building something nobody can take away from you.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "lip", body: "sincere_7", port: "portrait_7", kBody: "standing_7", kPort: "portrait_7",
                      t: "\"Thanks for not treating me like a charity case, Dr. Krista. Best probation hoop I ever jumped through. Take care of yourself.\"" }
                  ]
                },
                {
                  label: "\"Call Brad before five, and maybe actually show up on time for dinner with Tami.\"",
                  tag: "Dry Wit", tagKind: "key", trustDelta: 10,
                  lines: [
                    { s: "lip", body: "sincere_7", port: "portrait_7", kBody: "reactions_3", kPort: "portrait_7",
                      t: "\"Yes, ma'am. Five minutes early, clean shirt, zero grease pencil. See you around, Doc.\"" }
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
          { id: "d_true", text: "Replacing Self-Sabotage With Earned Sobriety & Healthy Boundaries", requiresBreakthrough: true, requiresTrustGoal: true, correct: true },
          { id: "d_w1", text: "Permanent Biological Immunity to Gallagher Family Chaos" },
          { id: "d_w2", text: "Unresolved Anger Over Vintage Carburetor Scheduling" },
          { id: "d_w3", text: "Total Dependence on Probation Oversight Forever" }
        ],
        focuses: [
          { id: "f_true", text: "Approve Discharge + Support Long-Term AA & Independent Stability", correct: true },
          { id: "f_w1", text: "Hold Probation Until Lip Returns to Chicago Polytechnic" },
          { id: "f_w2", text: "Mandate Permanent Isolation From All Relationships" }
        ],
        stamps: [
          { id: "APPROVED", label: "APPROVED", cls: "approved", correct: true },
          { id: "ONGOING", label: "ONGOING CARE", cls: "ongoing" },
          { id: "HOLD", label: "HOLD / DENY", cls: "hold" }
        ],
        winHeading: "Episode 4 Cleared: South Side, Own Terms!",
        winVerdict: "Case closed with an APPROVED discharge! Lip let go of preemptive self-sabotage, claimed his sober stability, and stepped forward on his own terms.",
        winMemos: [
          { from: "Next-Morning Note: Brad (Born Free Motorcycles)", text: "Dr. Krista, Lip called me at 4:45 PM sharp and accepted the Lead Mechanic partnership. First thing he did this morning was organize the whole diagnostic bay and make fresh coffee for the new apprentice. You did great work with this kid. -Brad" },
          { from: "Quick Card: Lip Gallagher", text: "Dr. Krista, probation's officially closed, Brad handed me the shop keys, and Tami actually laughed when I admitted I almost self-sabotaged dinner two. Still hitting Thursday meetings. Appreciate you shooting straight with me. -Lip" }
        ],
        failHeading: "Discharge Held: Check Brad's Offer & Tami's Note!",
        failVerdict: "Lip is ready for APPROVED, just gently call out why he slipped that 'give it to someone reliable' note under Brad's door first!",
        failMemos: [
          { from: "Dr. Krista's Sticky Note", sticky: true, text: "Note to self: Call out Lip's self-sabotaging note to Brad or his wall with Tami in Wave 1, pick Earned Sobriety + Approve Discharge, then slam APPROVED." }
        ],
        walkoutLines: [
          { s: "lip", body: "standing_6", port: "portrait_4", kBody: "action_4", kPort: "portrait_3",
            t: "\"Forget it! Sixty-three days clean and you're still looking for reasons to keep me on a leash! I'm done!\"" }
        ]
      }
    }
  ]
};
