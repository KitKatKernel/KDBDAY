// Episode 2: Lt. Reginald Barclay - Complete 3-Visit Case Data (TNG Authentic Edition)
// All 29 TNG thought-bubble sprites + all 40 Barclay poses + 48 Krista poses wired in!
window.EPISODE_2 = {
  id: "ep2",
  num: 2,
  clientName: "Lt. Reginald Barclay",
  shortName: "LT. BARCLAY",
  speakerKey: "barclay",
  origin: "USS Enterprise-D",
  tabLabel: "CASE FILE #002 • STARFLEET",
  avatar: "assets/barclay/portrait_0.webp",
  summary: "Recused by Counselor Troi under Directive 47-B after Holodeck Program 9. Unpack holodeck escapism, the \"Mr. Broccoli\" slip, and a muted Captain's channel.",
  wrongMatchLines: [
    "Definitely quirky, even for Starfleet, but those two lines don't actually contradict each other.",
    "Hmm, no. Those records line up fine. Keep scanning where the technobabble doesn't add up.",
    "Not a contradiction. Keep scanning his logs before he knocks."
  ],
  wrongSoloLine: "Anxious phrasing, sure, but not a standalone red flag. Look for forged sign-offs or impossible intake entries.",
  rulebook: [],
  visits: [
    // =========================================================================
    // EPISODE 2 - VISIT 1: "Holodeck Program 9"
    // =========================================================================
    {
      num: 1,
      title: "Holodeck Program 9",
      startTrust: 62,
      waitingRoom: [
        "Lt. Barclay just wiped his palms on his gold-and-black uniform trousers three times while rehearsing his own name.",
        "Barclay asked the receptionist if this room is \"empathically shielded\" and visibly exhaled when she said Dr. Krista is 100% human.",
        "Barclay stood up, sat back down, checked his commbadge, and is now hovering one inch from the doorknob."
      ],
      forcedEntryLine: {
        s: "barclay", body: "idle_4", port: "portrait_1", kBody: "standing_2", kPort: "portrait_0", sfx: "knock",
        t: "*Three timid, uneven knocks. The door opens a crack.* \"Uh, h-hello? Doctor? My chronometer says ten hundred point zero-four. Geordi says tardiness is. may I come in?\""
      },
      docs: [
        {
          id: "b1_intake",
          tab: "Self-Intake",
          title: "Starfleet Self-Intake PADD",
          subtitle: "Submitted by Lt. (j.g.) R. Barclay: typed at 03:14 hours",
          fields: [
            { id: "b1_name", label: "Client Name & Rank", value: "Lt. (j.g.) Reginald E. Barclay III. Systems Diagnostic Engineer" },
            { id: "b1_post", label: "Posting", value: "USS Enterprise (NCC-1701-D), Main Engineering" },
            { id: "b1_missed", label: "Explanation for Missed Shifts", value: "Purely proactive overtime! I missed three standard shifts on Deck 36 only because I was running urgent, independent warp-core flow diagnostics to prevent a catastrophic plasma leak." },
            { id: "b1_emerg", label: "Emergency Contact / Confidant", value: "Lady Deanna, Goddess of Empathy (Holodeck 3. Subroutine Alpha)." },
            { id: "b1_rapport", label: "Senior Staff Rapport", value: "Completely harmonious! Commander Riker, Captain Picard, and Dr. Crusher treat me as a respected, peer-level colleague at all times." },
            { id: "b1_health", label: "Known Health Issues", value: "Mild recurring fear of molecular dispersion during transport; slight caffeine tremor." },
            { id: "b1_self", label: "Self-Assessment", value: "Honestly, Doctor, this is probably just a minor scheduling mix-up. I'm functioning at peak Starfleet efficiency." }
          ]
        },
        {
          id: "b1_geordi",
          tab: "Geordi Ops Log",
          title: "Chief Engineer Geordi La Forge's Referral & Ops Log",
          subtitle: "LCARS Engineering Summary: Stardate 43807.2",
          fields: [
            { id: "b1_ref", label: "Referring Supervisor", value: "Lt. Cmdr. Geordi La Forge, Chief Engineer" },
            { id: "b1_att", label: "Duty Attendance Record", value: "Absent without notice from Alpha Shift on Stardates 43805.8, 43806.3, and 43807.1. Ensign Duffy covered his plasma-injector calibration twice." },
            { id: "b1_holo", label: "Holodeck 3 Utility Log", value: "Barclay logged 19 consecutive hours inside Holodeck 3 running BARCLAY PROGRAM 9, consuming 140% holographic memory for a 17th-century French tavern, four dueling officers, and a floating Grecian cloud shrine. Zero Main Engineering diagnostics accessed." },
            { id: "b1_gnote", label: "Geordi's Note", value: "Commander Riker wants me to transfer Reg off the Enterprise by Friday. I don't want to give up on him; the guy knows warp-field diagnostics better than half my senior techs. Please reach him." }
          ]
        },
        {
          id: "b1_troi",
          tab: "Troi Recusal",
          title: "Counselor Deanna Troi's Recusal & Inspection Note",
          subtitle: "Starfleet Medical Ethics Directive 47-B: EYES ONLY",
          fields: [
            { id: "b1_tclin", label: "Referring Clinician", value: "Counselor Deanna Troi, Lt. Commander" },
            { id: "b1_reason", label: "Reason for Outside Referral", value: "During an authorized safety check of Program 9, Riker, La Forge, and I observed unauthorized likenesses of the senior staff, a pompous fencing Picard, a comically tiny portly Riker dumped in a horse trough, a swooning Dr. Crusher, and. myself in a sheer lavender toga feeding Reg grapes as 'The Goddess of Empathy.' Obviously I cannot treat him." },
            { id: "b1_emp", label: "Troi's Empathic Impression", value: "Beneath the shock and embarrassment, I sensed zero malice, only overwhelming loneliness and paralyzing terror of real human interaction." },
            { id: "b1_stamp", label: "Holodeck Safety Override Stamp", value: "PROGRAM 9 PRE-APPROVED FOR RECREATIONAL THERAPY, SIGNED: LT. CMDR. G. LA FORGE (DO NOT VERIFY) [tagged with terminal ID ENG-BARCLAY-09]" }
          ]
        }
      ],
      clues: [
        {
          id: "b1_c_holo",
          type: "pair",
          pair: ["b1_missed", "b1_holo"],
          title: "19 Hours in Holodeck 3",
          desc: "Claims he missed shifts for \"urgent warp-core diagnostics,\" yet spent 19 straight hours inside Holodeck 3 running BARCLAY PROGRAM 9."
        },
        {
          id: "b1_c_fantasy",
          type: "pair",
          pair: ["b1_rapport", "b1_reason"],
          title: "The Musketeers & Goddess Fantasy",
          desc: "Claims \"peer-level harmony\" with senior staff, yet built a fantasy shrinking Riker, tripping Picard, and turning Troi into the Goddess of Empathy."
        },
        {
          id: "b1_c_forge",
          type: "solo",
          target: "b1_stamp",
          title: "Forged Geordi Clearance",
          desc: "Forged a PROGRAM 9 PRE-APPROVED override signed with Geordi's name, stamped with Barclay's own ID (ENG-BARCLAY-09)."
        },
        {
          id: "b1_c_goddess",
          type: "solo",
          target: "b1_emerg",
          title: "Holographic Emergency Contact",
          desc: "Listed \"Lady Deanna, Goddess of Empathy (Holodeck 3)\" as his emergency contact, an obvious solo red flag with zero real-world support."
        }
      ],
      warmup: {
        lines: [
          { s: "barclay", body: "idle_3", port: "portrait_2", kBody: "idle_0", kPort: "portrait_0",
            t: "\"Thank you for seeing me, Dr. Krista. I love the wood paneling, no humming bulkhead conduits, no Betazoids reading my limbic system from three decks away! N-not that Counselor Troi isn't wonderful! Too wonderful, uh, professionally speaking!\"" },
          { s: "krista", body: "idle_7", port: "portrait_0", rBody: "idle_0", rPort: "portrait_0",
            t: "\"Take a breath, Lieutenant. Nobody's reading your mind in here, and the chair won't bite if you lean back into it.\"" },
          { s: "barclay", body: "idle_5", port: "portrait_1", kBody: "idle_6", kPort: "portrait_0",
            t: "\"R-right. Casual posture. I know Geordi probably sent over alarming LCARS printouts, b-but truly, I'm fine. Just a tiny bit of... diagnostic over-dedication.\"" }
        ],
        choices: [
          {
            label: "\"You don't owe me a Starfleet status report, Reg. Let's just talk like two regular people.\"",
            tag: "Warm", tagKind: "gentle", trustDelta: 10,
            lines: [
              { s: "barclay", body: "sincere_0", port: "portrait_6", kBody: "reactions_7", kPort: "portrait_0",
                t: "\"R-Reg is fine. Nobody's called me Reg without a sarcastic pause since the *Zhukov*. Okay. Two regular people. I can do regular.\"" }
            ]
          },
          {
            label: "\"Don't worry, my office doesn't even have a warp core. You're off the clock.\"",
            tag: "Dry Wit", tagKind: "key", trustDelta: 5,
            lines: [
              { s: "barclay", body: "sincere_3", port: "portrait_6", kBody: "reactions_3", kPort: "portrait_7",
                t: "\"Heh, hearing 'no warp core' literally lowered my pulse twelve beats a minute. Thank you.\"" }
            ]
          },
          {
            label: "\"Chief La Forge and Counselor Troi both sent memos. Let's walk through what happened.\"",
            tag: "Direct", tagKind: "press", trustDelta: -5,
            lines: [
              { s: "barclay", body: "panic_0", port: "portrait_3", kBody: "action_5", kPort: "portrait_2",
                t: "\"C-Counselor Troi sent a memo?! Sweet mother of warp plasma, okay, rip the dermal regenerator off.\"" }
            ]
          }
        ]
      },
      waves: [
        {
          title: "WAVE 1: Behind the Holodeck Arch",
          sub: "Spot where the technobabble stops matching Geordi's logs",
          cards: [
            {
              id: "b1_w1_diag",
              title: "Ask about his \"urgent warp-core diagnostics\"",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "nervous_3", rPort: "portrait_1",
                  t: "\"Your intake PADD says you missed three shifts running urgent, independent warp-core diagnostics.\"" },
                { s: "barclay", body: "nervous_6", port: "portrait_1", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"Y-yes! Micro-oscillation in the dilithium articulation frame! Geordi even *pre-approved* my closed diagnostic suite! Right there in my packet!\"" },
                { s: "barclay", body: "special_0", port: "portrait_7", kBody: "idle_6", kPort: "portrait_1", tb: "geordi_musketeer_stern",
                  t: "\"Geordi gets so stern in Engineering (arms crossed, visor tilted, lecturing about checklists) so sometimes a guy just needs a quiet room!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: 19 Hours in Holodeck 3",
                  reqClue: "b1_c_holo", isBreakthrough: true, trustDelta: 10, btTitle: "19 HOURS IN PROGRAM 9",
                  lines: [
                    { s: "krista", body: "action_2", port: "portrait_2", rBody: "panic_0", rPort: "portrait_3", tb: "geordi_musketeer_confused",
                      t: "\"Ops logs show zero warp diagnostics, Reg. You spent nineteen consecutive hours inside Holodeck 3 running BARCLAY PROGRAM 9, a French tavern and a Grecian cloud shrine.\"" },
                    { s: "barclay", body: "panic_6", port: "portrait_4", kBody: "reactions_3", kPort: "portrait_0",
                      t: "\"N-nineteen?! The tavern's chronometer is a grandfather clock! And technically a holographic tavern *is* an isolated suite for... historical acoustics?!\"" },
                    { s: "krista", body: "props_7", port: "portrait_5", rBody: "idle_6", rPort: "portrait_5",
                      t: "\"Pause the technobabble for five seconds. I'm not Commander Riker. Why did nineteen hours inside a fake tavern feel safer than one shift in Engineering?\"" },
                    { s: "barclay", body: "panic_7", port: "portrait_5", kBody: "reactions_2", kPort: "portrait_5",
                      t: "\"...Because when I walk through the holodeck arch, my hands stop shaking. Nobody looks at their PADD and sighs waiting for me to finish a sentence.\"" }
                  ]
                },
                {
                  label: "Present Receipt: Forged Geordi Clearance",
                  reqClue: "b1_c_forge", isBreakthrough: true, trustDelta: 10, btTitle: "METADATA BUSTED",
                  lines: [
                    { s: "krista", body: "action_0", port: "portrait_4", rBody: "special_3", rPort: "portrait_2",
                      t: "\"That override stamp says 'DO NOT VERIFY' in all-caps and still carries your personal terminal ID ENG-BARCLAY-09 in the corner.\"" },
                    { s: "barclay", body: "panic_4", port: "portrait_3", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"I forgot to clear the metadata buffer?! Geordi's going to eject me out of an airlock!\"" },
                    { s: "krista", body: "idle_7", port: "portrait_0", rBody: "sincere_0", rPort: "portrait_6",
                      t: "\"Geordi actually wrote you know warp diagnostics better than half his senior staff, he *doesn't* want to transfer you. Forging permission to hide means you're overwhelmed, not lazy.\"" }
                  ]
                },
                {
                  label: "Gentle Probe: \"Sounds like Main Engineering feels suffocating lately.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "barclay", body: "nervous_0", port: "portrait_1", kBody: "idle_6", kPort: "portrait_1",
                      t: "\"Suffocating? No, no, Deck 36 life-support scrubbers run at 99.8%! I just... work better alone.\"" }
                  ]
                },
                {
                  label: "Direct Press: \"Tell me where you really were, Lieutenant.\"",
                  tag: "Press", tagKind: "press", trustDelta: -10,
                  lines: [
                    { s: "barclay", body: "panic_1", port: "portrait_3", kBody: "action_5", kPort: "portrait_2",
                      t: "\"I don't appreciate being interrogated without evidence! I get enough suspicion from Commander Riker!\"" }
                  ]
                }
              ]
            },
            {
              id: "b1_w1_officers",
              title: "Ask how the senior staff feels to him",
              intro: [
                { s: "krista", body: "idle_3", port: "portrait_0", rBody: "nervous_4", rPort: "portrait_1",
                  t: "\"When you walk onto the bridge or into Engineering, how does the senior staff actually feel to you?\"" },
                { s: "barclay", body: "nervous_5", port: "portrait_2", kBody: "props_7", kPort: "portrait_0", tb: "riker_uniform",
                  t: "\"Like marble statues that came to life! Commander Riker leans on consoles with impossible swagger...\"" },
                { s: "barclay", body: "idle_5", port: "portrait_1", kBody: "idle_6", kPort: "portrait_0", tb: "data_uniform",
                  t: "\"Data calculates sixty trillion operations a second while tilting his head politely...\"" },
                { s: "barclay", body: "panic_3", port: "portrait_3", kBody: "reactions_3", kPort: "portrait_7", tb: "worf_uniform",
                  t: "\"Lt. Worf looks like he wants to challenge me to a bat'leth duel every time I sneeze in the turbolift!\"" },
                { s: "barclay", body: "nervous_7", port: "portrait_2", kBody: "reactions_3", kPort: "portrait_0", tb: "crusher_doc_tricorder",
                  t: "\"Even Dr. Crusher! She raises that tricorder with a polite skeptical eyebrow...\"" },
                { s: "barclay", body: "panic_2", port: "portrait_2", kBody: "idle_7", kPort: "portrait_0", tb: "crusher_doc_hips",
                  t: "\"...two seconds from putting hands on her hips saying 'Reginald, you do NOT have Transporter Psychosis, go back to work!'\"" }
              ],
              responses: [
                {
                  label: "\"Being anxious on the flagship surrounded by prodigies would intimidate anyone.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "barclay", body: "sincere_2", port: "portrait_6", kBody: "reactions_7", kPort: "portrait_0",
                      t: "\"...Thank you. Saying that out loud makes me feel slightly less insane.\"" }
                  ]
                },
                {
                  label: "\"To be fair, Worf probably glares at lukewarm prune juice the exact same way.\"",
                  tag: "Dry Wit", tagKind: "key", trustDelta: 5,
                  lines: [
                    { s: "barclay", body: "sincere_5", port: "portrait_6", kBody: "reactions_3", kPort: "portrait_7",
                      t: "\"Heh, I *did* once see him stare down an Earl Grey dispenser until it rebooted!\"" }
                  ]
                }
              ]
            },
            {
              id: "b1_w1_support",
              title: "Ask who he talks to after a bad shift",
              isKey: true,
              intro: [
                { s: "krista", body: "idle_5", port: "portrait_1", rBody: "special_0", rPort: "portrait_7",
                  t: "\"When a shift goes badly, who on the Enterprise do you actually talk to?\"" },
                { s: "barclay", body: "special_1", port: "portrait_7", kBody: "reactions_5", kPort: "portrait_2", tb: "troi_goddess_kiss",
                  t: "\"Oh, a very supportive confidant! Warm, endlessly patient, never interrupts, gently blowing away all my insecurities like rose petals...\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Holographic Emergency Contact",
                  reqClue: "b1_c_goddess", isBreakthrough: true, trustDelta: 10, btTitle: "GODDESS OF EMPATHY",
                  lines: [
                    { s: "krista", body: "props_5", port: "portrait_5", rBody: "special_2", rPort: "portrait_3", tb: "troi_goddess_grapes",
                      t: "\"Reg... you listed 'Lady Deanna, Goddess of Empathy (Holodeck 3)' as your emergency contact. Aside from not being a real person, a cloud shrine dangling grapes can't catch you when you're hurting.\"" },
                    { s: "barclay", body: "panic_6", port: "portrait_4", kBody: "reactions_2", kPort: "portrait_5", tb: "troi_goddess_column",
                      t: "\"Just beam my atoms into deep space! Look, I *coded* her empathy subroutines, I know she isn't real!\"" },
                    { s: "barclay", body: "panic_5", port: "portrait_5", kBody: "idle_7", kPort: "portrait_5", tb: "troi_goddess_lyre",
                      t: "\"When she plays that golden lyre looking at me like I'm not a total freak... for ten minutes, I don't feel completely alone on a ship of a thousand people.\"" },
                    { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "sincere_0", rPort: "portrait_6",
                      t: "\"Wanting unconditional acceptance isn't shameful, Reg. A hologram just can only echo back what you program her to say.\"" }
                  ]
                },
                {
                  label: "\"It sounds like you're deeply craving a safe person who won't judge you.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "barclay", body: "nervous_1", port: "portrait_2", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"...Yeah. Most days it feels like the whole ship is waiting for me to drop a wrench into the warp core.\"" }
                  ]
                }
              ]
            }
          ]
        },
        {
          title: "WAVE 2: Inside Holodeck Program 9",
          sub: "Why Reg made the scary people small and the warm ones unable to say no",
          cards: [
            {
              id: "b1_w2_musketeers",
              title: "Bring up \"harmonious senior staff rapport\"",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "nervous_2", rPort: "portrait_1",
                  t: "\"Your intake says you share 'harmonious, peer-level respect' with Picard, Riker, and Crusher at all times.\"" },
                { s: "barclay", body: "nervous_6", port: "portrait_2", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"Sterling rapport! Picard's only *occasionally* a tiny bit pompous, and Commander Riker is... intimidatingly tall. Nothing a mature officer can't handle!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Musketeers & Goddess Fantasy",
                  reqClue: "b1_c_fantasy", isBreakthrough: true, trustDelta: 15, btTitle: "ROOT DRIVER UNLOCKED",
                  lines: [
                    { s: "krista", body: "action_7", port: "portrait_7", rBody: "panic_0", rPort: "portrait_3", tb: "picard_musketeer_smug",
                      t: "\"Is that why Troi and Riker walked into Holodeck 3 and found a pompous Musketeer Picard...\"" },
                    { s: "krista", body: "reactions_3", port: "portrait_7", rBody: "panic_6", rPort: "portrait_4", tb: "picard_musketeer_trip",
                      t: "\"...getting tripped onto his backside by you...\"" },
                    { s: "krista", body: "reactions_3", port: "portrait_0", rBody: "special_2", rPort: "portrait_3", tb: "riker_tiny_smug",
                      t: "\"...a comically tiny, portly Commander Riker...\"" },
                    { s: "krista", body: "props_2", port: "portrait_2", rBody: "panic_4", rPort: "portrait_4", tb: "riker_tiny_tumble",
                      t: "\"...you dump straight into a horse trough...\"" },
                    { s: "krista", body: "idle_3", port: "portrait_0", rBody: "nervous_5", rPort: "portrait_2", tb: "data_musketeer_stiff",
                      t: "\"...a stiff robotic Musketeer Data...\"" },
                    { s: "krista", body: "idle_4", port: "portrait_0", rBody: "panic_2", rPort: "portrait_2", tb: "data_musketeer_tilt",
                      t: "\"...tilting his head politely mid-duel...\"" },
                    { s: "krista", body: "action_7", port: "portrait_7", rBody: "panic_6", rPort: "portrait_4", tb: "crusher_noble_swoon",
                      t: "\"...and Dr. Crusher swooning over you with a hand fan?!\"" },
                    { s: "barclay", body: "panic_6", port: "portrait_4", kBody: "props_7", kPort: "portrait_5", tb: "crusher_noble_fan",
                      t: "\"I made Riker three feet tall, Krista! *THREE FEET TALL!* How do I ever look at that man in a turbolift again?!\"" },
                    { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "sincere_0", rPort: "portrait_6",
                      t: "\"Lower your hands, Reg. You didn't build Program 9 because you're cruel. You made the scary people small, the cold ones silly, and the women unable to reject you. It's the only room on the Enterprise where you aren't terrified.\"" },
                    { s: "barclay", body: "panic_7", port: "portrait_5", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"...In there, I'm not the stammering weirdo from the *Zhukov*. I say the right thing on the first try. Out here? Every real person feels like a test I'm about to fail.\"" }
                  ]
                },
                {
                  label: "Press Hard: \"Unauthorized likenesses are a massive ethics breach.\"",
                  tag: "Press", tagKind: "press", trustDelta: -15,
                  lines: [
                    { s: "barclay", body: "panic_4", port: "portrait_3", kBody: "action_4", kPort: "portrait_3",
                      t: "\"I KNOW! Do you think I don't know?! Just tell Picard to court-martial me and get it over with!\"" }
                  ]
                },
                {
                  label: "\"When hierarchy feels crushing, flipping the script in your head makes sense.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "barclay", body: "nervous_1", port: "portrait_2", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"F-fantasize is a strong word! Strictly... historical fencing simulations!\"" }
                  ]
                }
              ]
            },
            {
              id: "b1_w2_troi",
              title: "Talk about Counselor Troi's recusal note",
              intro: [
                { s: "krista", body: "idle_5", port: "portrait_1", rBody: "panic_3", rPort: "portrait_2",
                  t: "\"You flinched when I mentioned Counselor Troi. What are you most afraid she thinks of you?\"" },
                { s: "barclay", body: "special_1", port: "portrait_7", kBody: "reactions_3", kPort: "portrait_0", tb: "troi_leotard_hips",
                  t: "\"That I'm a pathetic troll! Every time I picture her on the bridge in that plum uniform -\"" },
                { s: "barclay", body: "special_2", port: "portrait_4", kBody: "idle_7", kPort: "portrait_0", tb: "troi_leotard_wink",
                  t: "\"...NO, stop picturing her winking, Reginald, *stop it!*. I picture her telling the whole staff what a sad creep I am!\"" },
                { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "sincere_0", rPort: "portrait_6",
                  t: "\"Her private note says she sensed *zero malice*, only overwhelming loneliness. She recused herself to protect your dignity.\"" }
              ],
              responses: [
                {
                  label: "\"Even after the grapes, she knows loneliness from malice. You're safe.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "barclay", body: "sincere_2", port: "portrait_6", kBody: "reactions_7", kPort: "portrait_0",
                      t: "\"...Okay. Maybe I won't transfer to a deep-space relay buoy just yet.\"" }
                  ]
                },
                {
                  label: "\"Great lighting on the cloud shrine, though. Real boundaries from here out.\"",
                  tag: "Dry Wit", tagKind: "key", trustDelta: 5,
                  lines: [
                    { s: "barclay", body: "sincere_3", port: "portrait_6", kBody: "reactions_3", kPort: "portrait_7",
                      t: "\"Heh, deal. Zero clouds. Zero lyres.\"" }
                  ]
                }
              ]
            },
            {
              id: "b1_w2_geordi",
              title: "Remind him Geordi fought to keep him",
              intro: [
                { s: "krista", body: "idle_3", port: "portrait_0", rBody: "sincere_0", rPort: "portrait_6", tb: "geordi_uniform",
                  t: "\"What did it feel like hearing Geordi actually pushed back against Riker to keep you?\"" },
                { s: "barclay", body: "sincere_6", port: "portrait_6", kBody: "props_6", kPort: "portrait_7",
                  t: "\"It kind of broke my brain. On the *Zhukov*, nobody ever fought to keep me. If Geordi thinks I'm worth keeping... I don't want to let him down.\"" }
              ],
              responses: [
                {
                  label: "\"Let's show up for Alpha Shift tomorrow as real Reg.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "barclay", body: "sincere_4", port: "portrait_6", kBody: "idle_7", kPort: "portrait_7",
                      t: "\"Deal, Dr. Krista. First time in weeks I actually want to clock in.\"" }
                  ]
                }
              ]
            }
          ]
        }
      ],
      eval: {
        drivers: [
          { id: "d_true", text: "Acute Social Anxiety & Holodeck Avoidance Loop", requiresBreakthrough: true, correct: true },
          { id: "d_w1", text: "Malicious Insubordination & Starfleet Sabotage" },
          { id: "d_w2", text: "Severe Warp-Core Radiation Delusion" },
          { id: "d_w3", text: "Narcissistic Desire to Rule 17th-Century France" }
        ],
        focuses: [
          { id: "f_true", text: "Reduce Shame & Build Gradual Real-World Engagement", correct: true },
          { id: "f_w1", text: "Approve Immediate Return Without Follow-Up" },
          { id: "f_w2", text: "Mandate Permanent Confinement to Night Shifts" }
        ],
        stamps: [
          { id: "APPROVED", label: "APPROVED", cls: "approved" },
          { id: "ONGOING", label: "ONGOING CARE", cls: "ongoing", correct: true },
          { id: "HOLD", label: "HOLD / DENY", cls: "hold" }
        ],
        winHeading: "Exact Clinical Match!",
        winVerdict: "Right clinical call. Barclay keeps his posting and stays in ongoing care for Visit 2.",
        winMemos: [
          { from: "Next-Morning Subspace Slip: Lt. Cmdr. Geordi La Forge", text: "Dr. Krista, Huge turnaround today. Reg showed up ten minutes early, didn't touch Holodeck 3 once, and caught a subtle plasma-injector drift Ensign Duffy missed all week. Commander Riker agreed to hold off on the transfer. Keep it up! - Geordi" }
        ],
        failHeading: "Chart Rejected: Insufficient Basis",
        failVerdict: "You either cleared Barclay after 19 AWOL holodeck hours or missed what Program 9 really represents.",
        failMemos: [
          { from: "Lt. Cmdr. Geordi La Forge", text: "Doc, wait, check my Ops log and Troi's recusal note again! Nineteen hours in Holodeck 3 isn't ready for an APPROVED stamp!" },
          { from: "Dr. Krista's Sticky Note", sticky: true, text: "Note to self: Compare Reg's \"urgent diagnostics\" & \"harmonious rapport\" claims against Geordi's Holodeck log and Troi's note, then stamp ONGOING CARE." }
        ],
        walkoutLines: [
          { s: "barclay", body: "panic_0", port: "portrait_3", kBody: "action_4", kPort: "portrait_3",
            t: "\"I can't do this! Tell Geordi I'm packing my quarters for Starbase 12!\"" }
        ]
      }
    },

    // =========================================================================
    // EPISODE 2 - VISIT 2: "Mr. Broccoli"
    // =========================================================================
    {
      num: 2,
      title: "Mr. Broccoli",
      startTrust: 58,
      waitingRoom: [
        "Barclay is staring blankly at a potted ficus, whispering \"Barclay. B-A-R-C-L-A-Y. Not a cruciferous vegetable.\"",
        "Barclay pulled out a blank Starfleet transfer PADD, hovered his thumb over SUBMIT, then shoved it back into his pocket.",
        "Dark circles under his eyes, shoulders hunched tight toward his ears."
      ],
      forcedEntryLine: {
        s: "barclay", body: "idle_1", port: "portrait_5", kBody: "standing_0", kPort: "portrait_5", sfx: "knock",
        t: "*One quiet, defeated knock.* \"Dr. Krista? It's... ten hundred. May I come in?\""
      },
      docs: [
        {
          id: "b2_checkin",
          tab: "Weekly PADD",
          title: "Barclay's Visit 2 Weekly Check-In PADD",
          subtitle: "Marked \"ALL SYSTEMS NOMINAL\" in tiny, shaky handwriting",
          fields: [
            { id: "b2_holo", label: "Holodeck Usage This Week", value: "Zero hours! Stayed completely out of Holodeck 3, kept my promise to you and Geordi." },
            { id: "b2_morale", label: "Engineering Morale & Rapport", value: "Improving steadily! Really hitting my stride with the bridge crew and senior staff, zero new workplace stressors to report." },
            { id: "b2_career", label: "Career Plans", value: "Committed long-term to Main Engineering aboard the USS Enterprise." },
            { id: "b2_sleep", label: "Sleep & Appetite", value: "Six hours of sleep; tried Earl Grey tea once, immediately felt strangely nauseous and switched back to warm milk." },
            { id: "b2_prev", label: "Previous Posting Reflection", value: "Captain Gleason on the USS Zhukov always said I was the finest engineer he'd ever served with!" }
          ]
        },
        {
          id: "b2_data",
          tab: "Data's Log",
          title: "Lt. Cmdr. Data's Unsolicited Incident Memo",
          subtitle: "LCARS Personnel Observation: Stardate 43809.6",
          fields: [
            { id: "b2_dsub", label: "Submitted By", value: "Lt. Cmdr. Data, Second Officer (\"I do not possess the capacity to gossip; I am merely reporting factual events.\")" },
            { id: "b2_broc", label: "Incident Summary (Stardate 43809.1)", value: "Wesley Crusher inadvertently popularized \"Lieutenant Broccoli\" in Ten Forward. Picard sternly reprimanded Riker and La Forge for laughing, then four minutes later praised Barclay in Engineering by saying: \"Good work, Mr. Broccoli.\" Silence lasted 6.4 seconds. Picard looked visibly mortified; Barclay fled into a Jefferies tube." },
            { id: "b2_obs", label: "Post-Incident Observation", value: "Barclay has NOT returned to Holodeck 3, which is commendable. However, he avoids the upper catwalk whenever Picard's voice plays over the intercom." }
          ]
        },
        {
          id: "b2_transfer",
          tab: "Personnel File",
          title: "Starfleet Personnel & Transfer Packet",
          subtitle: "Flagged by Starbase 12 HR Buffer",
          fields: [
            { id: "b2_draft", label: "Draft Form SF-409 (Unsent: 02:41 Hours)", value: "Voluntary Immediate Transfer to Uninhabited Subspace Relay Station 47. Reason: \"Irreconcilable botanical incompatibility with flagship standards.\"" },
            { id: "b2_zhukov", label: "USS Zhukov Dossier: Capt. Gleason", value: "\"Barclay is an astonishingly unique officer! Take him immediately. I insist the Enterprise enjoy his. singular presence ASAP. No take-backs.\" [Picard margin note: \"Gleason clearly pawned him off with empty flattery.\"]" },
            { id: "b2_forged", label: "Altered Evaluation Line", value: "ALL SENIOR OFFICERS HAVE OFFICIALLY FORGOTTEN THE VEGETABLE INCIDENT!!! SIGNED: CAPT. J.L. PICARD [mismatched font, 3 exclamation marks]" }
          ]
        }
      ],
      clues: [
        {
          id: "b2_c_broc",
          type: "pair",
          pair: ["b2_morale", "b2_broc"],
          title: "Good Work, Mr. Broccoli",
          desc: "Claims morale is improving with zero stressors, yet Picard accidentally called him \"Mr. Broccoli\" and Reg fled into a Jefferies tube."
        },
        {
          id: "b2_c_relay",
          type: "pair",
          pair: ["b2_career", "b2_draft"],
          title: "Relay Station 47 Transfer Draft",
          desc: "Claims long-term commitment to the Enterprise, yet drafted a 2:41 AM transfer to an uninhabited relay station."
        },
        {
          id: "b2_c_zhukov",
          type: "pair",
          pair: ["b2_prev", "b2_zhukov"],
          title: "Captain Gleason's \"Pass the Buck\" File",
          desc: "Believes Gleason hated losing him, yet the dossier was blatantly sarcastic flattery to offload him onto Picard."
        },
        {
          id: "b2_c_memo",
          type: "solo",
          target: "b2_forged",
          title: "Forged \"Forgotten Incident\" Memo",
          desc: "Typed his own fake Picard memo in a mismatched font with three exclamation marks."
        }
      ],
      warmup: {
        highTrustLines: [
          { s: "barclay", body: "sincere_2", port: "portrait_6", kBody: "props_6", kPort: "portrait_7",
            t: "\"Zero hours in Holodeck 3 all week! I even ate lunch in Ten Forward Tuesday, behind a potted palm, sure, but real tables!\"" },
          { s: "krista", body: "idle_3", port: "portrait_7", rBody: "sincere_3", rPort: "portrait_6",
            t: "\"Walking past Holodeck 3 for seven straight days takes real guts, Reg.\"" }
        ],
        lowTrustLines: [
          { s: "barclay", body: "idle_0", port: "portrait_0", kBody: "idle_6", kPort: "portrait_0",
            t: "\"Zero holodeck hours. Followed every protocol. Check the LCARS audit trail if you don't believe me.\"" },
          { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "idle_1", rPort: "portrait_5",
            t: "\"I believe you, Reg. Not here to audit you. I can see you're carrying something heavy today.\"" }
        ],
        choices: [
          {
            label: "\"Zero holodeck hours AND Ten Forward? Behind a palm still counts as a rep!\"",
            tag: "Warm", tagKind: "gentle", trustDelta: 10,
            lines: [
              { s: "barclay", body: "sincere_5", port: "portrait_6", kBody: "reactions_3", kPort: "portrait_7",
                t: "\"Guinan slid me warm milk and said the palm was 'good company.' Terrifyingly perceptive woman.\"" }
            ]
          },
          {
            label: "\"Tried Earl Grey tea and immediately felt nauseous, bad replicator batch?\"",
            tag: "Dry Wit", tagKind: "key", trustDelta: 5,
            lines: [
              { s: "barclay", body: "special_3", port: "portrait_2", kBody: "reactions_3", kPort: "portrait_7",
                t: "\"Er, yes! Molecular flavor glitch! Completely unrelated to any bald French captains!\"" }
            ]
          }
        ]
      },
      waves: [
        {
          title: "WAVE 1: The Cruciferous Catastrophe",
          sub: "Uncover the real reason Reg stopped climbing the Engineering catwalk",
          cards: [
            {
              id: "b2_w1_morale",
              title: "Ask about \"steadily improving morale\"",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "nervous_6", rPort: "portrait_1",
                  t: "\"Your check-in says morale is improving steadily with zero new stressors.\"" },
                { s: "barclay", body: "nervous_4", port: "portrait_2", kBody: "reactions_5", kPort: "portrait_2", tb: "picard_tunic_tug",
                  t: "\"Smooth sailing! Captain Picard even praised my calibration (tugged his tunic, looked right at me) and everyone forgot any minor verbal hiccups!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: \"Good Work, Mr. Broccoli\"",
                  reqClue: "b2_c_broc", isBreakthrough: true, trustDelta: 10, btTitle: "MR. BROCCOLI",
                  lines: [
                    { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "panic_0", rPort: "portrait_3", tb: "picard_wince",
                      t: "\"Data sent an objective log. Picard chewed out Riker and Geordi for laughing at Wesley's nickname, then four minutes later said, 'Good work, Mr. Broccoli.'\"" },
                    { s: "barclay", body: "panic_6", port: "portrait_4", kBody: "props_5", kPort: "portrait_5", tb: "picard_facepalm",
                      t: "\"Six point four seconds of dead silence, Krista! Even *Picard* looked like he wanted to facepalm through the deck! I panicked and dove into Jefferies Tube 14-B!\"" },
                    { s: "barclay", body: "panic_7", port: "portrait_5", kBody: "reactions_2", kPort: "portrait_5",
                      t: "\"They called me Broccoli at the Academy too. Every time I think I belong on the flagship, something reminds me I'm still the punchline.\"" }
                  ]
                },
                {
                  label: "Present Receipt: Forged \"Forgotten Incident\" Memo",
                  reqClue: "b2_c_memo", isBreakthrough: true, trustDelta: 10, btTitle: "PICARD'S 3 EXCLAMATIONS",
                  lines: [
                    { s: "krista", body: "action_2", port: "portrait_2", rBody: "special_3", rPort: "portrait_2",
                      t: "\"Captain Picard doesn't use three exclamation marks, not even during a Romulan standoff.\"" },
                    { s: "barclay", body: "panic_6", port: "portrait_4", kBody: "idle_7", kPort: "portrait_5",
                      t: "\"Okay, fine! Nobody forgot! I typed that fake memo at 3 AM just to see how it looked on screen.\"" }
                  ]
                },
                {
                  label: "\"When a compliment leaves you rattled, there's usually a second half.\"",
                  tag: "Gentle", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "barclay", body: "nervous_1", port: "portrait_2", kBody: "idle_6", kPort: "portrait_1",
                      t: "\"Second half? Strictly a single-part, non-botanical compliment!\"" }
                  ]
                },
                {
                  label: "\"Tell me what Picard actually called you.\"",
                  tag: "Press", tagKind: "press", trustDelta: -10,
                  lines: [
                    { s: "barclay", body: "panic_1", port: "portrait_3", kBody: "action_5", kPort: "portrait_2",
                      t: "\"Nothing! If you're fishing for Ten Forward gossip, maybe we're done!\"" }
                  ]
                }
              ]
            },
            {
              id: "b2_w1_data",
              title: "Mention Data's literal support log",
              intro: [
                { s: "krista", body: "idle_3", port: "portrait_0", rBody: "sincere_0", rPort: "portrait_6", tb: "data_uniform",
                  t: "\"Data wrote he lacks the capacity to gossip, and specifically praised you staying out of Holodeck 3.\"" },
                { s: "barclay", body: "sincere_3", port: "portrait_6", kBody: "reactions_3", kPort: "portrait_7",
                  t: "\"Zero subtext with an android! Though he *did* ask if broccoli is genetically related to cauliflower to 'lighten the mood.'\"" }
              ],
              responses: [
                {
                  label: "\"Talking to someone who can't secretly cringe at you takes off a fifty-pound pack.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "barclay", body: "sincere_4", port: "portrait_6", kBody: "reactions_7", kPort: "portrait_0",
                      t: "\"Exactly! Data's a safe harbor.\"" }
                  ]
                }
              ]
            },
            {
              id: "b2_w1_norelapse",
              title: "Ask how he resisted Holodeck 3 after the slip",
              intro: [
                { s: "krista", body: "props_6", port: "portrait_7", rBody: "special_0", rPort: "portrait_7", tb: "troi_leotard_shoulder",
                  t: "\"After one of the most mortifying moments of your career, you *still* didn't run back to Program 9. Why?\"" },
                { s: "barclay", body: "sincere_1", port: "portrait_6", kBody: "reactions_7", kPort: "portrait_0",
                  t: "\"I stood outside the doors at midnight picturing Deanna smiling over her shoulder, then remembered she's just code. So I breathed like an idiot for ten minutes and went back to my quarters.\"" }
              ],
              responses: [
                {
                  label: "\"That's breaking a coping cycle under maximum stress. Own that win.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "barclay", body: "sincere_4", port: "portrait_6", kBody: "idle_7", kPort: "portrait_7",
                      t: "\"...Huh. Guess it wasn't nothing.\"" }
                  ]
                }
              ]
            }
          ]
        },
        {
          title: "WAVE 2: The USS Zhukov Ghost",
          sub: "Spot the preemptive escape hatch Reg built at 2:41 AM",
          cards: [
            {
              id: "b2_w2_relay",
              title: "Bring up his \"long-term commitment\" to the Enterprise",
              isKey: true,
              intro: [
                { s: "krista", body: "action_3", port: "portrait_1", rBody: "nervous_4", rPort: "portrait_1",
                  t: "\"You didn't run to the holodeck, huge win. But I think you built another escape hatch at two in the morning.\"" },
                { s: "barclay", body: "nervous_7", port: "portrait_2", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"Committed long-term! Sure, a quiet little relay rock would have fewer hallways and zero vegetables, b-but I'm staying put!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Relay Station 47 Transfer Draft",
                  reqClue: "b2_c_relay", isBreakthrough: true, trustDelta: 15, btTitle: "ROOT DRIVER UNLOCKED",
                  lines: [
                    { s: "krista", body: "props_5", port: "portrait_5", rBody: "panic_5", rPort: "portrait_5",
                      t: "\"Starbase 12 flagged your unsent transfer to Uninhabited Subspace Relay Station 47, reason: 'Irreconcilable botanical incompatibility with flagship standards.'\"" },
                    { s: "barclay", body: "panic_7", port: "portrait_5", kBody: "reactions_2", kPort: "portrait_5",
                      t: "\"...I kept staring at SUBMIT. Nobody can laugh at you on an empty rock. Nobody can get tired of you and ship you off first.\"" },
                    { s: "krista", body: "idle_7", port: "portrait_0", rBody: "sincere_0", rPort: "portrait_6",
                      t: "\"That's not a career move, Reg, that's quitting before they can reject you. Same wall as Holodeck 3, just made of metal.\"" }
                  ]
                },
                {
                  label: "\"Running away over one slip is an overreaction, Lieutenant.\"",
                  tag: "Press", tagKind: "press", trustDelta: -15,
                  lines: [
                    { s: "barclay", body: "panic_4", port: "portrait_4", kBody: "action_4", kPort: "portrait_3",
                      t: "\"You weren't standing before twelve engineers while Picard called you a side dish!\"" }
                  ]
                }
              ]
            },
            {
              id: "b2_w2_zhukov",
              title: "Ask about Captain Gleason & the USS Zhukov",
              isKey: true,
              intro: [
                { s: "krista", body: "idle_5", port: "portrait_1", rBody: "nervous_3", rPort: "portrait_1",
                  t: "\"You wrote Captain Gleason thought you were the finest engineer he ever served with.\"" },
                { s: "barclay", body: "idle_6", port: "portrait_0", kBody: "reactions_2", kPort: "portrait_5",
                  t: "\"Oh, glowing recommendation! Practically *insisted* the Enterprise take me early!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: Gleason's \"Pass the Buck\" File",
                  reqClue: "b2_c_zhukov", isBreakthrough: true, trustDelta: 10, btTitle: "THE ZHUKOV SCAR",
                  lines: [
                    { s: "krista", body: "reactions_2", port: "portrait_5", rBody: "panic_7", rPort: "portrait_5",
                      t: "\"Gleason wrote 'take him immediately, no take-backs.' He used empty flattery to offload you. Picard, Geordi, and Data actually *want* you here, that's why Picard was mortified when he slipped.\"" },
                    { s: "barclay", body: "sincere_0", port: "portrait_6", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"...I always knew deep down. Nobody's ever been embarrassed *for hurting my feelings* before.\"" }
                  ]
                },
                {
                  label: "\"Old scars amplify everything that happens here.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "barclay", body: "panic_7", port: "portrait_5", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"...Yeah. Bruise from the *Zhukov* that never quite faded.\"" }
                  ]
                }
              ]
            },
            {
              id: "b2_w2_picard",
              title: "Picture Picard five minutes after the slip",
              intro: [
                { s: "krista", body: "action_7", port: "portrait_7", rBody: "sincere_2", rPort: "portrait_6", tb: "picard_facepalm",
                  t: "\"Honestly, what do you think Picard was doing in his Ready Room five minutes after saying 'Mr. Broccoli'?\"" },
                { s: "barclay", body: "sincere_3", port: "portrait_6", kBody: "reactions_3", kPort: "portrait_7",
                  t: "\"...Probably burying his face in his hand, ordering double Earl Grey, lecturing himself in French about ethics.\"" }
              ],
              responses: [
                {
                  label: "\"Even Picard is a tired human who says the wrong word sometimes.\"",
                  tag: "Insight", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "barclay", body: "sincere_4", port: "portrait_6", kBody: "reactions_7", kPort: "portrait_7",
                      t: "\"Heh... that actually takes the sting down about eighty percent.\"" }
                  ]
                }
              ]
            }
          ]
        }
      ],
      eval: {
        drivers: [
          { id: "d_true", text: "Deep Imposter Syndrome & Preemptive Rejection Avoidance", requiresBreakthrough: true, correct: true },
          { id: "d_w1", text: "Severe Allergy to Cruciferous Vegetables" },
          { id: "d_w2", text: "Genuine Desire for Deep-Space Relay Solitude" },
          { id: "d_w3", text: "Unresolved Anger Toward Lt. Cmdr. Data" }
        ],
        focuses: [
          { id: "f_true", text: "Separate Old Rejection Scars (Zhukov) from Flagship Belonging", correct: true },
          { id: "f_w1", text: "Approve Immediate Transfer to Relay Station 47" },
          { id: "f_w2", text: "Ban All Botanical References Ship-Wide" }
        ],
        stamps: [
          { id: "APPROVED", label: "APPROVED", cls: "approved" },
          { id: "ONGOING", label: "ONGOING CARE", cls: "ongoing", correct: true },
          { id: "HOLD", label: "HOLD / DENY", cls: "hold" }
        ],
        winHeading: "Exact Clinical Match!",
        winVerdict: "Old Zhukov rejection scars surfaced. One final check-in needed before clearing active duty.",
        winMemos: [
          { from: "Next-Morning Subspace Slip: Lt. Cmdr. Geordi La Forge", text: "Dr. Krista, Reg deleted his Relay Station 47 draft right in front of me! Weirdly, though, Captain Picard tried to hail him twice from the Bridge to apologize, and Reg's commbadge went straight to static both times. One last hurdle. - Geordi" }
        ],
        failHeading: "Chart Rejected: Deeper Read Needed",
        failVerdict: "Look closer at the unsent Relay Station 47 draft and Captain Gleason's sarcastic transfer file.",
        failMemos: [
          { from: "Dr. Krista's Sticky Note", sticky: true, text: "Note to self: Link Reg's \"smooth sailing\" PADD against Data's Broccoli log, Relay Station 47, and Gleason's Zhukov dossier, then stamp ONGOING CARE." }
        ],
        walkoutLines: [
          { s: "barclay", body: "panic_0", port: "portrait_3", kBody: "action_4", kPort: "portrait_3",
            t: "\"I'm hitting SUBMIT on Relay Station 47! Goodbye, Doctor!\"" }
        ]
      }
    },

    // =========================================================================
    // EPISODE 2 - VISIT 3: "The Muted Commbadge" (FINALE)
    // =========================================================================
    {
      num: 3,
      title: "The Muted Commbadge",
      startTrust: 68,
      waitingRoom: [
        "Barclay sits upright, leaning against the backrest, calmly reading an engineering journal.",
        "His gold Starfleet commbadge flashes a tiny silent amber light twice. Barclay quickly taps it off and looks guiltily at the ceiling.",
        "Barclay straightens his uniform tunic, consciously avoiding the Picard tug, and smiles politely."
      ],
      forcedEntryLine: {
        s: "barclay", body: "sincere_7", port: "portrait_6", kBody: "standing_1", kPort: "portrait_7", sfx: "knock",
        t: "*Steady, polite knock.* \"Good morning, Dr. Krista. Ten hundred hours on the dot. Ready for our final check-in?\""
      },
      docs: [
        {
          id: "b3_self",
          tab: "Clearance PADD",
          title: "Barclay's Return-to-Duty Self-Clearance PADD",
          subtitle: "Neat LCARS formatting: almost zero nervous margin notes",
          fields: [
            { id: "b3_holo", label: "Holodeck Discipline", value: "14 consecutive days with zero unauthorized runs. Deleted Program 9 cleanly, verified by Geordi." },
            { id: "b3_emerg", label: "Emergency Contact Update", value: "Lt. Cmdr. Geordi La Forge, Main Engineering (Verified Human Contact)." },
            { id: "b3_hails", label: "Missed Bridge Hails Explanation", value: "Frustrating hardware glitch! My commbadge suffered a freak subspace transceiver micro-fracture right when Captain Picard hailed me, total bad luck!" },
            { id: "b3_troi", label: "Counselor Troi Boundary Check", value: "Smiled and nodded at Counselor Troi in the corridor yesterday without diving into a single Jefferies tube." },
            { id: "b3_box", label: "Duty Clearance Checkbox", value: "[X] FULL FLAGSHIP CLEARANCE GRANTED. EXEMPT FROM DIRECT CAPTAIN HAILS FOR 90 DAYS [typed over discharge line in ID ENG-BARCLAY-09]" }
          ]
        },
        {
          id: "b3_ops",
          tab: "Comms Audit",
          title: "Starfleet Ops & Comms Diagnostic Log",
          subtitle: "Co-Signed by Lt. Cmdr. Data & Lt. Cmdr. Geordi La Forge",
          fields: [
            { id: "b3_inv", label: "Engineering Performance (14-Day)", value: "Barclay traced a ship-wide anti-gravity & glass-resonance anomaly to trace Invidium contamination, saving the Enterprise from warp-field failure." },
            { id: "b3_audit", label: "Comms Telemetry (BADGE-BARCLAY-03)", value: "Hardware 100% healthy, ZERO micro-fractures. Custom 40-line mute script SILENCE_COMMAND_ALPHA.sub was manually coded six minutes after the Broccoli slip, routing all hails from Capt. Picard straight to fake static." },
            { id: "b3_dnote", label: "Data's Footnote", value: "\"Remarkably elegant engineering. It is, however, a blatant violation of Starfleet Open Duty Channel Regulations.\"" }
          ]
        },
        {
          id: "b3_picard",
          tab: "Picard's Note",
          title: "Captain Picard's Ready Room Note & Checklist",
          subtitle: "Sealed Command Envelope: Delivered via Courier",
          fields: [
            { id: "b3_pnote", label: "Note from Capt. Jean-Luc Picard", value: "\"Lt. Barclay's brilliant diagnostic work saved my ship this week. I've tried to hail him for 48 hours to apologize personally for my inexcusable slip and invite him for Earl Grey tea. Please remind him I wish to speak with Lieutenant Barclay.\"" },
            { id: "b3_p104", label: "14-Day Clean Duty Record", value: "CLEARED, zero missed shifts, zero unauthorized holodeck use." },
            { id: "b3_p312", label: "Verified Real-World Support", value: "CLEARED. Lt. Cmdr. Geordi La Forge verified." },
            { id: "b3_p502", label: "Open Duty Channel Requirement", value: "PENDING. Eligible for APPROVED once Barclay deletes the manual mute filter." }
          ]
        }
      ],
      clues: [
        {
          id: "b3_c_mute",
          type: "pair",
          pair: ["b3_hails", "b3_audit"],
          title: "SILENCE_COMMAND_ALPHA Filter",
          desc: "Blames a \"subspace micro-fracture,\" yet telemetry proves his badge is healthy, he coded a 40-line script muting Captain Picard!"
        },
        {
          id: "b3_c_p502",
          type: "pair",
          pair: ["b3_audit", "b3_p502"],
          title: "Duty Channel Violation",
          desc: "Barclay's manual mute script directly blocks Picard's Open Duty Channel clearance requirement, he must unmute before APPROVED."
        },
        {
          id: "b3_c_exempt",
          type: "solo",
          target: "b3_box",
          title: "90-Day Captain Exemption",
          desc: "Typed EXEMPT FROM DIRECT CAPTAIN HAILS FOR 90 DAYS into his own discharge checkbox."
        }
      ],
      warmup: {
        lines: [
          { s: "barclay", body: "sincere_4", port: "portrait_6", kBody: "props_6", kPort: "portrait_7",
            t: "\"Morning! Geordi signed off as my real emergency contact, said it's a big upgrade from a Grecian cloud, and I deleted Program 9 completely. No hidden backup.\"" },
          { s: "krista", body: "idle_3", port: "portrait_7", rBody: "sincere_3", rPort: "portrait_6",
            t: "\"And you casually left out saving the Enterprise from an Invidium contamination failure! Congrats, Reg!\"" },
          { s: "barclay", body: "sincere_5", port: "portrait_6", kBody: "reactions_3", kPort: "portrait_7", tb: "riker_uniform",
            t: "\"When I spoke up in the briefing room, Riker gave me a real approving nod...\"" },
          { s: "barclay", body: "sincere_4", port: "portrait_6", kBody: "idle_7", kPort: "portrait_7", tb: "crusher_uniform",
            t: "\"...Dr. Crusher smiled instead of grabbing a tricorder...\"" },
          { s: "barclay", body: "special_7", port: "portrait_6", kBody: "props_6", kPort: "portrait_7", tb: "worf_uniform",
            t: "\"...and Worf said my catch was *'honorable.'* Best Tuesday of my entire life!\"" }
        ],
        choices: [
          {
            label: "\"You did that as real Reginald Barclay, zero Musketeer armor. How does it feel?\"",
            tag: "Warm", tagKind: "gentle", trustDelta: 10,
            lines: [
              { s: "barclay", body: "sincere_1", port: "portrait_6", kBody: "reactions_7", kPort: "portrait_7",
                t: "\"Terrifying for thirty seconds, then the best rush of my entire life.\"" }
            ]
          },
          {
            label: "\"Saved the ship, nod from Worf... should I check one tiny detail left in your file?\"",
            tag: "Playful", tagKind: "key", trustDelta: 5,
            lines: [
              { s: "barclay", body: "special_4", port: "portrait_2", kBody: "reactions_3", kPort: "portrait_7",
                t: "\"S-suspicious? Everything's spotless! Except, you know, random commbadge static...\"" }
            ]
          }
        ]
      },
      waves: [
        {
          title: "WAVE 1: The World's Most Polite Hardware Glitch",
          sub: "Call out SILENCE_COMMAND_ALPHA before grabbing your stamp",
          cards: [
            {
              id: "b3_w1_mute",
              title: "Ask about the \"subspace hardware glitch\"",
              isKey: true,
              intro: [
                { s: "krista", body: "action_7", port: "portrait_7", rBody: "special_4", rPort: "portrait_2",
                  t: "\"So, talk to me about this mysterious commbadge glitch. Captain Picard hailed you for 48 hours and got pure static?\"" },
                { s: "barclay", body: "nervous_2", port: "portrait_2", kBody: "reactions_5", kPort: "portrait_2",
                  t: "\"Wildest thing! Residual tachyon interference! Geordi, Data, Duffy, crystal clear! Only Picard turns to white noise! Quantum physics is so unpredictable!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: SILENCE_COMMAND_ALPHA Filter",
                  reqClue: "b3_c_mute", isBreakthrough: true, trustDelta: 15, btTitle: "CAPTAIN SPAM FILTER BUSTED",
                  lines: [
                    { s: "krista", body: "action_2", port: "portrait_2", rBody: "special_3", rPort: "portrait_2",
                      t: "\"Data and Geordi audited BADGE-BARCLAY-03. Zero micro-fractures, just a 40-line script called SILENCE_COMMAND_ALPHA.sub routing Captain Picard straight to fake static.\"" },
                    { s: "barclay", body: "special_3", port: "portrait_4", kBody: "reactions_3", kPort: "portrait_7",
                      t: "\"...Data said it was *elegant*? Okay, busted! I coded a Captain-Picard spam filter! Do you know how hard it is to hear 'Picard to Barclay' without bracing for 'Picard to Broccoli, pack your bags'?!\"" },
                    { s: "krista", body: "idle_3", port: "portrait_0", rBody: "sincere_0", rPort: "portrait_6", tb: "picard_tea",
                      t: "\"He sent a sealed note, Reg. He wants to apologize face-to-face for calling you Broccoli, and invite you to his Ready Room for Earl Grey tea.\"" },
                    { s: "barclay", body: "sincere_0", port: "portrait_6", kBody: "reactions_7", kPort: "portrait_7",
                      t: "\"...Earl Grey? He doesn't want to fire me. He wants to apologize to *me*.\"" }
                  ]
                },
                {
                  label: "Present Receipt: Duty Channel Violation",
                  reqClue: "b3_c_p502", isBreakthrough: true, trustDelta: 10, btTitle: "DUTY CHANNEL CLEARED",
                  lines: [
                    { s: "krista", body: "action_0", port: "portrait_4", rBody: "special_4", rPort: "portrait_2",
                      t: "\"Under Starfleet duty channel rules, I can't stamp APPROVED while a mute filter blocks your Captain's hails.\"" },
                    { s: "barclay", body: "special_3", port: "portrait_2", kBody: "idle_7", kPort: "portrait_0", tb: "picard_tea",
                      t: "\"Caught red-handed! I muted him!\". *Krista shows Picard's Earl Grey apology note, and Reg's jaw drops.* \"...Oh.\"" }
                  ]
                },
                {
                  label: "\"Selective quantum physics sounds suspiciously like an anxiety shield.\"",
                  tag: "Dry Wit", tagKind: "key", trustDelta: 5,
                  lines: [
                    { s: "barclay", body: "special_4", port: "portrait_2", kBody: "reactions_3", kPort: "portrait_0",
                      t: "\"Heh... maybe a *tiny* bit of user-assisted signal attenuation...\"" }
                  ]
                }
              ]
            },
            {
              id: "b3_w1_exempt",
              title: "Ask about the 90-day Captain Exemption checkbox",
              intro: [
                { s: "krista", body: "action_3", port: "portrait_2", rBody: "nervous_4", rPort: "portrait_1",
                  t: "\"Quick question on the discharge checkbox on your PADD.\"" },
                { s: "barclay", body: "idle_5", port: "portrait_1", kBody: "reactions_3", kPort: "portrait_7",
                  t: "\"Oh, standard Starfleet boilerplate! Totally routine addendum!\"" }
              ],
              responses: [
                {
                  label: "Present Receipt: 90-Day Captain Exemption",
                  reqClue: "b3_c_exempt", isBreakthrough: true, trustDelta: 10, btTitle: "NO NOTES THROUGH DATA",
                  lines: [
                    { s: "krista", body: "reactions_3", port: "portrait_7", rBody: "special_3", rPort: "portrait_2",
                      t: "\"Did you really think Picard was going to pass you notes through Data for three months?\"" },
                    { s: "barclay", body: "sincere_3", port: "portrait_6", kBody: "reactions_3", kPort: "portrait_7",
                      t: "\"Ninety days sounded *so* peaceful! Okay, cross it out. I'll face the music.\"" }
                  ]
                },
                {
                  label: "\"Starfleet Medical doesn't cover 'no talking to the Captain' notes.\"",
                  tag: "Dry Wit", tagKind: "key", trustDelta: 5,
                  lines: [
                    { s: "barclay", body: "sincere_3", port: "portrait_6", kBody: "idle_7", kPort: "portrait_0",
                      t: "\"Worth a shot, Doctor.\"" }
                  ]
                }
              ]
            },
            {
              id: "b3_w1_troi_pass",
              title: "Ask about passing Counselor Troi in the corridor",
              intro: [
                { s: "krista", body: "idle_3", port: "portrait_0", rBody: "sincere_4", rPort: "portrait_6", tb: "troi_leotard_beckon",
                  t: "\"You passed Counselor Troi in the corridor yesterday without diving into a Jefferies tube. How'd that go?\"" },
                { s: "barclay", body: "sincere_4", port: "portrait_6", kBody: "props_6", kPort: "portrait_7",
                  t: "\"Knees locked for half a second, then I actually *looked* at her. Just Counselor Troi smiling like a real person. She said 'Nice catch on the Invidium,' and I said 'Thank you, Counselor' without squeaking once!\"" }
              ],
              responses: [
                {
                  label: "\"Feels like graduating high school, doesn't it?\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "barclay", body: "sincere_5", port: "portrait_6", kBody: "reactions_7", kPort: "portrait_7",
                      t: "\"Even better, nobody threw broccoli at me!\"" }
                  ]
                }
              ]
            }
          ]
        },
        {
          title: "WAVE 2: Unmuting the Badge",
          sub: "One tap to open Captain Picard's channel and earn discharge",
          cards: [
            {
              id: "b3_w2_unmute",
              title: "\"Unmute the Channel\" (Delete SILENCE_COMMAND_ALPHA)",
              isKey: true,
              intro: [
                { s: "krista", body: "props_7", port: "portrait_0", rBody: "special_4", rPort: "portrait_2",
                  t: "\"Before I pick up my stamp, Reg, look down at your chest. You're one tap away from deleting SILENCE_COMMAND_ALPHA.\"" },
                { s: "barclay", body: "special_5", port: "portrait_0", kBody: "props_6", kPort: "portrait_7", sfx: "commbadge",
                  t: "*Barclay taps a clean three-beat sequence onto his gold combadge. A crisp Starfleet chime chirps.* \"Filter deleted. Channel open.\"" },
                { s: "barclay", body: "special_6", port: "portrait_6", kBody: "idle_7", kPort: "portrait_7",
                  t: "\"...Whoa. Half expected the ceiling to collapse.\"" },
                { s: "barclay", body: "special_7", port: "portrait_6", kBody: "reactions_7", kPort: "portrait_7",
                  t: "\"Anxiety's probably never hitting zero percent. I'll still triple-check transporter buffers. But I don't hate the guy who does that anymore, that's the guy who saved the Enterprise on Tuesday.\"" }
              ],
              responses: [
                {
                  label: "\"That guy is worth showing up as. Go enjoy Earl Grey with the Captain.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "barclay", body: "sincere_7", port: "portrait_6", kBody: "standing_7", kPort: "portrait_7",
                      t: "\"Thank you, Dr. Krista, for giving me a room where I didn't have to pretend to be fearless.\"" }
                  ]
                },
                {
                  label: "\"If the tea tastes weird, it's just bergamot, not a conspiracy.\"",
                  tag: "Dry Wit", tagKind: "key", trustDelta: 10,
                  lines: [
                    { s: "barclay", body: "sincere_5", port: "portrait_6", kBody: "reactions_3", kPort: "portrait_7",
                      t: "\"Heh, noted! Zero accusations on Visit One of our friendship.\"" }
                  ]
                }
              ]
            },
            {
              id: "b3_w2_kayak",
              title: "\"What about Holodeck 3 now?\"",
              intro: [
                { s: "krista", body: "idle_3", port: "portrait_0", rBody: "sincere_2", rPort: "portrait_6",
                  t: "\"Swearing off holodecks forever, or finding a healthier balance?\"" },
                { s: "barclay", body: "sincere_4", port: "portrait_6", kBody: "reactions_3", kPort: "portrait_7",
                  t: "\"Geordi invited me to try a 20th-century kayaking program with Chief O'Brien next week, using a holodeck *with* real people. Safety protocols ON, though. O'Brien keeps dislocating his shoulder.\"" }
              ],
              responses: [
                {
                  label: "\"Now that's healthy moderation.\"",
                  tag: "Warm", tagKind: "gentle", trustDelta: 5,
                  lines: [
                    { s: "barclay", body: "sincere_6", port: "portrait_6", kBody: "idle_7", kPort: "portrait_7",
                      t: "\"Baby steps, right?\"" }
                  ]
                }
              ]
            },
            {
              id: "b3_w2_asparagus",
              title: "\"What will you say to Captain Picard?\"",
              intro: [
                { s: "krista", body: "action_7", port: "portrait_7", rBody: "sincere_4", rPort: "portrait_6",
                  t: "\"When Picard opens that Ready Room door and apologizes, what are you going to say?\"" },
                { s: "barclay", body: "sincere_5", port: "portrait_6", kBody: "reactions_3", kPort: "portrait_7",
                  t: "\"Accept the apology, smile, and maybe tell him I actually prefer asparagus.\"" }
              ],
              responses: [
                {
                  label: "\"Perfect. Ready to stamp APPROVED!\"",
                  tag: "Approve", tagKind: "gentle", trustDelta: 10,
                  lines: [
                    { s: "barclay", body: "special_7", port: "portrait_6", kBody: "action_6", kPort: "portrait_0",
                      t: "\"Make it so, Doctor.\"" }
                  ]
                }
              ]
            }
          ]
        }
      ],
      eval: {
        drivers: [
          { id: "d_true", text: "Transitioning From Avoidance & Shame to Authentic Self-Acceptance", requiresBreakthrough: true, correct: true },
          { id: "d_w1", text: "Chronic Subspace Commbadge Hardware Failure" },
          { id: "d_w2", text: "Complete Permanent Erasure of All Nervousness" },
          { id: "d_w3", text: "Unresolved Rivalry With Ensign Duffy" }
        ],
        focuses: [
          { id: "f_true", text: "Restore Full Flagship Duty + Open Peer & Command Communication", correct: true },
          { id: "f_w1", text: "Approve 90-Day Exemption From Captain Picard Hails" },
          { id: "f_w2", text: "Mandate Permanent Relocation to Relay Station 47" }
        ],
        stamps: [
          { id: "APPROVED", label: "APPROVED", cls: "approved", correct: true },
          { id: "ONGOING", label: "ONGOING CARE", cls: "ongoing" },
          { id: "HOLD", label: "HOLD / DENY", cls: "hold" }
        ],
        isEpisodeFinale: true,
        winHeading: "EPISODE 2 CLEARED: Return to Active Duty!",
        winVerdict: "Lt. Reginald Barclay unmuted the channel, survived Earl Grey with the Captain, and earned his console back.",
        winMemos: [
          { from: "Subspace Slip: Capt. Jean-Luc Picard", text: "Dr. Krista, Lt. Barclay's commbadge miraculously cleared thirty minutes after your session. We shared a splendid pot of Earl Grey in my Ready Room; I apologized for my lapse in decorum, and he responded with remarkable grace, and a surprisingly dry remark about asparagus. The Enterprise is fortunate to have his brilliant mind. -Capt. Jean-Luc Picard" },
          { from: "Follow-Up PADD: Counselor Deanna Troi", text: "Krista, I sensed genuine calm from Reg in Ten Forward today. He sat at an open table with Geordi and Data, laughed out loud twice, and didn't glance at a single potted palm for cover. (P.S. Thank you for getting the Goddess of Empathy deleted.) - Deanna" },
          { from: "Handwritten Note: Lt. Reginald Barclay", text: "Dr. Krista, Unmuted the badge, survived the Ready Room, and Geordi put me on lead diagnostic rotation next week. Turns out a regular human room beats Program 9 every time. - Reg" },
          { from: "Filing Cabinet Unlocked", sticky: true, text: "NEXT EPISODE TEASER: Case File #003, Michael Scott (Dunder Mifflin Scranton), Coming Soon!" }
        ],
        failHeading: "Discharge Held: Check the Duty Channel!",
        failVerdict: "Reg IS ready for APPROVED, just call out SILENCE_COMMAND_ALPHA first so he unmutes Picard's channel.",
        failMemos: [
          { from: "Lt. Cmdr. Geordi La Forge", text: "Hold on, Doc, you either denied Reg after he saved the ship OR cleared him while Captain Picard's channel was still muted! Check Data's comms audit and Picard's duty channel checklist!" },
          { from: "Dr. Krista's Sticky Note", sticky: true, text: "Note to self: Call out SILENCE_COMMAND_ALPHA in Wave 1, unmute the badge in Wave 2, select Authentic Self-Acceptance + Restore Full Flagship Duty, then stamp APPROVED." }
        ],
        walkoutLines: [
          { s: "barclay", body: "panic_0", port: "portrait_3", kBody: "action_4", kPort: "portrait_3",
            t: "\"My badge stays muted forever! Excuse me, I need to crawl back into Jefferies Tube 14-B!\"" }
        ]
      }
    }
  ]
};
