export const WEEK_META = [
  { id:1, title:"Ion Exchange Fundamentals", short:"Fundamentals", accent:"#0F6E56", bg:"#E1F5EE", text:"#085041" },
  { id:2, title:"Resin Chemistry & Types", short:"Resin Chemistry", accent:"#185FA5", bg:"#E6F1FB", text:"#0C447C" },
  { id:3, title:"System Design & Flow", short:"System Design", accent:"#BA7517", bg:"#FAEEDA", text:"#854F0B" },
  { id:4, title:"Applications in Industry", short:"Applications", accent:"#534AB7", bg:"#EEEDFE", text:"#3C3489" },
  { id:5, title:"Product & Company Knowledge", short:"Products", accent:"#993556", bg:"#FBEAF0", text:"#72243E" },
  { id:6, title:"Sales Mastery", short:"Sales Mastery", accent:"#3B6D11", bg:"#EAF3DE", text:"#27500A" },
];

export const DAY_TITLES = {
  "1-1":"Ion Exchange Reactions","1-2":"Ion Exchange Capacity","1-3":"Resin Chemistry",
  "1-4":"Kinetics & Flow","1-5":"Mixed Bed Systems",
  "2-1":"The Four Resin Types","2-2":"Gel vs. Macroporous","2-3":"The DVB Tension",
  "2-4":"Fouling & Lifespan","2-5":"Resin Selection",
  "3-1":"Regeneration Fundamentals","3-2":"Brine Efficiency","3-3":"Flow Through IEx Beds",
  "3-4":"System Sizing","3-5":"Field Scenarios",
  "4-1":"Mixed Bed Deep Dive","4-2":"Boiler Feedwater","4-3":"Specialty Contaminant Removal",
  "4-4":"IEx vs. Alternatives","4-5":"Application Mapping",
  "5-1":"The Aldex Product Catalog","5-2":"Key Customers & Needs","5-3":"Competitive Landscape",
  "5-4":"Product Positioning","5-5":"Week 5 Review",
  "6-1":"Explaining Simply","6-2":"Diagnosing Problems","6-3":"Handling Objections",
  "6-4":"The Full Sales Conversation","6-5":"Review & What's Next",
};

export const LESSONS = {
  "1-1": {
    resources:[
      { type:"primary", title:"Ion Exchange Reactions: A Review", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2011/04/21/ion-exchange-reactions-a-review/" },
      { type:"supplemental", title:"The Basics of IEx and Water Chemistry — Part I", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2007/02/26/basics-ion-exchange-water-chemistry-part/" }
    ],
    prompts:[
      "What are the three driving forces behind ion exchange? (selectivity, mass action, equilibrium)",
      "Why is the softening reaction reversible — and what does that tell you about regeneration?",
      "What is the difference between what a cation resin does vs. what an anion resin does?",
      "What causes hardness leakage in a softener?",
      "How does ion exchange differ from filtration?"
    ],
    salesAngle:"A homeowner asks: \"What exactly does a water softener do to my water?\" Write your 3-sentence answer as if you're standing at their kitchen sink."
  },
  "1-2": {
    resources:[
      { type:"primary", title:"Ion Exchange Capacity and Systems Rating", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2005/11/15/ion-exchange-capacity-systems-rating/" },
      { type:"supplemental", title:"Defining Ion Exchange Capacity", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2011/03/07/defining-ion-exchange-capacity/" }
    ],
    prompts:[
      "What is the difference between total capacity and operating capacity? Why does this gap exist?",
      "What units are used to express capacity? How do they relate to each other?",
      "What two factors most directly affect regeneration frequency?",
      "Why do SAC and SBA resins have salt-splitting capacity but WAC and WBA do not?",
      "What does it mean to 'design to leakage' vs. 'design to capacity'?"
    ],
    salesAngle:"A commercial buyer asks: \"How do I know when my system needs to regenerate — and how do I size it correctly?\" Answer in plain language."
  },
  "1-3": {
    resources:[
      { type:"primary", title:"Ion Exchange Resin Synthesis Reactions", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2017/04/15/ion-exchange-resin-synthesis-reactions/" }
    ],
    prompts:[
      "What two monomers form the polymer backbone of most ion exchange resin?",
      "What is crosslinking (DVB%), and what does a higher percentage mean for performance?",
      "What is the difference between a gel-type resin and a macroporous resin?",
      "Why does structure matter for capacity, kinetics, and fouling resistance?",
      "How is a functional group added to the polymer backbone?"
    ],
    salesAngle:"A technically-minded buyer asks: \"What's actually different between a cheap resin and a quality resin?\" What do you say?"
  },
  "1-4": {
    resources:[
      { type:"primary", title:"Ion-Exchange Softening Kinetics: Max Flow Explained", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2023/04/15/ion-exchange-options-for-nitrate-reduction-2/" }
    ],
    prompts:[
      "What is the Nernst layer, and why is it the bottleneck in the ion exchange reaction?",
      "How does water temperature affect softening capacity? What happens below 40°F?",
      "What does bed depth have to do with contact time?",
      "What does 'kinetics' mean in plain language for a customer?",
      "What five factors improve kinetics?"
    ],
    salesAngle:"A customer complains: \"My softener worked great in summer but it's struggling now in winter.\" What's going on, and how do you explain it without losing them?"
  },
  "1-5": {
    resources:[
      { type:"primary", title:"Mixed Bed Ion Exchange Systems Produce Cost Savings", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2023/02/15/mixed-bed-ion-exchange-systems-produce-cost-savings/" }
    ],
    prompts:[
      "What two resin types are combined in a mixed bed, and what does that produce?",
      "Why is mixed bed water higher purity than single-bed DI water?",
      "Who uses mixed bed systems, and why?",
      "What is the key operational challenge vs. single-bed systems?",
      "Write one question you still have — this is your Week 4 anchor question."
    ],
    salesAngle:"A prospect says: \"We use a two-bed DI system. Someone told us to look at mixed bed. What's the difference?\" Keep your answer brief — you're planting the seed."
  }
,"2-1": {
    resources:[
      { type:"primary", title:"Ion Exchange Reactions: A Review", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2011/04/21/ion-exchange-reactions-a-review/" },
      { type:"supplemental", title:"The Chemistry of Ion Exchange Reactions", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2017/02/15/chemistry-ion-exchange/" }
    ],
    prompts:[
      "Draw a 2x2 grid: Strong/Weak on one axis, Cation/Anion on the other. Fill in each cell with name, regenerant, and typical application.",
      "What does 'salt-splitting capacity' mean, and which two resin types have it?",
      "Why can WAC resin achieve higher capacity than SAC for certain applications?",
      "What is the difference between Type I and Type II SBA resin? Which is stronger and what does that affect?",
      "What is 'selectivity' and why does it matter for choosing a resin for a specific contaminant?"
    ],
    salesAngle:"A dealer asks: \"What's the difference between a cation resin and an anion resin, and when would I use each?\" Give a clean 4-sentence answer you could say over the phone."
  },
  "2-2": {
    resources:[
      { type:"primary", title:"Ion Exchange Resin Synthesis Reactions", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2017/04/15/ion-exchange-resin-synthesis-reactions/" }
    ],
    prompts:[
      "What is the structural difference between a gel resin and a macroporous resin? Use the snowball analogy in your own words.",
      "Why do macroporous resins cost more? What do you get for that premium?",
      "In what applications does macroporous structure provide a meaningful advantage over gel?",
      "What is moisture content, and what does it tell you about a resin's structure and capacity?",
      "How does the transport mechanism differ between gel and macro resins?"
    ],
    salesAngle:"A water treatment contractor says: \"I always spec gel resin — it's cheaper and does the job.\" When would you agree, and when would you push back?"
  },
  "2-3": {
    resources:[
      { type:"primary", title:"Ion Exchange: The Role of Cross-Linking and Aging", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2017/05/15/ion-exchange-role-cross-linking-aging/" }
    ],
    prompts:[
      "What does DVB% control in a resin bead? Use the 'neighborhood' analogy in your own words.",
      "What happens to kinetics, capacity, chlorine resistance, and moisture content as DVB% increases from 6% to 8% to 16%?",
      "Why is there a real tension between higher crosslinking (durability) and lower crosslinking (kinetics)?",
      "Why does this topic matter specifically for Aldex? Think about the DVB tension between production and sales.",
      "What is 'oxidation' in the context of resin degradation, and what causes it?"
    ],
    salesAngle:"Aldex offers resins at different crosslink levels. A customer asks: \"Why would I ever want a lower crosslinked resin if the higher one lasts longer?\" How do you answer?"
  },
  "2-4": {
    resources:[
      { type:"primary", title:"Ion Exchange: The Role of Cross-Linking and Aging", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2017/05/15/ion-exchange-role-cross-linking-aging/" },
      { type:"supplemental", title:"Ion Exchange Capacity and Systems Rating", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2005/11/15/ion-exchange-capacity-systems-rating/" }
    ],
    prompts:[
      "What are the four main types of fouling for SAC resin? What causes each?",
      "What are the main fouling mechanisms for SBA resin, and why is SBA more susceptible to organic fouling?",
      "What is 'kinetic impairment' — how does it differ from capacity loss?",
      "What are the signs in the field that a resin bed is fouled vs. simply exhausted?",
      "What is the typical useful lifespan of a well-maintained SAC resin in residential service? What shortens it?"
    ],
    salesAngle:"A customer calls frustrated: \"My softener's capacity keeps dropping even after regeneration.\" Walk through your diagnostic questions. What are you trying to rule out?"
  },
  "2-5": {
    resources:[],
    prompts:[
      "For a residential softener on municipal chlorinated water — which resin type and structure do you specify and why?",
      "For an industrial softener on well water with high iron — what changes about your recommendation?",
      "For a dealkalizer for a small boiler system — what resin type and why?",
      "For a high-purity DI system for a pharmaceutical customer — what combination do you recommend?",
      "Write a one-paragraph 'resin quality explainer' for a customer who has never thought about resin before and is being sold on price."
    ],
    salesAngle:"You're walking a new dealer through why they should spec Aldex C800 over a cheaper generic SAC. What three technical points do you lead with, and what customer outcome does each connect to?"
  },
  "3-1": {
    resources:[
      { type:"primary", title:"Improving Softening Efficiency from the Bottom Up", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2010/08/16/improving-softening-efficiency-bottom-introduction/" }
    ],
    prompts:[
      "What is co-flow regeneration and what is counterflow? Draw a simple diagram of each.",
      "Why does counterflow produce better leakage performance? What is the 'polishing zone'?",
      "What is the 'perfect score' for brine efficiency (grains/lb of salt), and what do most real-world systems achieve?",
      "What are the two key operational risks of counterflow if not set up correctly?",
      "How does counterflow regeneration connect to Aldex's commercial sales story?"
    ],
    salesAngle:"A facilities manager says: \"We're spending a fortune on salt and our softener regenerates constantly.\" What questions do you ask, and what does counterflow have to do with it?"
  },
  "3-2": {
    resources:[
      { type:"primary", title:"Factors Affecting the Brine Efficiency of Softeners — Quest for Perfection", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2002/02/14/factors-affecting-brine-efficiency-softeners-quest-perfection/" }
    ],
    prompts:[
      "What is the relationship between salt dose (lbs/ft³) and capacity (grains/ft³)? Why is this not linear?",
      "What does the capacity vs. regenerant curve look like, and what is the practical implication for sizing?",
      "What happens to brine efficiency when a softener has excess head space? Why?",
      "How can brine efficiency drop 25–30% if a softener isn't assembled carefully?",
      "What is the practical business case for a high-efficiency softener vs. a standard unit? Put it in dollar terms conceptually."
    ],
    salesAngle:"A customer is choosing between a standard and high-efficiency softener controller. The high-efficiency one costs more upfront. How do you frame the ROI conversation?"
  },
  "3-3": {
    resources:[
      { type:"primary", title:"Hydrodynamic Design Part 8: Flow Through Ion Exchange Beds", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2013/08/06/hydrodynamic-design-part-8-flow-ion-exchange-beds/" }
    ],
    prompts:[
      "What is the acceptable service flow rate range for a softener in gpm/ft³ and gpm/ft²?",
      "What is the acceptable regeneration flow rate range for a softener?",
      "Why is cycle time the real constraint on flow rate for industrial softeners, not kinetics?",
      "Why does Michaud recommend a 10% engineering factor on softener sizing, and what events justify it?",
      "What flow rate does Michaud recommend for anion systems and why is it more conservative than for softeners?"
    ],
    salesAngle:"An engineer asks: \"What flow rate should I design this commercial softener for?\" Walk through the sizing logic out loud — what information do you need, and what numbers are you working toward?"
  },
  "3-4": {
    resources:[
      { type:"primary", title:"Ion Exchange Capacity and Systems Rating", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2005/11/15/ion-exchange-capacity-systems-rating/" }
    ],
    prompts:[
      "Walk through a simple softener sizing exercise: given hardness, flow rate, and desired run time, how do you calculate required resin volume?",
      "What is the difference between 'book capacity' and 'operating capacity' in a real sizing calculation?",
      "What factors would cause you to add a safety margin to your sizing, and how much is typical?",
      "How does water TDS affect capacity? Why does high-TDS water reduce a resin's effective capacity?",
      "What is the regeneration ratio, and how does it affect your design?"
    ],
    salesAngle:"A potential commercial customer tells you their softener 'keeps running out' and needs to regenerate twice a day. How do you diagnose whether this is a sizing problem, a resin quality problem, or a regeneration efficiency problem?"
  },
  "3-5": {
    resources:[],
    prompts:[
      "Scenario A: A small hotel (50 rooms), 20 gpg hardness, no regeneration during peak hours. What do you need to know and what would a reasonable system look like?",
      "Scenario B: Industrial boiler system, softener failing quality checks, co-flow regeneration, very high salt dose. What's going on and what do you recommend?",
      "Scenario C: Residential upsell from standard to high-efficiency softener. Customer uses two bags of salt a month. How do you build the efficiency case?",
      "Pick the hardest scenario. Write how you'd open the conversation and what three questions you'd ask first.",
      "What is one sizing or design principle from this week you'll use immediately in a real customer conversation?"
    ],
    salesAngle:"Pick the scenario above that feels hardest. Write out how you'd open the conversation, what three questions you'd ask first, and how you'd frame your recommendation."
  },
  "4-1": {
    resources:[
      { type:"primary", title:"Mixed Bed Ion Exchange Systems Produce Cost Savings", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2023/02/15/mixed-bed-ion-exchange-systems-produce-cost-savings/" }
    ],
    prompts:[
      "How does a mixed bed system achieve higher purity than a two-bed (SAC + SBA) system? What's the chemistry behind it?",
      "What is the key operational challenge of mixed bed that doesn't exist with single-bed systems?",
      "What industries use mixed bed systems and why? What water quality spec drives the need?",
      "What does 'cost savings' mean in the context of mixed bed — compared to what alternative?",
      "Return to your Week 1 Day 5 anchor question. Does this article answer it?"
    ],
    salesAngle:"A prospect currently using a two-bed DI system asks: \"Is mixed bed actually worth it for us?\" How do you qualify whether it's a fit? What's your first question?"
  },
  "4-2": {
    resources:[
      { type:"primary", title:"Water Softening — Yesterday, Today and Tomorrow", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2003/08/12/water-softening-yesterday-today-tomorrow/" }
    ],
    prompts:[
      "What water quality problems does scale formation cause in a boiler, and why is ion exchange the preferred prevention method?",
      "What is the history of ion exchange — who commercialized it and when? Why does this matter for credibility in sales?",
      "What drove the evolution from zeolite softeners to modern styrene-DVB resins?",
      "What does 'dealkalization' mean in the context of boiler feedwater, and why is it paired with softening?",
      "What is the typical water quality spec for low-pressure vs. high-pressure boiler feedwater?"
    ],
    salesAngle:"A facilities manager says: \"We're getting scale in our steam lines and I don't know why — we have a softener.\" What diagnostic questions do you ask?"
  },
  "4-3": {
    resources:[
      { type:"primary", title:"Ion Exchange Options for Nitrate Reduction", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2023/03/15/ion-exchange-options-for-nitrate-reduction/" },
      { type:"supplemental", title:"Pretreating for Optimal Arsenic Reduction", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2015/12/16/pretreating-for-optimal-arsenic-reduction/" }
    ],
    prompts:[
      "What are the two classes of nitrate-removal resin and when would you use each?",
      "What is the 'dumping' risk with anion exchange for nitrates, and under what conditions does it occur?",
      "Why is arsenic removal more complicated than softening? What are the two forms of arsenic and why does speciation matter?",
      "How does pH affect arsenic removal efficiency, and how can a dealkalizer be used as a pretreatment step?",
      "Aldex connection: CR26 is Aldex's arsenic removal media. How does the pretreatment logic apply to a CR26 installation? What flow rate failure patterns have you observed?"
    ],
    salesAngle:"A water treatment dealer says: \"I have a customer on a well with arsenic at 18 ppb and the MCL is 10 ppb. Where do I start?\" Walk through your recommendation logic."
  },
  "4-4": {
    resources:[
      { type:"primary", title:"Ion Exchange Reactions: A Review", author:"C.F. 'Chubb' Michaud", url:"https://wcponline.com/2011/04/21/ion-exchange-reactions-a-review/" }
    ],
    prompts:[
      "What are the four main water treatment technologies that remove dissolved salts? What is the key differentiator of ion exchange vs. the others?",
      "In what scenarios would RO be preferred over ion exchange? When would ion exchange win?",
      "What is EDI (electro-deionization), and when is it typically used alongside ion exchange?",
      "What is the key commercial advantage of ion exchange in terms of waste water, footprint, and flexibility?",
      "How would you position ion exchange vs. RO to a customer asking: 'Can't I just use a reverse osmosis system instead?'"
    ],
    salesAngle:"An industrial buyer says: \"We're considering an RO system instead of ion exchange for our boiler feedwater. Why should we stick with IX?\" Build the strongest case you can."
  },
  "4-5": {
    resources:[],
    prompts:[
      "Residential softening (municipal water): customer problem, typical solution, resin type, sales entry question.",
      "Residential softening (well water with iron): what changes about your recommendation vs. municipal?",
      "Commercial/industrial softening (boiler protection): customer problem, solution, resin type, entry question.",
      "Specialty removal (nitrate or arsenic on a residential well): key risks, resin type, critical install considerations.",
      "High-purity water (pharmaceutical, electronics, or food/beverage): what spec drives the need, what system, what resin combination?"
    ],
    salesAngle:"Without looking at your notes, describe each of the five application categories out loud in 30 seconds each. Record yourself if possible. This is rehearsal for real conversations."
  },
  "5-1": {
    resources:[],
    prompts:[
      "List the full Aldex product catalog: C800 variants, LS-series, anion/mixed bed products, CR26, AC Polymers line. For each: resin type, DVB%, key application, differentiating spec.",
      "Where does Aldex compete on standard SAC resin vs. premium/specialty products? What's the mix?",
      "What is the DVB crosslinking tension between Marc (production) and Jim (sales)? Why does it exist? How does it affect product conversations?",
      "What is Jim Sabzali's diversification thesis? Which product lines does it point toward?",
      "Which Aldex products are most relevant to the five application categories from Week 4 Day 5?"
    ],
    salesAngle:"Pretend you're onboarding a new Aldex salesperson. How do you describe the product line in 2 minutes — what it is, what makes it different, and who buys it?"
  },
  "5-2": {
    resources:[],
    prompts:[
      "For each key customer (Culligan/ZeroWater, AO Smith, EcoWater/Graver, Charger Water/Wade, Astria Pharmaceutical): what they buy, why they buy it, and their biggest likely concern.",
      "Which customers represent volume vs. margin? Which represent Jim's diversification thesis?",
      "What does Astria Pharmaceutical's purchasing pattern tell you about the specialty/pharma market opportunity?",
      "What is CR26 used for at Charger Water? What flow rate issues have been observed and what causes them?",
      "Where do you see the most vulnerability in the current customer base? Where is the growth opportunity?"
    ],
    salesAngle:"Jim asks you: \"If you could open one new account category in the next 12 months, what would it be and why?\" What's your answer, grounded in what you've learned?"
  },
  "5-3": {
    resources:[],
    prompts:[
      "For each major competitor (Purolite, DuPont/Amberlite, Lanxess, ResinTech): market position, apparent strengths, where Aldex could differentiate.",
      "Where is Aldex genuinely strong vs. where does it compete on price? Be honest.",
      "What is the 'commodity trap' in SAC resin sales, and how does moving toward specialty applications help escape it?",
      "What competitive arguments have you heard in the field so far?",
      "Draw a simple competitive positioning map: price on one axis, specialty capability on the other. Where does Aldex sit? Where do you want it to sit?"
    ],
    salesAngle:"A buyer says: \"Purolite is offering me the same specs at a lower price. Make the case for Aldex.\" What do you say?"
  },
  "5-4": {
    resources:[],
    prompts:[
      "For a residential water dealer: 3-sentence product recommendation with rationale.",
      "For a boiler room engineer: 3-sentence product recommendation with rationale.",
      "For a pharmaceutical plant buyer: 3-sentence product recommendation with rationale.",
      "What are the three strongest technical differentiators for Aldex products you can defend in a conversation?",
      "Where does Aldex's Canadian manufacturing origin become an asset? Think supply chain reliability, proximity, regulatory context."
    ],
    salesAngle:"You have a 15-minute introductory call with a new water treatment dealer who's never bought from Aldex. What do you cover, in what order, and what's your close?"
  },
  "5-5": {
    resources:[],
    prompts:[
      "What do I know confidently about Aldex products and positioning?",
      "What do I need to learn more about before I can have a full product conversation?",
      "What is one thing I've observed in the field or heard from Jim that I now understand differently because of weeks 1–4?",
      "Write your personal development agenda for weeks 7+ based on your honest gaps.",
      "What is the single most valuable thing you've learned across all five weeks so far?"
    ],
    salesAngle:"Without notes, give a 2-minute Aldex company and product overview as if speaking to a new prospect who has never heard of Aldex."
  },
  "6-1": {
    resources:[],
    prompts:[
      "Write a 3–4 sentence explanation of ion exchange for a homeowner who has never had a water softener.",
      "Write a 3–4 sentence explanation for a plumber who installs equipment but doesn't design systems.",
      "Write a 3–4 sentence explanation for a facilities manager responsible for a boiler room.",
      "Write a 3–4 sentence explanation for a procurement manager evaluating resin suppliers.",
      "Which explanation was hardest to write? That's your weakest audience — note it and prioritize it."
    ],
    salesAngle:"Pick your weakest audience from above. Say your explanation out loud three times until it sounds natural, not rehearsed."
  },
  "6-2": {
    resources:[],
    prompts:[
      "Symptom: 'My softener regenerates much more often than it used to.' Most likely cause, two diagnostic questions, your recommendation.",
      "Symptom: 'We're still getting scale in our steam lines even though we have a softener.' Diagnosis and recommendation.",
      "Symptom: 'Our DI water quality has been drifting — conductivity keeps climbing.' Diagnosis and recommendation.",
      "Symptom: 'The resin we bought from another supplier is failing after 18 months.' Diagnosis and recommendation.",
      "Symptom: 'Our arsenic removal system worked great for a year and now it's blowing through media.' Diagnosis and recommendation."
    ],
    salesAngle:"Diagnosis is how you earn trust before you earn business. For each symptom above, practice asking the question before giving the answer."
  },
  "6-3": {
    resources:[],
    prompts:[
      "Objection: 'Your resin is more expensive than the competition.' Your 3–4 sentence response.",
      "Objection: 'We've been using the same supplier for 10 years — why change?' Your response.",
      "Objection: 'We don't really understand the difference between resin types.' Your response.",
      "Objection: 'We're thinking about switching to RO instead.' Your response.",
      "Record yourself saying each response out loud. Does it sound natural? Revise until it sounds like a conversation."
    ],
    salesAngle:"Pick your weakest objection response. Rewrite it until you'd be comfortable saying it on a cold call."
  },
  "6-4": {
    resources:[],
    prompts:[
      "Write a complete sales conversation opening for a water treatment dealer you've never spoken to.",
      "Write 4 qualifying questions you'd ask within the first 5 minutes of the call.",
      "Write a technical explanation appropriate to that dealer's level — not too deep, not too shallow.",
      "Write your recommendation with rationale, then your response to one likely objection.",
      "Write your close and proposed next step."
    ],
    salesAngle:"Read your full conversation out loud start to finish. Time it. If it's over 10 minutes, cut it. The goal is a natural 5–7 minute qualifying call."
  },
  "6-5": {
    resources:[],
    prompts:[
      "What can I now explain confidently that I couldn't explain six weeks ago?",
      "Where do I still feel uncertain — what topics need more reps?",
      "What field observation or customer conversation do I now understand differently because of this course?",
      "What should weeks 7–12 cover? You've earned the right to design your own next curriculum.",
      "Write one sentence that captures the most important thing you learned across all six weeks."
    ],
    salesAngle:"You've completed the 6-week sprint. Tell Jim Sabzali in 3 minutes what you've learned and how it's going to show up in your sales conversations."
  }
};

export const QUIZ_W1 = {
  recall:[
    { q:"What are the two main categories of ion exchange resin, and what charge does each type target?", a:"Cation resins target positively charged ions (Ca²⁺, Mg²⁺, Na⁺). Anion resins target negatively charged ions (Cl⁻, SO₄²⁻, HCO₃⁻)." },
    { q:"In a water softener, which ions are removed and which ion is released?", a:"Calcium and magnesium are removed; sodium is released. The resin trades its sodium for the hardness ions." },
    { q:"What does 'exchange capacity' mean? Name the three units used to measure it.", a:"Capacity = quantity of ions a resin can take up per unit volume. Units: Kgr/ft³, meq/ml, eq/L. Relationship: 1 meq/ml = 1 eq/L = 21.87 Kgr/ft³." },
    { q:"What is the difference between total capacity and operating capacity?", a:"Total capacity = absolute number of exchange sites (lab-measured). Operating capacity = usable design capacity — lower because runs must end when leakage reaches an unacceptable level before full exhaustion." },
    { q:"What two monomers make up the polymer backbone of a standard ion exchange resin?", a:"Styrene and divinylbenzene (DVB)." },
    { q:"What is DVB%, and what is the standard level for a gel softening resin?", a:"DVB% = how tightly the polymer matrix is crosslinked. Standard gel softening resin = 8% DVB." },
    { q:"What is the Nernst layer, and why does it slow the reaction?", a:"A thin static zone around each bead where diffusion is up to 10× slower than through the bead itself — the rate-limiting step in ion exchange." },
    { q:"How does water temperature affect softening capacity below 40°F?", a:"Capacity can drop up to 50% due to slower diffusion/kinetics at cold temperatures." },
    { q:"What two resin types are combined in a mixed bed, and what does that produce?", a:"Strong acid cation (SAC) + strong base anion (SBA). Together they produce high-purity deionized water." },
    { q:"What causes hardness leakage in a softener, and what does it signal?", a:"Leakage = resin was not fully regenerated. Residual hardness ions remain and bleed through. Signals insufficient regenerant, poor distribution, or aging resin." }
  ],
  application:[
    { q:"A customer's softener regenerates more frequently than before, though usage hasn't changed. Name two possible causes and one diagnostic question for each.", a:"1) Resin fouling — ask 'Has source water quality changed, especially iron levels?' 2) Chlorine degradation — ask 'How old is the resin and is the source water chlorinated?'" },
    { q:"A prospect says 'All softener resins are basically the same.' How do you respond using resin structure and capacity concepts?", a:"Highlight DVB crosslinking (durability/kinetics), functional group density (capacity), and bead uniformity (flow/leakage performance). These are engineered materials with measurable differences." },
    { q:"A plumber calls in January: a newly installed softener isn't working right. It tested fine in October. What's the explanation?", a:"Cold water slows kinetics significantly. Below 40°F capacity drops 50%. Not a defect — physics. The system may need resizing or slower flow rate for winter." },
    { q:"A small brewery uses a basic softener and needs consistent water quality. What question from Day 5 helps you determine if mixed bed is worth discussing?", a:"Ask about their water quality spec — specifically conductivity or purity requirements. The question opens the diagnostic conversation." },
    { q:"Write a 4–5 sentence softener explanation for a homeowner — how it works, run time, and regeneration.", a:"A softener replaces calcium and magnesium (which cause scale) with sodium, using a tank of resin beads. Hardness ions stick to the resin; sodium releases into the water. Over time the resin fills up — after treating hundreds to thousands of gallons depending on hardness. Regeneration flushes the resin with salt water, knocking hardness off and recharging with sodium. Then it's ready to go again." },
    { q:"A commercial prospect asks why they should pay more for quality resin when 'any SAC resin does the same job.' Give three points.", a:"1) Operating capacity — quality resin runs longer between regenerations, saving salt and water. 2) Longevity — better crosslinking means the resin lasts years longer. 3) Leakage performance — quality resin holds tighter specs, which matters for downstream processes." }
  ]
};

export const QUIZ_W2 = {
  recall:[
    { q:"Name the four basic types of ion exchange resin and state which charge (cation or anion) and which strength (strong or weak) each represents.", a:"SAC = strong acid cation. WAC = weak acid cation. SBA = strong base anion. WBA = weak base anion." },
    { q:"What regenerant is used for each resin type — SAC, WAC, SBA, WBA?", a:"SAC = sodium chloride (salt). WAC = acid (HCl or H₂SO₄). SBA = caustic soda (NaOH) or salt for Cl-form. WBA = caustic soda or ammonia." },
    { q:"What is 'salt-splitting capacity' and which two resin types possess it?", a:"The ability to split a neutral salt and exchange ions — essential for full deionization and softening. Only SAC and SBA possess it." },
    { q:"What is the structural difference between a gel resin and a macroporous resin?", a:"Gel resins are transparent, have no distinct pores — ions diffuse through the polymer matrix. Macroporous resins are opaque with distinct continuous channels that allow water to flow through, giving access to the interior." },
    { q:"What is DVB%, and what does a higher percentage mean for kinetics, chlorine resistance, and capacity?", a:"DVB% = degree of crosslinking. Higher DVB = tighter structure, slower kinetics, better chlorine resistance, slightly higher total capacity but harder for ions to diffuse in and out." },
    { q:"What is the standard DVB% for a residential softening gel resin, and what happens if you drop to 6%?", a:"Standard = 8% DVB. At 6%: excellent kinetics in cold water, easier iron removal, but poor oxidation resistance — chlorine will degrade the resin faster." },
    { q:"Name three common foulants for SAC cation resin.", a:"Iron, barium, aluminum. These occupy exchange sites and are difficult to regenerate off without special treatment." },
    { q:"Why are SBA anion resins more susceptible to organic fouling than SAC resins?", a:"SBA resins are good organic scavengers — large organic molecules (like tannins) are attracted to the anion resin and elute very slowly, gradually blocking exchange sites." },
    { q:"What is 'kinetic impairment' and how does it differ from a loss of total resin capacity?", a:"Kinetic impairment = the resin still has exchange sites but ions can't reach them fast enough because a coating (oil, fouling) slows diffusion. Total capacity is unchanged; rate is reduced. Different from capacity loss where sites are permanently blocked." },
    { q:"What is the moisture content range of a typical SAC gel resin, and what does higher moisture indicate?", a:"Typically 45–55%. Higher moisture = lower crosslinking = more open structure = better kinetics but less oxidation resistance." }
  ],
  application:[
    { q:"A customer on municipal water (chlorinated, moderate hardness, no iron) is choosing between 6% and 8% DVB SAC resin. Which do you recommend and why?", a:"8% DVB. Municipal water is chlorinated, so oxidation resistance matters more than cold-water kinetics. The 6% will degrade faster in chlorinated supply." },
    { q:"A food processing plant needs softened water for a boiler but their source water has significant organic content from a surface water supply. What resin type and structure do you recommend?", a:"Macroporous SAC resin. The large pore structure resists organic fouling better than gel resin, and the distinct channels allow more aggressive chemical cleaning when needed." },
    { q:"A dealer reports a customer's softener is exhausting faster every month even though nothing has changed. What fouling-related diagnoses would you consider?", a:"Iron fouling (ask about iron in source water), barium precipitation (ask about water hardness composition), chlorine oxidation degrading the resin (ask about source water type and resin age), or organic fouling if surface water is involved." },
    { q:"Explain the DVB crosslinking tradeoff in terms a non-technical purchasing manager would understand. You have 60 seconds.", a:"Think of it like the weave of a fabric. Tighter weave = more durable, holds up better to chemicals, lasts longer. Looser weave = softer, more flexible, works faster in cold conditions. We choose the weave based on your water — chlorinated city water needs tight weave; cold well water might need looser." },
    { q:"A competitor is pitching a generic SAC resin at 20% lower cost. Your customer asks: 'What am I actually paying for with Aldex?' Build your response using three technical points.", a:"1) Crosslink consistency — Aldex controls DVB% precisely, which means predictable capacity and lifespan. 2) Bead uniformity — irregular beads cause channeling, reducing capacity and increasing leakage. 3) Functional group density — higher quality resin has more exchange sites per unit volume, meaning longer runs between regenerations." }
  ]
};

export const QUIZ_W3 = {
  recall:[
    { q:"What is the difference between co-flow and counterflow regeneration? Which produces lower leakage and why?", a:"Co-flow: service and regeneration both flow downward. Counterflow: regeneration flows opposite to service (usually upflow). Counterflow produces lower leakage because the freshest brine contacts the bottom of the bed last — creating a highly regenerated polishing zone that the treated water passes through last." },
    { q:"What is the 'polishing zone' in a counterflow regenerated softener and why does it matter?", a:"The bottom of the bed, which sees fresh brine last in counterflow. It ends up highly regenerated and removes final traces of hardness from the treated water — dramatically reducing leakage vs. co-flow." },
    { q:"What is the WQA 'high efficiency' standard for brine efficiency, and what do most standard softeners actually achieve?", a:"WQA high efficiency = 4,000 grains/lb of salt. Most standard softeners operate at around 2,500 grains/lb due to excess salt use." },
    { q:"What is the acceptable service flow rate range for a softener in gpm/ft³?", a:"1 to 3 gpm/ft³ for industrial softeners. Residential can go higher (up to 10–15 gpm/ft³) but cycle time shortens." },
    { q:"What is Michaud's recommended engineering safety factor for softener sizing, and what events does it account for?", a:"10% downgrade on design capacity. Accounts for: resin loss from oxidation/backwash, hardness spikes, iron fouling reducing capacity, and cold water kinetic losses in winter." },
    { q:"How does water TDS affect the operating capacity of a resin system?", a:"Higher TDS = more competing ions = lower effective capacity for the target ions. High sodium in the feed competes with hardness removal, reducing operating capacity vs. book capacity." },
    { q:"Why is the flow rate recommendation for anion systems more conservative than for softeners?", a:"Anion systems often treat dangerous contaminants with MCLs in the ppb range — failure has serious health consequences. Lower flow (2–3 gpm/ft³) ensures adequate contact time and conservative cycle design." },
    { q:"What two things does counterflow regeneration save vs. co-flow, and how?", a:"Saves salt (less brine needed because the polishing zone uses brine more efficiently) and saves water (less regeneration frequency due to higher capacity per regeneration)." }
  ],
  application:[
    { q:"A commercial customer's softener is producing 2,500 grains/lb salt efficiency. The WQA benchmark is 4,000 grains/lb. What are two likely causes and what would you investigate?", a:"1) Co-flow regeneration — ask about regeneration direction and consider converting to counterflow. 2) Excess salt dose — check the salt setting vs. resin volume. Many systems are over-salted by default, which paradoxically reduces efficiency on the curve." },
    { q:"You're sizing an industrial softener for 150 gpm peak flow, 25 gpg hardness, and a 12-hour cycle. Walk through the calculation logic.", a:"Grains to remove per cycle = 150 gpm × 60 min × 12 hrs × 25 gpg = 2,700,000 grains. At ~25,000 grains operating capacity per ft³, you need ~108 ft³. Add 10% safety factor = ~120 ft³. Then check flow rate: 150 gpm ÷ 120 ft³ = 1.25 gpm/ft³ — within the 1–3 gpm/ft³ range. Good design." },
    { q:"A dealer says: 'I just go with co-flow because counterflow is too complicated.' What are the real tradeoffs, and when would you insist on counterflow?", a:"Co-flow is simpler to set up but uses 30–40% more salt and produces higher leakage. For residential, co-flow is often acceptable. For commercial/industrial accounts where salt cost is significant or leakage specs are tight, counterflow is worth the setup complexity — insist on it." },
    { q:"A customer's new commercial softener is producing hard water 8 hours into a 16-hour cycle. List four possible causes in order of how you'd investigate.", a:"1) Undersized system — check sizing math vs. actual flow and hardness. 2) Resin fouling reducing capacity — check source water for iron or organics. 3) Poor brine distribution — check regeneration flow rate and distribution system. 4) Resin degradation — ask about resin age and source water chlorination." }
  ]
};

export const QUIZ_W4 = {
  recall:[
    { q:"Why does a mixed bed system produce higher purity water than a two-bed SAC + SBA system?", a:"In a mixed bed, cation and anion resin beads are intimately mixed, creating thousands of micro-deionization stages in series. Each exchange is immediately followed by the opposite exchange, driving the reaction to near completion. Two-bed systems have only one stage each." },
    { q:"What is dealkalization, and why is it often paired with softening in boiler feedwater applications?", a:"Dealkalization removes bicarbonate and carbonate alkalinity using a strong base anion resin in Cl form regenerated with salt. Paired with softening because alkalinity in boiler feedwater converts to CO₂ in steam, which dissolves in condensate and causes corrosion." },
    { q:"What are the two forms of arsenic in water, and which is easier to remove by ion exchange?", a:"As+5 (arsenate, oxidized form) and As+3 (arsenite, reduced form). As+5 is much easier to remove — it carries a negative charge and is selective on anion resins. As+3 is neutral and very difficult to remove without first oxidizing to As+5." },
    { q:"What is 'dumping' in the context of nitrate removal, and what conditions cause it?", a:"When a nitrate-loaded anion resin encounters high sulfate water near exhaustion, sulfate (which has higher selectivity) displaces nitrate — releasing a concentrated slug of nitrate into the product water at levels far above the feed. Caused by high sulfate water + running the resin too close to exhaustion." },
    { q:"What is the MCL for arsenic in US drinking water?", a:"10 ppb (micrograms per liter), reduced from 50 ppb in 2006." },
    { q:"Name two ways ion exchange has a practical operational advantage over RO in industrial applications.", a:"Any two of: lower water waste (2–3% vs. 20–30% for RO), can be started/stopped/ramped instantly, selective removal (can target specific ions while leaving others), smaller footprint for high flow rates, no pressure pump energy cost for low-TDS feeds." },
    { q:"What is EDI, and when is it used in combination with ion exchange?", a:"Electro-deionization — uses electrical current across ion exchange membranes to continuously regenerate resin without chemicals. Used after a primary RO or IX system as a final polishing step for ultrapure water production." },
    { q:"What does pH have to do with arsenic removal performance?", a:"At high pH (above ~8), arsenic exists more as As+3 and silica levels interfere with adsorption media. Lowering pH (using a dealkalizer) to ~7 or below improves As+5 removal efficiency significantly and extends media life." }
  ],
  application:[
    { q:"A municipality has a well with 14 ppb arsenic and pH 8.6. A dealer asks for your recommendation. Walk through the pretreatment logic.", a:"1) Speciate the arsenic — confirm it's mostly As+5 (oxidized). 2) Address the high pH — install a SBA dealkalizer to drop pH from 8.6 to ~7, which improves adsorption and removes the silica interference. 3) Then run through arsenic adsorption media (like CR26). This approach dramatically extends media life vs. running the adsorber on high-pH water directly." },
    { q:"A pharmaceutical company needs ultrapure water and is asking about mixed bed vs. their current two-bed DI system. What information do you need and what is your recommendation framework?", a:"Ask for their water quality spec (conductivity target in µS/cm or MΩ·cm). If they need <0.1 µS/cm (>10 MΩ·cm), mixed bed is likely required. Also ask about flow rate and regeneration frequency tolerance — mixed bed is harder to regenerate and may need external regeneration service. Frame it as: two-bed gets you to ~1 µS/cm; mixed bed polishing gets you to pharmaceutical grade." },
    { q:"A homeowner on well water has both hardness and nitrates. Can a single resin system address both? What are the risks?", a:"A standard softener will partially remove nitrates (anion selectivity is low but non-zero) but won't reliably meet MCL compliance. A dedicated nitrate-selective anion resin won't soften. The risk of a combined approach is dumping — if hardness competes with nitrate removal near exhaustion, nitrate can spike. Best practice: separate systems or a carefully designed two-bed system with proper cycle management." },
    { q:"A boiler room engineer says: 'We softened the water but we're still getting scale.' What questions do you ask and what additional treatment might be needed?", a:"Ask: What's the softener leakage level — is it actually producing soft water? What is the alkalinity of the feedwater — even soft water with high alkalinity forms carbonate scale. Is the softener sized correctly for the boiler demand? Additional treatment: dealkalization to remove bicarbonate/carbonate, or feed a scale inhibitor to the boiler. For high-pressure boilers, full deionization may be required." },
    { q:"Build a 60-second pitch for ion exchange vs. RO for an industrial customer evaluating both.", a:"Ion exchange is proven, flexible, and wastes almost no water — 2–3% vs. 20–30% for RO. You can start it, stop it, and ramp it up instantly, which matters for variable industrial demand. And unlike RO, IX can be selective — removing only the ions causing your problem while leaving beneficial minerals in place. For your application specifically, [insert application], IX gives you better economics at this flow rate and water quality. RO makes more sense when you need very high TDS reduction or can't use salt — that's not your situation here." }
  ]
};

export const QUIZ_W5 = {
  recall:[
    { q:"Without looking at notes, describe the Aldex C800 product: resin type, DVB%, typical application, key performance spec.", a:"Self-assessed against your own product knowledge. C800 is Aldex's flagship SAC gel resin for residential and light commercial softening." },
    { q:"What is CR26, and what are the two most important things a dealer needs to know about installation?", a:"CR26 is Aldex's arsenic removal media. Key installation factors: (1) flow rate must stay within spec — too high causes channeling and breakthrough, (2) pretreatment for high pH or As+3 may be required for adequate performance." },
    { q:"Name three Aldex customers and state what each primarily buys and their main concern.", a:"Self-assessed. Examples: Culligan/ZeroWater — SAC resin, consistent quality and supply. Charger Water/Wade — CR26, field performance reliability. Astria Pharmaceutical — specialty/high-purity resins, regulatory compliance." },
    { q:"What is Jim Sabzali's diversification argument, and which product category does it center on?", a:"Moving away from commodity SAC resin toward specialty applications — pharmaceutical, industrial process, specialty contaminant removal — where margins are better and competition is less price-driven." },
    { q:"A competitor pitches standard SAC resin to one of your customers. What three technical comparison points do you make?", a:"Self-assessed — draw from DVB% consistency, bead uniformity, functional group density, manufacturing QC standards, and any Aldex-specific performance data you have." },
    { q:"How does the DVB tension between Marc and Jim show up in a customer conversation, and how do you navigate it?", a:"Self-assessed. The tension: production prefers higher DVB for durability/consistency; sales (Jim) wants flexibility to offer lower DVB for cold-water kinetics applications. Navigate by knowing which spec is right for the customer's water and use case, and being transparent about the tradeoff." },
    { q:"What makes pharmaceutical-grade water requirements different from industrial softening?", a:"Pharma requires ultra-low conductivity (often <0.1 µS/cm), USP/EP compliance, documented resin extractables testing, and often FDA-auditable supply chains. Mixed bed or multi-stage DI required vs. simple softening." }
  ],
  application:[
    { q:"You have a 15-minute intro call with a new water treatment dealer who has never bought from Aldex. What do you cover and what's your close?", a:"Self-assessed. Framework: (1) qualify their volume and application mix — residential, commercial, specialty? (2) identify their current supplier pain point — price, lead time, quality consistency? (3) position Aldex's relevant strength against that pain point. (4) Close: propose a trial order on their highest-volume SKU with a performance guarantee or sample." },
    { q:"Jim asks: 'If you could open one new account category in the next 12 months, what would it be and why?' What's your answer?", a:"Self-assessed. A strong answer connects a specific application (pharmaceutical, food/beverage, nuclear/power) to Aldex's existing product strengths, a clear customer pain point, and a realistic path to the first order." },
    { q:"A buyer says: 'Purolite is offering me the same specs at a lower price. Make the case for Aldex.' What do you say?", a:"Self-assessed. Strong points: Canadian manufacturing = shorter lead times for North American customers, supply chain reliability, relationship access to technical support, any Aldex-specific performance advantages. Avoid purely defensive pricing conversations — redirect to total cost of ownership." }
  ]
};

export const QUIZ_W6 = {
  recall:[
    { q:"What three principles drive ion exchange? (Week 1)", a:"Ion selectivity, mass action, and system equilibrium." },
    { q:"What is the difference between total capacity and operating capacity, and which do you design around? (Week 1–2)", a:"Total = all exchange sites (lab). Operating = usable capacity before leakage becomes unacceptable. Design around operating capacity." },
    { q:"What is DVB% and what is the tradeoff between higher and lower crosslinking? (Week 2)", a:"DVB% = crosslink density. Higher = more durable, chlorine resistant, slower kinetics. Lower = faster kinetics especially in cold water, less oxidation resistance." },
    { q:"What is counterflow regeneration and why does it produce better efficiency than co-flow? (Week 3)", a:"Regenerant flows opposite to service direction, creating a highly regenerated polishing zone at the outlet end of the bed. Produces lower leakage and uses less salt than co-flow." },
    { q:"Name four major application categories for ion exchange and which resin type(s) serve each. (Week 4)", a:"Residential softening (SAC), boiler feedwater (SAC + dealkalizer SBA), specialty contaminant removal (selective anion or adsorption media), high-purity DI (SAC + SBA, mixed bed for polishing)." },
    { q:"What is the MCL for arsenic, and why does pH matter for arsenic removal? (Week 4)", a:"MCL = 10 ppb. High pH promotes As+3 (hard to remove) and silica interference. Lowering pH to ~7 via dealkalizer improves As+5 removal and extends media life." },
    { q:"What is the polishing zone in a counterflow softener? (Week 3)", a:"The highly regenerated zone at the bottom of the bed (outlet end) that forms during counterflow regeneration. It removes the last traces of hardness and keeps leakage extremely low." },
    { q:"What are three ways a resin's capacity can decline over time? (Week 2)", a:"Any three of: oxidative degradation from chlorine, iron/barium/aluminum fouling, organic fouling (SBA resins), physical bead breakage from osmotic shock, conversion of strong base to weak base sites (SBA aging)." },
    { q:"Why does mixed bed produce higher purity than two-bed DI? (Week 4)", a:"Intimate mixing of SAC and SBA creates thousands of micro-deionization stages in series, driving exchange reactions to near completion. Two-bed has only one stage each." },
    { q:"What is Jim Sabzali's diversification thesis and which product line does it point toward? (Week 5)", a:"Self-assessed. Moving toward specialty/high-value applications — pharmaceutical, industrial process, specialty contaminant removal — away from commodity SAC resin competition." }
  ],
  application:[
    { q:"A commercial customer's softener is using 40% more salt than manufacturer spec. Walk through your diagnosis from first principles.", a:"Check: (1) Is it co-flow? Counterflow would cut salt 30–40%. (2) Is the salt dose set correctly per resin volume? Many are over-set. (3) Is the resin fouled, reducing capacity per cycle and forcing more frequent regeneration? (4) Has hardness in the source water increased? (5) Is the system correctly sized for current demand?" },
    { q:"A dealer is comparing Aldex C800 to a competitor's SAC resin. Build the complete technical and commercial case for Aldex in under 2 minutes.", a:"Self-assessed. Hit: DVB% consistency and what it means for predictable lifespan, bead uniformity and what it means for leakage performance, Canadian manufacturing and what it means for lead time reliability, and any specific Aldex performance data. Close with total cost of ownership, not unit price." },
    { q:"A pharmaceutical plant manager asks: 'What's the difference between what you sell and what Purolite sells for high-purity applications?' Answer honestly and confidently.", a:"Self-assessed. Honest answer acknowledges Purolite's strong position in pharma. Aldex's angle: specific product strengths, supply chain reliability, technical support accessibility, and any USP/EP compliance documentation available. Don't oversell — build trust by being accurate." }
  ]
};

export const BADGE_DEFS = [
  { id:"first_lesson", label:"First Step", desc:"Complete your first lesson", icon:"★", color:"#0F6E56", bg:"#E1F5EE" },
  { id:"week1_complete", label:"Week 1 Done", desc:"Complete all 5 days", icon:"◆", color:"#185FA5", bg:"#E6F1FB" },
  { id:"quiz_w1", label:"Quiz Cleared", desc:"Complete the Week 1 quiz", icon:"✦", color:"#BA7517", bg:"#FAEEDA" },
  { id:"streak_3", label:"On a Roll", desc:"3-day streak", icon:"▲", color:"#534AB7", bg:"#EEEDFE" },
  { id:"streak_5", label:"Committed", desc:"5-day streak", icon:"●", color:"#993556", bg:"#FBEAF0" },
];