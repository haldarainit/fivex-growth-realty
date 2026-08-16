// Long-form informational content and FAQs shown beneath each property tool.
// Written for FiveX Growth Realty's own micro-markets across Delhi NCR.

export interface ContentBullet {
  title: string;
  body: string;
}

export interface ContentTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ToolContentSection {
  id: string;
  heading: string;
  icon: string;
  paragraphs?: string[];
  bullets?: ContentBullet[];
  table?: ContentTable;
}

export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface ToolContent {
  intro: {
    heading: string;
    paragraphs: string[];
  };
  sections: ToolContentSection[];
  faqs: ToolFaqItem[];
}

export const toolContent: Record<string, ToolContent> = {
  // ─── Buy vs Rent ───────────────────────────────────────────────────────
  'buy-vs-rent-calculator': {
    intro: {
      heading: 'Should You Buy a Home or Continue Renting?',
      paragraphs: [
        'It is the argument every Indian family has at least once. One side says rent is money thrown away. The other side says an EMI locks you into one city, one job and one postcode for twenty years. Both are partly right, and neither settles the question, because the honest answer depends entirely on your numbers — the price of the home, the rent on an equivalent flat, how long you intend to stay, and what your money would earn if it were not sitting in a property.',
        'This calculator settles it the way a financial planner would. Rather than simply adding up rent paid versus EMIs paid, it simulates both lives month by month. In the buying scenario you put down a deposit, pay stamp duty, service an EMI, pay maintenance and property tax, and end up owning an asset that has appreciated. In the renting scenario you invest that same deposit, invest every rupee you save whenever rent is cheaper than the cost of owning, pay a rent that rises each year, and end up with a portfolio. Whoever has more wealth at the end of your chosen period wins.',
        'That is the only fair comparison, because the real cost of buying is not the EMI — it is the EMI plus everything your down payment would have earned elsewhere.',
      ],
    },
    sections: [
      {
        id: 'when-buying-wins',
        heading: 'When Buying Usually Wins',
        icon: 'trending_up',
        bullets: [
          {
            title: 'You will stay put for seven years or more',
            body: 'Stamp duty, registration and brokerage cost roughly 8–9% of the property value the day you buy, and another 1–2% when you sell. You need several years of appreciation and principal repayment simply to recover those costs.',
          },
          {
            title: 'Rent in your locality is high relative to price',
            body: 'When annual rent crosses about 4% of the property value, owning starts to look attractive quickly. Indirapuram, Raj Nagar Extension and Noida Extension are the strongest examples of this in NCR.',
          },
          {
            title: 'Your income and city are stable',
            body: 'A home loan is a twenty-year commitment to one location. If your job, your family situation and your city are settled, that commitment costs you nothing in flexibility.',
          },
          {
            title: 'You want the tax deduction and the forced savings',
            body: 'Section 24(b) allows up to ₹2 lakh of interest and Section 80C up to ₹1.5 lakh of principal each year. Just as usefully, an EMI is a savings habit you cannot skip when you feel like it.',
          },
          {
            title: 'You are buying in an infrastructure-led corridor',
            body: 'Jewar Airport, the Yamuna Expressway sectors and New Noida are appreciating faster than the cost of borrowing. When appreciation outpaces your loan rate, leverage works in your favour rather than against you.',
          },
        ],
      },
      {
        id: 'when-renting-wins',
        heading: 'When Renting Usually Wins',
        icon: 'apartment',
        bullets: [
          {
            title: 'Your horizon is under five years',
            body: 'Transaction costs alone will almost certainly exceed whatever equity you build. Rent, invest the difference, and buy when you are settled.',
          },
          {
            title: 'Property is expensive relative to rent',
            body: 'In Golf Course Road, South Delhi and parts of Sector 93, rental yields sit near 2.4–2.8%. Renting a home you could not comfortably afford to buy is a perfectly rational decision in these pockets.',
          },
          {
            title: 'Your career may move you',
            body: 'Selling property in India is slow and costly. If a promotion could mean Bengaluru or Dubai, mobility has genuine financial value.',
          },
          {
            title: 'You can reliably invest the difference',
            body: 'Renting only beats buying if you actually invest the money you did not put into a down payment. If it drifts into lifestyle spending, buying wins by default through forced discipline.',
          },
          {
            title: 'You are unsure about the locality or the builder',
            body: 'Renting in a sector for a year before buying there is the cheapest due diligence available. You learn the water supply, the commute, the society management and the neighbours before committing.',
          },
        ],
      },
      {
        id: 'price-to-rent',
        heading: 'The One Ratio That Decides It',
        icon: 'calculate',
        paragraphs: [
          'Divide the price of a home by twelve months of rent on an equivalent home in the same building. The result is the price-to-rent ratio, and it tells you most of what you need to know before you run a single other number.',
        ],
        table: {
          caption: 'Price-to-rent ratio as a rule of thumb',
          headers: ['Ratio', 'What it means', 'Typical NCR examples'],
          rows: [
            ['Under 20', 'Buying is usually the stronger option', 'Raj Nagar Extension, Crossings Republik, Noida Extension'],
            ['20 – 28', 'Genuinely close — run the full calculation', 'Noida Expressway, Sector 137, New Gurugram, Ghaziabad'],
            ['28 – 35', 'Renting often wins unless you stay a decade', 'Sector 150, Sector 93, Dwarka Expressway'],
            ['Above 35', 'Renting is usually far cheaper', 'Golf Course Road, South Delhi, MG Road'],
          ],
        },
      },
      {
        id: 'hidden-costs',
        heading: 'Costs Buyers Routinely Forget',
        icon: 'receipt_long',
        paragraphs: [
          'The sticker price is rarely what you actually pay. Budget for these before you commit, because together they frequently add 12–15% to the cost of acquiring a home.',
        ],
        bullets: [
          {
            title: 'Stamp duty and registration',
            body: 'In Uttar Pradesh this is 7% stamp duty plus 1% registration. Several states offer a 1% concession when the property is registered in a woman\'s name, which is worth a great deal on a large purchase.',
          },
          {
            title: 'GST on under-construction property',
            body: '5% without input tax credit, or 1% for affordable housing. Ready-to-move property with a completion certificate attracts no GST at all.',
          },
          {
            title: 'Interiors, fittings and modular work',
            body: 'Realistically ₹1,200–2,500 per square foot for a decent finish. On a 1,500 sq.ft. flat that is ₹18–37 lakh, and it is almost never in anyone\'s original budget.',
          },
          {
            title: 'Society corpus, parking and club charges',
            body: 'One-time charges levied at possession that commonly total ₹3–8 lakh in NCR townships.',
          },
          {
            title: 'Ongoing maintenance and property tax',
            body: 'Typically ₹2.50–4.50 per square foot each month, rising every year, plus annual municipal tax. This never stops, even after the loan is repaid.',
          },
        ],
      },
      {
        id: 'tax',
        heading: 'Tax Treatment on Both Sides',
        icon: 'account_balance',
        paragraphs: [
          'Tax rules materially change the comparison, and they cut both ways — buyers get deductions on their loan, while renters get an HRA exemption. Under the new tax regime most of these deductions are unavailable on a self-occupied property, so check which regime you have opted for before assuming a benefit.',
        ],
        table: {
          headers: ['Provision', 'Who benefits', 'Annual limit'],
          rows: [
            ['Section 24(b) — home loan interest', 'Buyer (self-occupied)', 'Up to ₹2,00,000'],
            ['Section 80C — principal repayment', 'Buyer', 'Up to ₹1,50,000 (shared limit)'],
            ['Section 80EEA — additional interest', 'First-time buyer, conditions apply', 'Up to ₹1,50,000'],
            ['HRA exemption', 'Salaried tenant', 'Formula-based, often ₹1–4 lakh'],
            ['Let-out property interest', 'Buyer letting the home out', 'No cap on interest; loss set-off capped at ₹2 lakh'],
          ],
        },
      },
      {
        id: 'how-we-calculate',
        heading: 'How This Calculator Works',
        icon: 'function',
        paragraphs: [
          'The model runs one month at a time for the period you select. On the buying side it amortises your loan properly — splitting each EMI into interest and principal, so your outstanding balance falls the way it genuinely does — and adds maintenance inflated at 6% a year and property tax at 5%. At the end it values the home at your assumed appreciation rate and deducts 1.5% selling cost, then subtracts whatever loan is still outstanding.',
          'On the renting side it starts by investing your entire down payment and stamp duty, grows that at your assumed rate of return, and adds any monthly saving whenever rent is cheaper than the total cost of owning. Rent escalates each year at the rate you set. Where owning is cheaper than renting in a given month, the buyer invests the difference instead, so neither side gets an unfair advantage.',
          'The break-even year is the first year in which the buyer\'s net worth overtakes the renter\'s. Before that point, renting and investing leaves you wealthier. After it, owning does.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is it better to buy or rent a home in India?',
        answer:
          'There is no universal answer, which is exactly why this calculator exists. The decision turns on four variables: how long you will stay, the price-to-rent ratio in your locality, your home loan rate versus what your savings could earn elsewhere, and the rate at which property in that corridor is appreciating.\n\nAs a broad rule, if you will stay more than seven years in a locality where annual rent exceeds about 4% of the property value, buying tends to win. If you might move within five years, or the property costs more than 30 times its annual rent, renting and investing the difference usually leaves you wealthier.',
      },
      {
        question: 'How many years do I need to stay for buying to beat renting?',
        answer:
          'In most NCR micro-markets the break-even falls somewhere between five and nine years. It arrives sooner in high-yield localities such as Raj Nagar Extension, Indirapuram or Noida Extension, and much later in low-yield premium pockets such as Golf Course Road or South Delhi.\n\nThe calculator gives you the exact year for your own inputs rather than a rule of thumb. If it reports that buying never overtakes renting within your chosen period, extend the comparison period and watch where the two lines cross.',
      },
      {
        question: 'Is paying rent really throwing money away?',
        answer:
          'Not entirely, and the phrase misleads people into bad decisions. Rent buys you shelter, flexibility and freedom from maintenance, property tax and the risk of a stalled project.\n\nEqually, a large share of an early EMI is not building wealth either. In the first year of a twenty-year loan at 8.5%, roughly 80% of every EMI is interest paid to the bank — money that is just as gone as rent. What genuinely matters is the total wealth you hold at the end of the period, which is what this calculator measures.',
      },
      {
        question: 'What is the price-to-rent ratio and what is a good number?',
        answer:
          'Divide the property price by one year of rent for an equivalent home in the same building. A ratio below 20 generally favours buying, 20 to 28 is genuinely borderline and warrants a full calculation, and anything above 30 usually favours renting.\n\nIn NCR the spread is wide. Ghaziabad and Noida Extension often sit near 22–26, while Gurugram\'s Golf Course Road and prime South Delhi can exceed 38.',
      },
      {
        question: 'Does the calculator include stamp duty and registration?',
        answer:
          'Yes. Stamp duty and registration are applied at 7% of the property value as an upfront cost on the buying side, and a 1.5% brokerage is deducted when the home is notionally sold at the end of the period.\n\nCrucially, the renter is credited with investing that same amount from day one, which is the single biggest reason naive comparisons overstate the case for buying.',
      },
      {
        question: 'What return should I assume on invested savings?',
        answer:
          'This is the most influential assumption in the entire model, so choose it honestly. A diversified equity mutual fund portfolio has historically returned 10–12% over long periods in India, debt funds and fixed deposits closer to 6–7%, and a balanced allocation somewhere between.\n\nUse the return you will realistically achieve given your own risk appetite and discipline — not the best year you ever had. If you know you would not actually invest the money, set this figure low, because that reflects your reality more accurately.',
      },
      {
        question: 'Does the calculator account for home loan tax benefits?',
        answer:
          'Not directly, and it is worth understanding why. Tax benefits depend on your income slab, whether you have opted for the old or new tax regime, whether the property is self-occupied or let out, and whether you also claim HRA.\n\nUnder the old regime, Sections 24(b) and 80C can be worth ₹70,000 to ₹1,09,000 a year to a taxpayer in the 30% bracket, which meaningfully shortens the break-even. Under the new regime these deductions are largely unavailable on a self-occupied home. Our advisors can layer your specific tax position onto the output.',
      },
      {
        question: 'What is a realistic appreciation rate for Noida and Greater Noida?',
        answer:
          'Established localities such as Sector 93, Indirapuram and Dwarka have compounded at roughly 6–9% a year over the last decade. High-growth corridors driven by infrastructure — the Yamuna Expressway sectors, Jewar, Noida Extension and New Noida — have run considerably hotter, in the 15–22% range.\n\nTreat the higher figures with care. Infrastructure-led appreciation is real but lumpy, arriving in bursts around project milestones rather than smoothly each year. Setting an optimistic rate here is the easiest way to make buying look better than it is.',
      },
      {
        question: 'Should I make a larger down payment?',
        answer:
          'It depends on your loan rate compared with your investment return. If your home loan costs 8.5% and you can confidently earn 11% elsewhere, a smaller down payment leaves more money compounding at the higher rate.\n\nThat said, a larger down payment reduces your EMI, cuts total interest substantially, and lowers the risk of being unable to service the loan if your income falters. Most buyers should put down 20–25% and keep six months of expenses liquid rather than emptying every account to minimise the loan.',
      },
      {
        question: 'Can I use this calculator for commercial property?',
        answer:
          'The mechanics work, but two adjustments are needed. Commercial rental yields in NCR run 6–8% against 2.5–4% for residential, so the case for buying is generally much stronger.\n\nHowever, commercial loans typically carry rates 1.5–2.5% higher than home loans, loan-to-value is capped lower at around 55–65%, and the tax treatment differs. Enter the commercial loan rate rather than a home loan rate, and speak to our advisory team before relying on the output for a commercial decision.',
      },
      {
        question: 'Should I buy under-construction or ready-to-move?',
        answer:
          'Under-construction property is typically 15–25% cheaper and attracts 5% GST, but you pay both rent and EMI simultaneously until possession, and you carry delivery risk. Ready-to-move attracts no GST, carries no delivery risk, and generates rent or savings immediately, but costs more upfront.\n\nIf you are running this calculator while already paying rent on an under-construction purchase, add your rent to the buying side as an additional cost during the construction period — otherwise the comparison flatters the purchase considerably.',
      },
    ],
  },

  // ─── Property Valuation ────────────────────────────────────────────────
  'online-property-valuation': {
    intro: {
      heading: 'What Is Your Property Actually Worth?',
      paragraphs: [
        'Most property owners in India are working from a number they heard from a neighbour three years ago, or from a broker who had a reason to quote high or low. That is a poor foundation for a decision worth tens of lakhs, whether you are selling, buying, refinancing, dividing an inheritance or simply working out your net worth.',
        'This tool produces an indicative market value in seconds. It starts from the prevailing rate per square foot in your specific micro-market — not your city, which is far too broad to be useful — and then adjusts for the characteristics that genuinely move price in the Indian market: property type, age, floor, facing, furnishing and premium features such as park-facing position or proximity to a metro station.',
        'Every adjustment is shown to you. You can see the base rate we started from and the exact percentage each factor added or removed, so nothing is hidden behind an algorithm you cannot inspect.',
      ],
    },
    sections: [
      {
        id: 'what-drives-value',
        heading: 'What Actually Determines Value',
        icon: 'insights',
        bullets: [
          {
            title: 'Micro-market, not city',
            body: 'Two flats four kilometres apart in Noida can differ by 60% per square foot. Sector 150 and Sector 137 sit on the same expressway yet trade at very different rates. The locality is the single largest determinant of value.',
          },
          {
            title: 'Developer and project reputation',
            body: 'Identical specifications from a Grade A developer with a clean delivery record command a 10–20% premium over a builder with a history of delays. Buyers are pricing in risk, and they are right to.',
          },
          {
            title: 'Age and condition',
            body: 'Value declines roughly 3–4% a year for the first decade, then more steeply. A twenty-year-old building in NCR typically trades 30–35% below an equivalent new one, though a strong location slows this considerably.',
          },
          {
            title: 'Floor and view',
            body: 'Higher floors command 1–2% more per level up to around the fifteenth in NCR, with park-facing and corner units adding a further 2–5%. Ground and top floors usually trade at a small discount.',
          },
          {
            title: 'Legal standing',
            body: 'A clear chain of title, a valid occupancy certificate and RERA registration are not merely paperwork. A property without an OC can be very difficult to sell or mortgage, and the market prices that illiquidity in sharply.',
          },
          {
            title: 'Connectivity and infrastructure',
            body: 'Metro proximity adds 4–8%. Announced infrastructure — the Jewar airport being the clearest recent example — can reprice an entire corridor well before construction finishes.',
          },
        ],
      },
      {
        id: 'area-types',
        heading: 'Carpet, Built-Up and Super Built-Up Area',
        icon: 'square_foot',
        paragraphs: [
          'Confusion between these three is the most common reason buyers believe they overpaid. Since RERA came into force, developers must quote carpet area, but resale listings and brokers frequently still quote super built-up, and the difference is substantial.',
        ],
        table: {
          headers: ['Area type', 'What it includes', 'Typical share'],
          rows: [
            ['Carpet area', 'The usable floor area within your walls, excluding external walls', '100% (the RERA standard)'],
            ['Built-up area', 'Carpet area plus internal and external walls and balconies', 'About 110–120% of carpet'],
            ['Super built-up area', 'Built-up area plus your share of lobbies, lifts, stairs and amenities', 'About 130–160% of carpet'],
          ],
        },
      },
      {
        id: 'circle-vs-market',
        heading: 'Circle Rate Versus Market Rate',
        icon: 'compare_arrows',
        paragraphs: [
          'The circle rate — also called the ready reckoner or guidance value — is the minimum rate at which a state government will permit a property to be registered. It exists to set a floor for stamp duty collection, not to reflect what a property is worth.',
          'Market rate is what a willing buyer actually pays. In most of NCR the market rate sits 10–40% above the circle rate, though in a few stagnant pockets the circle rate has drifted above the market, which creates a genuine problem: you must still pay stamp duty on the higher circle rate even if you bought for less, and the difference can be treated as taxable income under Section 56(2) of the Income Tax Act.',
          'This tool estimates market value. Your stamp duty will be calculated on whichever of the two is higher.',
        ],
      },
      {
        id: 'when-formal',
        heading: 'When You Need a Formal Valuation Instead',
        icon: 'verified',
        paragraphs: [
          'An online estimate is ideal for orientation — deciding an asking price, sanity-checking a broker, or tracking your net worth. Several situations require a valuation signed by a registered valuer, which this tool does not replace.',
        ],
        bullets: [
          {
            title: 'Home loan or loan against property',
            body: 'Banks instruct their own empanelled valuer and will lend against that figure regardless of any other estimate.',
          },
          {
            title: 'Capital gains computation',
            body: 'Establishing fair market value as on 1 April 2001 for indexation requires a registered valuer\'s certificate that the Income Tax Department will accept.',
          },
          {
            title: 'Inheritance, partition or divorce',
            body: 'Any division of property among parties needs a defensible valuation that will withstand challenge.',
          },
          {
            title: 'Litigation, insurance or probate',
            body: 'Courts and insurers require a certified valuation from a registered valuer under the Companies (Registered Valuers) Rules.',
          },
        ],
      },
      {
        id: 'improve-value',
        heading: 'Lifting Value Before You Sell',
        icon: 'construction',
        paragraphs: [
          'Not every rupee spent on a property returns itself at sale. In the NCR resale market, these interventions reliably do.',
        ],
        bullets: [
          {
            title: 'Complete your paperwork first',
            body: 'Occupancy certificate, latest maintenance receipts, property tax receipts, a no-dues certificate from the society and a clean encumbrance certificate. Missing documents cost far more in negotiation than they do to obtain.',
          },
          {
            title: 'Paint and repair, do not renovate',
            body: 'Fresh neutral paint, working fixtures and no visible seepage typically return three to four times their cost. A full modular kitchen installed purely for sale rarely recovers even half.',
          },
          {
            title: 'Fix the first thirty seconds',
            body: 'The entrance, the lighting and the smell decide most viewings before a buyer reaches the bedrooms. Deep cleaning and better bulbs are the highest-return spend available.',
          },
          {
            title: 'Clear outstanding dues',
            body: 'Pending maintenance or property tax arrears transfer to the buyer and become an immediate reason to negotiate down, usually by more than the amount owed.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'How is property value calculated in India?',
        answer:
          'Professional valuers use three approaches. The comparable sales method benchmarks recently registered transactions of similar properties nearby and is the standard for residential resale. The income method values the property on the rent it can generate, and is used mainly for commercial assets. The cost method estimates land value plus construction cost less depreciation, and is used for unusual properties with few comparables.\n\nThis tool applies a rate-card version of the comparable sales method, starting from prevailing rates in your micro-market and adjusting for your property\'s specific characteristics.',
      },
      {
        question: 'What is the difference between circle rate and market rate?',
        answer:
          'The circle rate is the government-notified minimum value at which a property may be registered, and exists to set a floor for stamp duty. The market rate is what buyers actually pay.\n\nAcross most of NCR the market rate runs 10–40% above the circle rate. Where the circle rate happens to exceed the market rate, stamp duty is still charged on the higher circle rate, and the difference may be taxed as income in the buyer\'s hands under Section 56(2) of the Income Tax Act.',
      },
      {
        question: 'How accurate is an online property valuation?',
        answer:
          'For a standard apartment in an established locality, a well-built rate-card estimate typically lands within 8–12% of the eventual transaction price, which is why we publish a range rather than a single figure.\n\nAccuracy falls for unusual properties — independent houses, plots with irregular shapes, properties with legal complications, or units in projects with very few recent transactions. It is a strong starting point, not a substitute for a valuer walking the property.',
      },
      {
        question: 'Will a bank accept this valuation for a home loan?',
        answer:
          'No, and no online tool\'s figure will be. Every bank instructs its own empanelled valuer and lends against that report, partly to manage its own risk and partly because regulation requires it.\n\nUse this estimate to understand whether the price you are discussing is reasonable before you apply. If the bank\'s valuation comes in materially below your agreed price, you will need to fund the gap yourself, so knowing the likely range in advance is genuinely useful.',
      },
      {
        question: 'Why do two flats in the same tower sell at different prices?',
        answer:
          'Floor level, facing, view, corner position, the specific unit layout, whether it is park-facing or road-facing, the condition of the interiors, how urgently the seller needs to sell, and whether the paperwork is complete.\n\nWithin a single NCR tower, a 15–20% spread between the best and worst unit is entirely normal. A high-floor, park-facing, corner unit with a valid occupancy certificate and no dues will always command a premium over a second-floor unit facing the service road.',
      },
      {
        question: 'Does the floor number really affect price?',
        answer:
          'Yes, and measurably. In NCR high-rises, each floor typically adds around 1–2% up to roughly the fifteenth level, reflecting better light, less noise and better views.\n\nGround floors usually trade at a small discount for privacy and security reasons, though they can command a premium where a private garden or direct access is attached. Top floors often trade slightly lower because of heat and terrace seepage risk, unless the terrace rights come with the unit.',
      },
      {
        question: 'What is rental yield and what is normal in NCR?',
        answer:
          'Rental yield is annual rent expressed as a percentage of property value. A flat worth ₹1 crore that rents for ₹30,000 a month yields 3.6% gross.\n\nIn NCR, residential yields typically run 2.4–4.1%, with the higher end in Ghaziabad, Indirapuram and Noida Extension and the lower end in premium Gurugram and South Delhi. Commercial property yields considerably more at 6–8%. These are gross figures — after maintenance, property tax and vacancy, net yield is usually 0.8–1.2 percentage points lower.',
      },
      {
        question: 'Does an older property always lose value?',
        answer:
          'The building depreciates but the land does not, and in a strong location the land component dominates. A thirty-year-old flat in a prime Delhi colony may be worth far more than a new flat in a distant suburb.\n\nWhat genuinely destroys value in older buildings is deferred maintenance, absent or lapsed documentation, structural problems, and lifts or plumbing at the end of their life. A well-maintained older building in a good location holds value remarkably well.',
      },
      {
        question: 'How often should I revalue my property?',
        answer:
          'Once a year is sufficient for tracking net worth in a stable market. Revalue more often if you are actively considering a sale, if a major infrastructure announcement affects your corridor, or if a large project in your locality has just received its occupancy certificate.\n\nOwners in the Jewar airport corridor and the Yamuna Expressway sectors should check more frequently — those markets have moved considerably faster than annual estimates can keep up with.',
      },
      {
        question: 'Does Vastu compliance affect resale value?',
        answer:
          'In the NCR resale market it genuinely does, whatever one\'s personal view of the subject. A meaningful share of buyers will either reject a property outright over a major Vastu defect or use it as a negotiating lever.\n\nAn east or north-facing entrance is the most commonly requested feature and can support a 2–5% premium. A south-west entrance with a kitchen in the north-east will narrow your buyer pool. Our Vastu Calculator will score your property across ten zones if you want to understand how it presents.',
      },
    ],
  },

  // ─── Vastu ─────────────────────────────────────────────────────────────
  'vastu-calculator': {
    intro: {
      heading: 'Understanding Vastu Shastra for Your Home',
      paragraphs: [
        'Vastu Shastra is an architectural tradition set out in Sanskrit texts more than three thousand years old. At its core it is a system for orienting a building so that it works with sunlight, prevailing winds, drainage and the movement of people through a space — concerns that any architect would recognise, expressed in the vocabulary of the five elements and the eight directions.',
        'Whatever weight you personally give it, Vastu carries real commercial consequence in North India. A substantial share of buyers in Delhi NCR will walk away from a property over a major perceived defect, or use it to negotiate the price down. Understanding how your home scores is therefore useful whether you are buying, selling or simply arranging the rooms you already have.',
        'This calculator scores ten zones of your home against classical principles, weights them by importance, and gives you a figure out of one hundred. More usefully, it tells you exactly what to do about every zone that falls short — and almost every remedy we suggest can be applied without touching a single wall.',
      ],
    },
    sections: [
      {
        id: 'directions',
        heading: 'The Eight Directions and What They Govern',
        icon: 'explore',
        paragraphs: [
          'Vastu divides a building into eight directions plus the centre, each associated with an element and a governing deity, and each suited to particular functions.',
        ],
        table: {
          headers: ['Direction', 'Element and ruler', 'Best used for'],
          rows: [
            ['North-East (Ishaan)', 'Water · Shiva', 'Pooja room, water source, open space — the most sacred zone'],
            ['East (Purva)', 'Air · Indra', 'Main entrance, living room, study, bathing area'],
            ['South-East (Agneya)', 'Fire · Agni', 'Kitchen, electrical equipment, boilers'],
            ['South (Dakshin)', 'Earth · Yama', 'Bedrooms, staircase, storage'],
            ['South-West (Nairutya)', 'Earth · Nirrti', 'Master bedroom, heavy storage, cash locker'],
            ['West (Paschim)', 'Water · Varuna', 'Dining room, children\'s bedroom, staircase'],
            ['North-West (Vayavya)', 'Air · Vayu', 'Guest room, toilets, garage, grain storage'],
            ['North (Uttar)', 'Water · Kubera', 'Entrance, living room, treasury — the wealth direction'],
            ['Centre (Brahmasthan)', 'Space · Brahma', 'Left open — no toilet, staircase or heavy structure'],
          ],
        },
      },
      {
        id: 'room-rules',
        heading: 'Room-by-Room Principles',
        icon: 'home',
        bullets: [
          {
            title: 'Main entrance',
            body: 'North, north-east and east are considered strongest, capturing the morning sun. Keep the entrance well lit and free of clutter, avoid a shoe rack directly outside, and place a threshold strip at the door.',
          },
          {
            title: 'Kitchen',
            body: 'The south-east is the seat of Agni and the classical position. Cook facing east where possible, and keep the stove and the sink apart so fire and water do not sit adjacent.',
          },
          {
            title: 'Master bedroom',
            body: 'The south-west carries the heaviest earth energy and is said to bring stability to the head of the household. Sleep with your head towards the south or west, and avoid placing a mirror directly facing the bed.',
          },
          {
            title: 'Pooja room',
            body: 'The north-east is the most sacred zone. Position idols facing west or south so you pray facing east or north. A mandir should not sit in a bedroom, beneath a staircase, or against a bathroom wall.',
          },
          {
            title: 'Toilets and bathrooms',
            body: 'North-west and west carry waste away without disturbing the sacred zones. A toilet in the north-east or in the centre of the home is the defect most often flagged by consultants.',
          },
          {
            title: 'Staircase',
            body: 'South, south-west or west, turning clockwise as you ascend. The space beneath a staircase should never house a pooja room, kitchen or bedroom.',
          },
          {
            title: 'Water and storage',
            body: 'Underground water tanks and borewells belong in the north-east; overhead tanks in the south-west. This keeps weight in the south-west and openness in the north-east, which is the underlying logic of most Vastu placement.',
          },
        ],
      },
      {
        id: 'brahmasthan',
        heading: 'Why the Centre Matters',
        icon: 'center_focus_strong',
        paragraphs: [
          'The Brahmasthan is the central zone of a building, and classical texts treat it as the most sensitive part of the entire structure. It is meant to remain open and unburdened — traditionally a courtyard, which in a modern flat translates to a living area or simply uncluttered floor.',
          'A toilet, a staircase, a heavy pillar or a storeroom in the centre is regarded as a serious defect. The practical reasoning is not hard to see: a central courtyard was how pre-air-conditioning Indian homes managed light and ventilation, and blocking it made the whole building darker and stuffier.',
          'In an apartment you rarely control this. Where the centre is compromised, keep it as free of heavy furniture as you can and light it well.',
        ],
      },
      {
        id: 'remedies',
        heading: 'Correcting Defects Without Demolition',
        icon: 'build',
        paragraphs: [
          'Very few Vastu problems genuinely require structural work. In an apartment, where you cannot move a wall in any case, these are the interventions consultants most commonly prescribe.',
        ],
        bullets: [
          {
            title: 'Toilet in the north-east',
            body: 'Keep the door shut, place a bowl of sea salt inside and replace it monthly, run an exhaust fan, and keep the space scrupulously clean and dry.',
          },
          {
            title: 'Kitchen in the wrong zone',
            body: 'You rarely need to move the kitchen — moving the stove within it is usually enough. Shift the gas hob to the south-east corner of the existing kitchen and cook facing east.',
          },
          {
            title: 'Bedroom in the north-east',
            body: 'Use it as a guest room, study or meditation space rather than the master bedroom, and keep it light and uncluttered.',
          },
          {
            title: 'Entrance in an inauspicious direction',
            body: 'Improve the lighting, fix a brass Swastik or Ganesha above the frame, add a threshold strip, and keep the approach clear. Perception of an entrance shifts substantially with light and order.',
          },
          {
            title: 'Heavy weight in the north-east',
            body: 'Relocate what you can to the south-west. Where a fixed structure cannot move, add compensating weight in the south-west so the balance of the home is restored.',
          },
        ],
      },
      {
        id: 'plots',
        heading: 'Vastu When Buying a Plot',
        icon: 'landscape',
        paragraphs: [
          'Plot selection is where Vastu is easiest to apply, because you are choosing rather than correcting. If you are buying in the Yamuna Expressway sectors, Greater Noida or any authority scheme, these are the classical preferences.',
        ],
        bullets: [
          {
            title: 'Shape',
            body: 'Square or rectangular plots are preferred. Irregular shapes with a cut corner — particularly a north-east cut — are considered the least desirable.',
          },
          {
            title: 'Slope and level',
            body: 'Ground sloping down towards the north or east is considered auspicious. A slope towards the south-west is not.',
          },
          {
            title: 'Road position',
            body: 'North and east facing plots are most sought after in the market. A plot with roads on all four sides is considered excellent; a T-junction plot is traditionally avoided.',
          },
          {
            title: 'Extensions',
            body: 'An extension in the north-east is regarded as beneficial. Extensions in the south-west or south-east are not.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is Vastu Shastra?',
        answer:
          'Vastu Shastra is a traditional Indian system of architecture set out in Sanskrit texts dating back over three thousand years. It prescribes how buildings should be oriented and how spaces within them should be arranged, based on the five elements, the eight directions and the path of the sun.\n\nMuch of it has a practical basis in climate and light: placing the kitchen in the south-east suits morning sun and prevailing winds, and keeping the north-east open maximises gentle morning light in the Indian subcontinent.',
      },
      {
        question: 'Which direction should my main door face?',
        answer:
          'North, north-east and east are classically considered the most favourable, with north-east regarded as the strongest of the three. West and north-west are acceptable. South and south-west entrances are traditionally avoided.\n\nIn practice, an east or north entrance is also what most NCR buyers ask for, which is why it supports a resale premium regardless of your own beliefs.',
      },
      {
        question: 'Is a south-facing house really bad?',
        answer:
          'No, and this is the most widespread misconception in the Indian property market. Classical texts do not condemn south-facing houses; they specify that the entrance within a south-facing wall should be positioned in particular padas, or segments, of that wall.\n\nA well-planned south-facing home with a correctly placed entrance is entirely acceptable. South-facing properties often sell at a small discount purely because of the misconception, which can make them good value for a buyer who understands this.',
      },
      {
        question: 'Does Vastu apply to apartments and flats?',
        answer:
          'Yes, though with less scope for correction. You assess a flat from the centre of the unit itself rather than the building, and identify where each room falls relative to that centre.\n\nSince you cannot move walls, plumbing or the entrance, Vastu for an apartment is mostly about placement within rooms — where the bed goes, which way you face while cooking, where the mandir sits, and where heavy furniture is positioned. That is the level at which this calculator\'s remedies operate.',
      },
      {
        question: 'Can Vastu defects be corrected without breaking walls?',
        answer:
          'In the overwhelming majority of cases, yes. Moving the gas hob within the kitchen, repositioning the bed, relocating the mandir, shifting heavy storage to the south-west, adding light to a dark entrance and keeping the centre of the home clear address most of what a consultant would flag.\n\nStructural remedies are genuinely rare, and any consultant who recommends demolition as a first resort deserves a second opinion.',
      },
      {
        question: 'What is the Brahmasthan?',
        answer:
          'The Brahmasthan is the central zone of a building, considered its most sensitive area and traditionally left open as a courtyard. Classical texts advise against placing a toilet, staircase, heavy pillar or storeroom there.\n\nThe practical logic is sound: the central courtyard was how traditional Indian homes handled light and ventilation before mechanical cooling, and obstructing it made the entire building darker and less comfortable.',
      },
      {
        question: 'Should I reject a property that scores poorly on Vastu?',
        answer:
          'That is a personal decision, but we would counsel against treating a Vastu score as a veto in isolation. Location, legal title, developer track record, construction quality, connectivity and price matter enormously to both your quality of life and your financial outcome.\n\nA property with an excellent location, clean paperwork and a fair price but a south-west entrance may still be a far better purchase than a Vastu-perfect flat from a developer with a history of delays. Use the score as one input among many, and remember that most defects have workable remedies.',
      },
      {
        question: 'Where should the kitchen be?',
        answer:
          'The south-east corner is the classical position, as it is governed by Agni, the element of fire. The north-west is the accepted alternative.\n\nThe kitchen is traditionally avoided in the north-east, which is reserved for water and worship, and in the south-west, which is meant to carry the stability of the home. Where the kitchen is already in a difficult zone, moving the stove to the south-east corner of that kitchen and cooking facing east is the standard remedy.',
      },
      {
        question: 'Which direction should I sleep facing?',
        answer:
          'Sleep with your head pointing south or west, and your feet towards north or east. The south is considered the most beneficial orientation for restful sleep.\n\nSleeping with the head pointing north is traditionally avoided. Classical reasoning invokes the earth\'s magnetic field; whether or not one accepts that, the convention is near-universal in Indian households.',
      },
      {
        question: 'How is Vastu different from Feng Shui?',
        answer:
          'Both are traditional systems for arranging built space, but they come from different civilisations and use different rules. Vastu Shastra originates in India and works from the five elements, the eight directions and the sun\'s path, with heavy emphasis on the north-east and the Brahmasthan.\n\nFeng Shui originates in China and works from the flow of chi, the bagua map and its own five-element cycle. Their prescriptions frequently conflict, so applying both to the same home tends to produce contradictions. Choose one framework and follow it consistently.',
      },
      {
        question: 'Does Vastu affect a property\'s resale value in NCR?',
        answer:
          'Measurably, yes. In Delhi NCR a meaningful share of buyers screen for Vastu, and an east or north-facing entrance is among the most commonly stated requirements.\n\nA strong Vastu profile widens your buyer pool and can support a 2–5% premium. A significant defect — a north-east toilet, a south-west entrance, a kitchen in the north-east — will narrow your pool and give buyers a negotiating lever, even when those buyers are not themselves particularly devout.',
      },
      {
        question: 'Do I need a professional Vastu consultant?',
        answer:
          'For a standard apartment, this calculator plus the remedies it suggests will cover the great majority of what a consultation would surface. A professional visit is worth considering when you are constructing a house from scratch, buying a plot, planning a major renovation, or dealing with a commercial property where the layout is genuinely being designed rather than inherited.\n\nIf you do engage one, look for a consultant who explains their reasoning and prescribes proportionate remedies rather than demolition.',
      },
    ],
  },

  // ─── Affordability ─────────────────────────────────────────────────────
  'affordability-calculator': {
    intro: {
      heading: 'How Much Home Can You Genuinely Afford?',
      paragraphs: [
        'There are two different answers to this question, and confusing them is how people end up house-poor. The first is what a bank will lend you, which is a function of your income, your existing obligations and your credit history. The second is what you can comfortably repay while still saving, handling an emergency and living a life. Banks answer the first question; only you can answer the second.',
        'This calculator answers both. It applies the same two constraints every Indian lender uses — the Fixed Obligation to Income Ratio, which caps the share of your income that can go to EMIs, and the loan-to-value ratio, which caps how much of the property price can be borrowed — and it then checks whether your available savings can actually cover the down payment plus stamp duty. It reports which of those two constraints is holding you back, because the fix is entirely different in each case.',
        'It also warns you when the resulting EMI is uncomfortably large relative to your income, even if a bank would happily approve it.',
      ],
    },
    sections: [
      {
        id: 'foir',
        heading: 'FOIR — The First Constraint',
        icon: 'percent',
        paragraphs: [
          'The Fixed Obligation to Income Ratio is the proportion of your net monthly income that a lender will allow to go towards all EMIs combined, including the new home loan and every existing obligation such as a car loan, personal loan or credit card instalment. Lenders allow a higher ratio as income rises, on the reasoning that a household earning ₹3 lakh a month has far more discretionary room after a large EMI than one earning ₹40,000.',
        ],
        table: {
          caption: 'Typical FOIR bands applied by Indian lenders',
          headers: ['Net monthly income', 'FOIR allowed', 'Maximum total EMI'],
          rows: [
            ['Below ₹30,000', '40%', 'Up to ₹12,000'],
            ['₹30,000 – ₹60,000', '45%', '₹13,500 – ₹27,000'],
            ['₹60,000 – ₹1,20,000', '50%', '₹30,000 – ₹60,000'],
            ['Above ₹1,20,000', '50 – 55%', '₹60,000 and above'],
          ],
        },
      },
      {
        id: 'ltv',
        heading: 'LTV — The Second Constraint',
        icon: 'account_balance',
        paragraphs: [
          'The loan-to-value ratio caps how much of a property\'s value a bank may lend, under Reserve Bank of India norms. The remainder is your down payment, and it must come from your own funds — a bank will not lend you the deposit for another loan.',
        ],
        table: {
          headers: ['Property value', 'Maximum LTV', 'Minimum down payment'],
          rows: [
            ['Up to ₹30 lakh', '90%', '10%'],
            ['₹30 lakh – ₹75 lakh', '80%', '20%'],
            ['Above ₹75 lakh', '75%', '25%'],
          ],
        },
      },
      {
        id: 'beyond-price',
        heading: 'Budget Beyond the Sticker Price',
        icon: 'receipt_long',
        paragraphs: [
          'Buyers routinely calculate their down payment and forget everything else, then find themselves short at registration. Stamp duty alone is a large sum, and it cannot be borrowed.',
        ],
        table: {
          caption: 'Stamp duty on property purchase in key states',
          headers: ['State', 'Stamp duty', 'Registration'],
          rows: [
            ['Uttar Pradesh (Noida, Ghaziabad)', '7% (6% for women)', '1%'],
            ['Haryana (Gurugram)', '7% urban (5% for women)', '1%'],
            ['Delhi', '6% (4% for women)', '1%'],
            ['Maharashtra', '6% (5% for women in some areas)', '1% capped at ₹30,000'],
            ['Karnataka', '5% above ₹45 lakh', '1%'],
          ],
        },
      },
      {
        id: 'increase-eligibility',
        heading: 'How to Increase What You Can Borrow',
        icon: 'trending_up',
        bullets: [
          {
            title: 'Add a co-applicant',
            body: 'Adding a working spouse or parent pools both incomes for the FOIR calculation and can lift eligibility dramatically. A joint loan also lets both applicants claim tax deductions separately, effectively doubling the Section 24(b) and 80C limits.',
          },
          {
            title: 'Clear small existing loans first',
            body: 'A ₹15,000 car EMI reduces your home loan eligibility by roughly ₹18–20 lakh. Closing a short-dated loan before you apply is often the single most effective step available.',
          },
          {
            title: 'Extend the tenure',
            body: 'Moving from fifteen to twenty-five years cuts the EMI substantially and raises eligibility. Be clear about the trade-off: you will pay considerably more total interest over the life of the loan.',
          },
          {
            title: 'Improve your credit score',
            body: 'A score above 750 secures the best rates. Below 700, expect a higher rate or outright rejection. Check your report for errors well before applying, as corrections take weeks to reflect.',
          },
          {
            title: 'Declare all your income',
            body: 'Rental income, annual bonuses, professional fees and documented variable pay are considered by most lenders when properly evidenced through returns and bank statements.',
          },
        ],
      },
      {
        id: 'tax-benefits',
        heading: 'Tax Relief on a Home Loan',
        icon: 'savings',
        paragraphs: [
          'Under the old tax regime a home loan carries substantial deductions, which effectively lower your real cost of borrowing. Under the new regime most of these are unavailable on a self-occupied property, so confirm which regime you have opted for before factoring them in.',
        ],
        table: {
          headers: ['Section', 'What it covers', 'Annual limit'],
          rows: [
            ['24(b)', 'Interest on a self-occupied home loan', '₹2,00,000'],
            ['80C', 'Principal repayment, stamp duty and registration', '₹1,50,000 (shared)'],
            ['80EEA', 'Additional interest for eligible first-time buyers', '₹1,50,000'],
            ['24(b) — let out', 'Interest on a let-out property', 'No cap; loss set-off limited to ₹2,00,000'],
          ],
        },
      },
      {
        id: 'comfort',
        heading: 'What a Bank Will Approve Versus What You Should Borrow',
        icon: 'health_and_safety',
        paragraphs: [
          'A lender assessing you at 55% FOIR is protecting its own capital, not your quality of life. It does not know about your children\'s school fees, your parents\' medical costs, or the fact that your appraisal was disappointing this year.',
          'Most financial planners suggest keeping total EMIs under 40% of take-home pay, maintaining an emergency fund covering at least six months of expenses including the EMI, and continuing to invest for retirement throughout the loan. If meeting the EMI requires stopping every other form of saving, the home is too expensive regardless of what the sanction letter says.',
          'This calculator flags any result where the EMI exceeds 45% of your income, because that is the point at which most households start to feel genuinely constrained.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much home loan can I get on my salary?',
        answer:
          'As a rough guide, most lenders sanction 55 to 65 times your net monthly income, though this varies with your age, existing obligations, credit score and employer category.\n\nA ₹1 lakh monthly take-home with no existing EMIs typically supports a loan of ₹60–70 lakh over twenty years at prevailing rates. This calculator computes the figure precisely using the same FOIR and LTV rules a lender applies, rather than a multiple.',
      },
      {
        question: 'What is FOIR and why does it matter?',
        answer:
          'The Fixed Obligation to Income Ratio is the share of your net monthly income that a bank permits to go towards all EMIs combined — the new home loan plus every existing loan and credit card instalment.\n\nIndian lenders typically allow 40% at lower incomes rising to around 55% at higher incomes. It matters because it is usually the binding constraint on how much you can borrow, which means clearing an existing loan often raises your eligibility more than a salary increase would.',
      },
      {
        question: 'What is LTV and how much down payment do I need?',
        answer:
          'The loan-to-value ratio caps what a bank may lend against a property under RBI norms. For properties up to ₹30 lakh the cap is 90%, from ₹30–75 lakh it is 80%, and above ₹75 lakh it is 75%.\n\nSo a ₹1 crore property requires at least ₹25 lakh as down payment, plus roughly ₹8 lakh in stamp duty and registration — around ₹33 lakh of your own funds before you have bought a single light fitting.',
      },
      {
        question: 'What credit score do I need for a home loan?',
        answer:
          'A CIBIL score above 750 will secure the best available rates. Between 700 and 750 you will generally be approved but may pay 0.25–0.50% more. Below 700 approval becomes difficult and pricing worsens materially.\n\nCheck your report at least three months before applying. Errors are common, and correcting one takes weeks. Paying down credit card balances below 30% of the limit is the fastest legitimate way to improve a score.',
      },
      {
        question: 'Can I include my spouse\'s income?',
        answer:
          'Yes, and it is usually worth doing. Adding a co-applicant pools both incomes for the FOIR calculation and can lift eligibility very substantially.\n\nThere is a second benefit that is often overlooked: on a joint loan where both parties are co-owners and both contribute to repayment, each can separately claim up to ₹2 lakh under Section 24(b) and ₹1.5 lakh under Section 80C, effectively doubling the household\'s deduction.',
      },
      {
        question: 'Should I take a longer or shorter tenure?',
        answer:
          'A longer tenure lowers the EMI and raises eligibility, but the total interest cost rises sharply. On a ₹50 lakh loan at 8.5%, twenty years costs about ₹54 lakh in interest while thirty years costs roughly ₹88 lakh.\n\nA sensible approach is to take the longer tenure for the lower committed EMI and safety margin, then prepay whenever you have surplus. Floating-rate home loans in India carry no prepayment penalty for individual borrowers, so this gives you flexibility at no cost.',
      },
      {
        question: 'What is the maximum age for a home loan?',
        answer:
          'Most lenders require the loan to be fully repaid by age 60 to 65 for salaried applicants and up to 70 for self-employed applicants. This is why tenure shortens as you get older — a 45-year-old salaried applicant will usually be offered fifteen to twenty years rather than thirty.\n\nAdding a younger co-applicant, such as a working adult child, can extend the available tenure.',
      },
      {
        question: 'Should I choose a fixed or floating interest rate?',
        answer:
          'The large majority of Indian home loans are floating, and for most borrowers that remains sensible. Floating rates are linked to an external benchmark, usually the RBI repo rate, so they fall when the repo rate falls and carry no prepayment penalty for individuals.\n\nFixed rates in India are typically 1–2% higher at the outset and often reset after a few years in any case. Floating rates are generally the better choice unless you have a strong conviction that rates will rise sharply and you value certainty above cost.',
      },
      {
        question: 'Does this calculator include stamp duty?',
        answer:
          'Yes. Stamp duty and registration are budgeted at 7% of the property value and deducted from your available savings before working out how much home you can buy.\n\nThis matters because stamp duty cannot be included in a home loan — it must be paid from your own funds at registration. Many buyers discover this only at the last moment, which is precisely the situation this calculator is designed to prevent.',
      },
      {
        question: 'What other costs should I plan for beyond the down payment?',
        answer:
          'Budget for stamp duty and registration at 7–8%, brokerage at up to 1–2% where applicable, GST at 5% on under-construction property, one-time society and club charges of ₹3–8 lakh in NCR townships, parking charges, and interiors at ₹1,200–2,500 per square foot.\n\nTaken together these routinely add 12–15% to the headline price. Keeping an emergency fund intact through all of this is not optional — it is the difference between a manageable purchase and a fragile one.',
      },
      {
        question: 'Is the EMI-to-income ratio the calculator flags a hard rule?',
        answer:
          'It is a well-established guideline rather than a rule. We flag anything above 45% because that is where most households begin to feel genuinely constrained, and because a bank\'s willingness to approve does not account for school fees, medical costs or an uncertain bonus.\n\nIf your income is high, your job unusually secure and your other expenses low, a higher ratio can be perfectly manageable. If your income is variable or you support dependents, aim well below the flag.',
      },
      {
        question: 'Can I get a home loan if I am self-employed?',
        answer:
          'Yes, though the assessment differs. Lenders typically require two to three years of income tax returns, audited financials, GST returns and bank statements, and they usually assess eligibility on your declared taxable profit rather than gross receipts.\n\nBecause many self-employed applicants optimise their declared income for tax, this can result in a lower sanction than expected. Some lenders offer assessed-income or banking-surrogate programmes that consider bank turnover instead. Our advisory team can point you towards the lenders whose criteria fit your profile.',
      },
    ],
  },

  // ─── Rent Agreement ────────────────────────────────────────────────────
  'rent-agreement': {
    intro: {
      heading: 'Everything You Need to Know About Rent Agreements in India',
      paragraphs: [
        'A rent agreement is the document that defines what a landlord and a tenant may each expect from the other, and it is the only thing either party can rely on when something goes wrong. Most disputes over a withheld deposit, an unexpected rent increase or an early exit come down to a clause that was never written down or was written carelessly.',
        'This tool produces a complete draft covering all the standard clauses — rent, deposit, term, lock-in, notice, maintenance, subletting, repairs, inspection and jurisdiction — filled with your own details and ready to print or download. It also calculates the stamp duty and registration cost for your state, so you know what execution will actually cost before you go to the sub-registrar.',
        'What follows is the context around that document: why almost every Indian rent agreement runs for eleven months, when registration is legally required, what deposit is normal in each city, and what the Model Tenancy Act changes.',
      ],
    },
    sections: [
      {
        id: 'eleven-months',
        heading: 'Why Eleven Months?',
        icon: 'schedule',
        paragraphs: [
          'Almost every residential rent agreement in India runs for exactly eleven months, and the reason is a single provision of law. Section 17 of the Registration Act, 1908 makes registration compulsory for any lease of immovable property from year to year, or for a term exceeding one year. An agreement of eleven months falls just below that threshold.',
          'Registration means attending the sub-registrar\'s office with both parties and witnesses, paying registration fees, and creating a public record. An eleven-month agreement can instead be executed on e-stamp paper and notarised, which is faster and cheaper.',
          'There is a second reason. The older state Rent Control Acts gave long-term tenants considerable protection against eviction and rent revision, and landlords became wary of any arrangement that might attract those provisions. An eleven-month term that is renewed by fresh agreement each year keeps the arrangement clearly contractual.',
        ],
      },
      {
        id: 'must-include',
        heading: 'What Every Rent Agreement Must Contain',
        icon: 'checklist',
        bullets: [
          {
            title: 'Full identification of both parties',
            body: 'Names, parentage, permanent addresses and identity document numbers for both landlord and tenant. An agreement that cannot identify its parties precisely is difficult to enforce.',
          },
          {
            title: 'Precise description of the premises',
            body: 'Flat number, tower, project, sector, city and PIN, along with the area and what is included — parking, servant quarter, terrace rights.',
          },
          {
            title: 'Rent, due date and payment mode',
            body: 'The amount in figures and words, the day of the month it falls due, and the mode of payment. Bank transfer creates a record that protects both sides.',
          },
          {
            title: 'Security deposit and refund terms',
            body: 'The amount, that it is interest-free and refundable, and precisely what may be deducted from it. Vague deposit clauses cause more disputes than any other provision.',
          },
          {
            title: 'Term, lock-in and notice period',
            body: 'Start and end dates, any lock-in during which neither party may exit, and how much notice each party must give.',
          },
          {
            title: 'Maintenance and utilities',
            body: 'Who pays society maintenance, and confirmation that electricity, water, gas and internet are the tenant\'s responsibility.',
          },
          {
            title: 'Repairs and alterations',
            body: 'Minor repairs to the tenant, structural and plumbing repairs to the landlord, and no structural alteration without written consent.',
          },
          {
            title: 'An inventory of fixtures',
            body: 'A written list of everything handed over — fans, lights, air conditioners, geysers, wardrobes — with its condition. This is the single most effective protection against a deposit dispute at the end.',
          },
        ],
      },
      {
        id: 'registration',
        heading: 'Notarised, E-Stamped or Registered?',
        icon: 'gavel',
        table: {
          headers: ['Method', 'When it applies', 'Evidentiary weight'],
          rows: [
            ['Notarised on e-stamp paper', 'Terms of 11 months or less', 'Widely accepted; adequate for most residential tenancies'],
            ['Registered at the sub-registrar', 'Mandatory for terms of 12 months or more', 'Strongest; admissible as primary evidence of the lease'],
            ['Plain paper, unstamped', 'Never advisable', 'Inadmissible as evidence until stamp duty and penalty are paid'],
          ],
        },
        paragraphs: [
          'An unstamped agreement is not automatically void, but a court will not admit it in evidence until the deficient stamp duty and a penalty — which can run to ten times the duty — have been paid. For the few hundred rupees involved, executing on proper e-stamp paper is never worth skipping.',
        ],
      },
      {
        id: 'deposits',
        heading: 'What Deposit Is Normal Where',
        icon: 'account_balance_wallet',
        paragraphs: [
          'Security deposit conventions vary enormously across India, and a figure that is standard in one city sounds outrageous in another.',
        ],
        table: {
          headers: ['City', 'Typical residential deposit', 'Notes'],
          rows: [
            ['Delhi NCR, Noida, Gurugram', '2 – 3 months\' rent', 'The most tenant-friendly convention in India'],
            ['Mumbai and Pune', '3 – 6 months\' rent', 'Higher in premium buildings'],
            ['Bengaluru', '6 – 10 months\' rent', 'Historically the highest in the country, though falling'],
            ['Chennai and Hyderabad', '4 – 8 months\' rent', 'Varies considerably by locality'],
            ['Commercial premises', '6 – 12 months\' rent', 'Along with a longer lock-in'],
          ],
        },
      },
      {
        id: 'model-tenancy',
        heading: 'The Model Tenancy Act, 2021',
        icon: 'balance',
        paragraphs: [
          'The Union Cabinet approved the Model Tenancy Act in 2021 as a template for states to adopt, aiming to modernise a patchwork of Rent Control Acts that had discouraged landlords from letting property at all. Because land and tenancy are state subjects, it applies only where a state has enacted it, and adoption so far has been partial.',
        ],
        bullets: [
          {
            title: 'A cap on security deposits',
            body: 'Two months\' rent for residential premises and six months\' for commercial — a substantial change for cities such as Bengaluru.',
          },
          {
            title: 'Rent Authorities and Rent Courts',
            body: 'A dedicated forum for tenancy disputes, intended to resolve matters far faster than the civil courts.',
          },
          {
            title: 'Compulsory written agreements',
            body: 'Every tenancy must be in writing and filed with the Rent Authority within two months.',
          },
          {
            title: 'Structured penalties for overstaying',
            body: 'A tenant who does not vacate after the term ends pays double the rent for two months and four times thereafter.',
          },
          {
            title: 'Defined notice for entry',
            body: 'A landlord must give 24 hours\' written notice before entering the premises.',
          },
        ],
      },
      {
        id: 'police-verification',
        heading: 'Tenant Police Verification',
        icon: 'local_police',
        paragraphs: [
          'Tenant verification is mandatory in Delhi, Noida, Ghaziabad, Gurugram and most major Indian cities, and the obligation sits with the landlord. Failing to complete it can attract a penalty under Section 223 of the Bharatiya Nyaya Sanhita, and it is the landlord rather than the tenant who is liable.',
          'The process is straightforward. Submit the tenant verification form along with a copy of the rent agreement, the tenant\'s photograph and identity proof, and their previous address, either at the local police station or through the state police portal — Delhi, UP and Haryana all accept online submission. Verification typically takes one to two weeks.',
        ],
      },
      {
        id: 'avoiding-disputes',
        heading: 'Avoiding the Disputes That Actually Happen',
        icon: 'handshake',
        bullets: [
          {
            title: 'Photograph everything at handover',
            body: 'Date-stamped photographs of every room, fixture and appliance, shared with the other party by email or WhatsApp so both hold the same record. This resolves the great majority of deposit disputes before they start.',
          },
          {
            title: 'Record the meter readings',
            body: 'Electricity, water and gas readings at both handover and vacation, written into the agreement or an annexure.',
          },
          {
            title: 'Pay rent by bank transfer',
            body: 'Cash rent with no receipt leaves a tenant with no proof of payment and a landlord with no record for tax purposes.',
          },
          {
            title: 'Define normal wear and tear',
            body: 'Faded paint and minor scuffs are wear and tear. A cracked washbasin or a burnt countertop is damage. Saying so explicitly prevents the argument.',
          },
          {
            title: 'Agree the notice period both ways',
            body: 'Notice should be symmetrical. A clause requiring three months from the tenant but one month from the landlord will be seen as unfair and may not survive scrutiny.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Why are rent agreements always made for 11 months?',
        answer:
          'Because Section 17 of the Registration Act, 1908 makes registration compulsory for any lease of one year or more. An eleven-month term falls just below that threshold, so the agreement can be executed on e-stamp paper and notarised instead of being registered at the sub-registrar\'s office.\n\nThis saves both time and money. There is also a historical reason: the older state Rent Control Acts gave long-term tenants strong protection against eviction and rent revision, and landlords preferred short renewable terms that kept the arrangement clearly contractual.',
      },
      {
        question: 'Is a rent agreement legally mandatory?',
        answer:
          'A written agreement is not strictly required for a tenancy to exist — an oral tenancy is recognised in law — but relying on one is unwise for both parties. Without a written document, proving the agreed rent, the deposit amount, the notice period or who was responsible for repairs becomes extremely difficult.\n\nIn states that have adopted the Model Tenancy Act, a written agreement is mandatory and must be filed with the Rent Authority within two months of execution.',
      },
      {
        question: 'Is a notarised rent agreement valid?',
        answer:
          'Yes, for a term of eleven months or less, provided it is executed on e-stamp paper of the correct value for your state. This is the standard practice across India and is accepted by banks, employers and government departments for most purposes.\n\nFor a term of twelve months or more, notarisation is not sufficient — the agreement must be registered at the sub-registrar\'s office to be valid and admissible as evidence of the lease.',
      },
      {
        question: 'Who pays the stamp duty — landlord or tenant?',
        answer:
          'The law in most states does not assign this to either party specifically, so it comes down to what you agree. By convention across most of India the tenant bears the stamp duty and registration cost, on the reasoning that the tenant is the party seeking the document.\n\nIn practice it is sometimes shared equally. Whatever you decide, write it into the agreement so it is not argued about later.',
      },
      {
        question: 'How much security deposit is normal?',
        answer:
          'It varies dramatically by city. Delhi NCR, Noida and Gurugram typically see two to three months\' rent. Mumbai runs three to six. Bengaluru has historically demanded six to ten months, though that convention is softening. Commercial premises usually require six to twelve months along with a longer lock-in.\n\nWhere a state has adopted the Model Tenancy Act, the deposit is capped at two months\' rent for residential premises and six months\' for commercial.',
      },
      {
        question: 'Can my landlord increase the rent during the agreement?',
        answer:
          'Not unless the agreement itself permits it. A properly drafted rent agreement fixes the rent for the entire term, with any increase applying only on renewal. The draft this tool generates includes a renewal escalation clause stating the agreed percentage, which is typically 5–10% in NCR.\n\nIf your agreement contains no escalation clause, the rent cannot lawfully be raised mid-term. Any increase must be by mutual consent and should be recorded in writing.',
      },
      {
        question: 'What is a lock-in period and is it enforceable?',
        answer:
          'A lock-in period is a stated span during which neither party may terminate the agreement. It protects a landlord against the cost of finding a new tenant immediately after letting, and it protects a tenant against being asked to move soon after settling in.\n\nIt is enforceable. If a tenant vacates during the lock-in, rent for the remaining lock-in period generally becomes payable and is usually adjusted against the security deposit. Six months on an eleven-month agreement is the most common arrangement in NCR.',
      },
      {
        question: 'Is police verification of tenants mandatory?',
        answer:
          'Yes, in Delhi, Noida, Ghaziabad, Gurugram and most major Indian cities, and the legal obligation rests with the landlord rather than the tenant. Failure to complete it can attract a penalty, and it is the landlord who is liable.\n\nSubmit the tenant verification form with a copy of the rent agreement, the tenant\'s photograph, identity proof and previous address, either at the local police station or through the state police portal. Delhi, Uttar Pradesh and Haryana all accept online submission, and verification usually takes one to two weeks.',
      },
      {
        question: 'Can I use a rent agreement as address proof or to claim HRA?',
        answer:
          'A registered or properly notarised rent agreement on e-stamp paper is widely accepted as address proof for bank accounts, passport applications and utility connections, though the accepting authority has final discretion.\n\nFor HRA claims, employers generally require the rent agreement together with rent receipts. Where annual rent exceeds ₹1 lakh, you must also provide the landlord\'s PAN. Where monthly rent exceeds ₹50,000, the tenant is required to deduct 2% TDS under Section 194-IB.',
      },
      {
        question: 'What happens if the tenant refuses to vacate?',
        answer:
          'The landlord must pursue legal eviction, and self-help remedies such as changing the locks, cutting the electricity or removing belongings are unlawful and expose the landlord to liability.\n\nUnder the Model Tenancy Act, a tenant who overstays pays double the rent for the first two months and four times thereafter, with disputes heard by a dedicated Rent Authority. Where that Act has not been adopted, the matter goes to the civil court under the applicable state Rent Control Act, which can take considerably longer. A clearly drafted agreement with an unambiguous term and notice clause is the best protection available.',
      },
      {
        question: 'What is the Model Tenancy Act, 2021?',
        answer:
          'It is a template law approved by the Union Cabinet in 2021 for states to adopt, intended to modernise India\'s tenancy framework and encourage owners to let vacant property. Its main provisions cap security deposits at two months\' rent for residential and six for commercial premises, require written agreements filed with a Rent Authority, establish dedicated Rent Courts, and set structured penalties for overstaying.\n\nBecause tenancy is a state subject, it applies only where a state has enacted its own version, and adoption has so far been partial. Check the position in your state before relying on its provisions.',
      },
      {
        question: 'Do I need to deduct TDS on rent?',
        answer:
          'If you are an individual or HUF paying monthly rent above ₹50,000, you must deduct TDS at 2% under Section 194-IB. This is deducted once a year, in the last month of the tenancy or the financial year, and deposited using Form 26QC. You then issue Form 16C to your landlord.\n\nBusinesses paying rent above ₹2.4 lakh a year deduct under Section 194-I instead, at 10% for land and building. Missing this obligation attracts interest and penalty, so it is worth confirming your position if your rent is near these thresholds.',
      },
    ],
  },

  // ─── Stamp Duty Calculator ─────────────────────────────────────────────
  'stamp-duty-calculator': {
    intro: {
      heading: 'Understanding Stamp Duty & Property Registration in India',
      paragraphs: [
        'Stamp duty and registration charges constitute the single largest mandatory closing cost when purchasing immovable property in India. Levied under the Indian Stamp Act, 1899 and respective state amendments, stamp duty is a legal tax paid to the state government to validate the transfer of property ownership in public land records.',
        'Because stamp duty is a state subject, rates vary considerably across India — ranging from 4% in Delhi for women to 7% in Uttar Pradesh and Haryana, plus an additional 1% to 2% in registration fees. Crucially, stamp duty must be paid entirely out of pocket from the buyer’s own savings, as banks are legally barred under RBI guidelines from funding statutory taxes within a home loan.',
        'This calculator computes the precise stamp duty, registration fee, and municipal cess across all Indian states, incorporates female buyer concessions, and calculates circle rate minimums so you never face shortfalls at the sub-registrar office.',
      ],
    },
    sections: [
      {
        id: 'state-rates-comparison',
        heading: 'Stamp Duty & Registration Rates by State (2025)',
        icon: 'table_chart',
        paragraphs: [
          'State governments periodically revise stamp duty rates and gender concessions to stimulate female property ownership and urban development. Below are the prevailing rates for major states.',
        ],
        table: {
          caption: 'Prevailing Stamp Duty & Registration Rates across Indian States',
          headers: ['State / Region', 'Male Buyer', 'Female Buyer', 'Joint Ownership', 'Registration Fee'],
          rows: [
            ['Uttar Pradesh (Noida / Gr. Noida)', '7.0%', '6.0% (1% Rebate)', '6.5%', '1.0% of property value'],
            ['Haryana (Gurugram / Faridabad)', '7.0% (Urban)', '5.0% (2% Rebate)', '6.0%', 'Tiered fixed fee (Max ₹50,000)'],
            ['Delhi (NCT)', '6.0%', '4.0% (2% Rebate)', '5.0%', '1.0% of property value'],
            ['Maharashtra (Mumbai / Pune)', '6.0% (incl. 1% Metro Cess)', '5.0% (1% Rebate)', '5.5%', '1.0% (Capped at ₹30,000)'],
            ['Karnataka (Bengaluru)', '5.0% + 12% Cess/Surcharge', '5.0% + 12% Cess', '5.0% + 12% Cess', '1.0% of property value'],
            ['Telangana (Hyderabad)', '6.0% (Stamp + Transfer Duty)', '6.0%', '6.0%', '0.5% of property value'],
            ['Tamil Nadu (Chennai)', '7.0%', '7.0%', '7.0%', '2.0% of property value'],
            ['Rajasthan (Jaipur / Bhiwadi)', '6.0% + 20% Surcharge', '5.0% + 20% Surcharge', '5.5% + Surcharge', '1.0% (Max ₹4 Lakh)'],
            ['Gujarat (Ahmedabad / GIFT City)', '4.9%', '4.9%', '4.9%', '1.0% (0% for Women - 100% Exempt)'],
          ],
        },
      },
      {
        id: 'gender-benefits',
        heading: 'Women Buyer Concessions & Tax Incentives',
        icon: 'female',
        paragraphs: [
          'Most Indian states offer significant stamp duty concessions (typically 1% to 2%) when a residential property is registered in the name of a woman, or jointly with a woman as the primary or co-owner.',
        ],
        bullets: [
          {
            title: 'Substantial Capital Savings',
            body: 'On a ₹1.5 Crore apartment in Gurugram, a male buyer pays 7% stamp duty (₹10.5 Lakh), whereas a female buyer pays 5% (₹7.5 Lakh), saving an immediate ₹3 Lakh at registration.',
          },
          {
            title: 'Lower Home Loan Interest Rates',
            body: 'Leading public and private sector banks (SBI, HDFC, ICICI) offer a 5 to 10 bps (0.05% - 0.10%) discount on home loan interest rates for female primary borrowers.',
          },
          {
            title: 'Doubled Tax Benefits on Joint Registration',
            body: 'When registered jointly by a husband and wife who are co-borrowers on the home loan, both can claim up to ₹2 Lakh each under Section 24(b) (₹4 Lakh total) and up to ₹1.5 Lakh each under Section 80C (₹3 Lakh total).',
          },
        ],
      },
      {
        id: 'circle-rate-mechanics',
        heading: 'Agreement Value vs. Circle Rate Valuation',
        icon: 'balance',
        paragraphs: [
          'Stamp duty is legally payable on whichever is higher: the actual transaction/agreement value or the government-notified minimum circle rate (also known as guidance value or ready reckoner rate).',
          'If the circle rate exceeds the sale price, stamp duty must still be paid on the higher circle rate. Furthermore, under Section 56(2)(x) of the Income Tax Act, the differential amount between the circle rate and the sale price is treated as taxable "income from other sources" in the hands of the buyer if the gap exceeds 10%.',
        ],
      },
      {
        id: 'tax-deduction-80c',
        heading: 'Income Tax Deductions on Stamp Duty',
        icon: 'savings',
        bullets: [
          {
            title: 'Section 80C Claim',
            body: 'Under Section 80C of the Income Tax Act (Old Tax Regime), buyers can claim a tax deduction of up to ₹1,50,000 for stamp duty and registration fees paid during the financial year of purchase.',
          },
          {
            title: 'One-Time Deduction Window',
            body: 'This deduction can only be claimed in the financial year in which the stamp duty was actually paid. It cannot be carried forward to subsequent assessment years.',
          },
          {
            title: 'Lock-in Period Condition',
            body: 'The property must not be sold within 5 years of taking possession. If sold before 5 years, all Section 80C deductions claimed for stamp duty will be revoked and added back to your taxable income in the year of sale.',
          },
        ],
      },
      {
        id: 'e-stamping-process',
        heading: 'The E-Stamping & Registration Workflow',
        icon: 'verified_user',
        paragraphs: [
          'Physical non-judicial stamp papers have been largely replaced across India with secure SHCIL (Stock Holding Corporation of India Limited) E-Stamping and State Government Revenue Portals (such as IGRSUP in UP and Jamabandi in Haryana).',
        ],
        bullets: [
          {
            title: '1. Drafting the Conveyance / Sale Deed',
            body: 'Drafting the final deed incorporating clear title history, consideration amount, PAN numbers, property boundaries, and RERA registration details.',
          },
          {
            title: '2. Generating E-Stamp Certificate',
            body: 'Purchasing the digital e-stamp certificate from authorized bank branches or online SHCIL portals bearing a unique certificate identifier and QR code.',
          },
          {
            title: '3. Paying Registration Fees Online',
            body: 'Paying statutory registration fees via the state treasury portal and booking an appointment slot at the jurisdictional Sub-Registrar Office (SRO).',
          },
          {
            title: '4. Biometric Execution at Sub-Registrar',
            body: 'Physical appearance of Buyer, Seller, and two witnesses with Aadhaar verification and thumb impression capture at the Sub-Registrar office.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is stamp duty and why is it mandatory?',
        answer:
          'Stamp duty is a statutory tax levied by state governments under the Indian Stamp Act, 1899 on real estate transaction documents. Paying stamp duty legally validates property ownership and ensures the Sale Deed is admissible as valid evidence in a court of law. Without paying full stamp duty, the property cannot be registered in government land records.',
      },
      {
        question: 'How is stamp duty calculated on property in Uttar Pradesh (Noida / Greater Noida)?',
        answer:
          'In Uttar Pradesh, the standard stamp duty is 7% for male buyers and 6% for female buyers (1% rebate). For joint ownership (male + female), the rate is 6.5%. An additional 1% of the property value is charged as the registration fee. The duty is calculated on the higher of the agreed sale consideration or the total circle rate value.',
      },
      {
        question: 'What is the stamp duty rate in Haryana (Gurugram / Faridabad)?',
        answer:
          'In Haryana urban municipal areas (like Gurugram), stamp duty is 7% for male buyers, 5% for female buyers (2% rebate), and 6% for joint ownership. In rural/panchayat areas, the rate is 5% for men and 3% for women. Unlike other states with a 1% registration fee, Haryana charges a tiered fixed registration fee capped at ₹50,000 for properties valued above ₹25 Lakh.',
      },
      {
        question: 'Can stamp duty be included in my bank home loan?',
        answer:
          'No. As per Reserve Bank of India (RBI) regulatory directives, commercial banks and NBFCs are strictly prohibited from funding stamp duty, registration fees, and other statutory taxes within the sanctioned home loan. The buyer must fund 100% of the stamp duty from their own personal savings prior to registry.',
      },
      {
        question: 'What happens if I pay stamp duty below the circle rate?',
        answer:
          'If you register a property below the government circle rate, the Sub-Registrar will initiate a deficit stamp duty recovery proceeding with penalties under Section 47A. Additionally, under Section 56(2)(x) of the Income Tax Act, the difference between the circle rate and transaction price is treated as taxable income in the buyer’s hands.',
      },
      {
        question: 'Can I claim tax deduction for stamp duty under Section 80C?',
        answer:
          'Yes. Under Section 80C of the Income Tax Act (Old Tax Regime), an individual or HUF can claim a deduction of up to ₹1.5 Lakh for stamp duty and registration fees paid during the financial year of purchase. If buying jointly, both co-owners can claim up to ₹1.5 Lakh each, provided they contributed toward the payment.',
      },
      {
        question: 'Is stamp duty refundable if the property deal is cancelled?',
        answer:
          'Yes, in most states, unutilized e-stamps can be surrendered for a refund within 6 months from the date of purchase, subject to an administrative deduction of 10% to 20% by the State Revenue Department. Once a Sale Deed is formally registered at the Sub-Registrar, stamp duty cannot be refunded.',
      },
      {
        question: 'What is the difference between Stamp Duty and Registration Fee?',
        answer:
          'Stamp duty is a tax on the legal transfer deed that confers property ownership validity, typically ranging from 4% to 7% of property value. The registration fee is a processing fee paid to the Sub-Registrar Office for archiving the deed into public land records, usually 1% or a capped amount.',
      },
      {
        question: 'Do resale properties attract GST along with stamp duty?',
        answer:
          'No. Resale properties and ready-to-move properties with an Occupancy Certificate (OC) are completely exempt from Goods and Services Tax (GST). Buyers only pay Stamp Duty and Registration fees. GST (5% for standard residential, 1% for affordable) applies only to under-construction properties.',
      },
      {
        question: 'How do I purchase e-stamp paper online?',
        answer:
          'E-stamp certificates can be generated online through the official Stock Holding Corporation of India Limited (SHCIL) portal (shcilestamp.com) or authorized bank branches (SBI, PNB, Canara Bank, HDFC) and state revenue portals by entering buyer/seller details, PAN numbers, and property identification.',
      },
    ],
  },

  // ─── Property Rates & Trends ───────────────────────────────────────────
  'property-rates': {
    intro: {
      heading: 'Real Estate Price Trends & Micro-Market Intelligence',
      paragraphs: [
        'Real estate pricing in India is intensely localized. Two residential complexes separated by just three kilometers can command a 40% price difference based on metro connectivity, developer delivery track record, master plan density, and infrastructure milestones.',
        'FiveX Growth Realty’s Property Rates & Price Trends tool aggregates actual registered transaction values, builder price revisions, and secondary market resale figures across key micro-markets in Delhi NCR, Noida, Greater Noida, Yamuna Expressway, and Gurugram.',
        'Use this tool to track quarterly rate movements, 1-year, 3-year, and 5-year CAGR appreciation trajectories, gross rental yields, and benchmark project rate cards before negotiating your next property acquisition.',
      ],
    },
    sections: [
      {
        id: 'appreciation-drivers',
        heading: 'What Drives Real Estate Appreciation in NCR',
        icon: 'trending_up',
        bullets: [
          {
            title: 'Infrastructure Catalysts & Commute Corridors',
            body: 'Mega projects like Noida International Airport (Jewar), Dwarka Expressway, FNG Corridor, and Delhi-Mumbai Expressway fundamentally compress travel times and catalyze 15% to 25% annualized price surges.',
          },
          {
            title: 'Commercial Density & Job Creation',
            body: 'Micro-markets proximate to operational Grade-A tech parks (Advant Navis, DLF Cyber City, Sector 62 IT Hub) sustain consistent 3.5% to 4.5% rental yields and strong end-user absorption.',
          },
          {
            title: 'Low-Density vs. High-Density Master Plans',
            body: 'Sectors designed with 70–80% open green space and lower Floor Area Ratio (such as Sector 150 Noida) appreciate faster in the luxury resale market than congested high-density layouts.',
          },
          {
            title: 'Developer Tier & Construction Quality',
            body: 'Grade A developers with zero debt and timely delivery track records command a 15% to 20% premium over regional builders due to buyer flight to safety.',
          },
        ],
      },
      {
        id: 'ncr-rates-table',
        heading: 'Micro-Market Benchmark Rates & Rental Yields',
        icon: 'dataset',
        paragraphs: [
          'A comparative benchmark of average rates per square foot, 3-year capital growth, and gross rental yields across prominent Delhi NCR growth corridors.',
        ],
        table: {
          caption: 'Delhi NCR Micro-Market Rate Card (2024–2025)',
          headers: ['Micro-Market / Sector', 'Avg. Price (₹/sq.ft)', 'Price Range (₹/sq.ft)', '3-Year Growth', 'Gross Rental Yield'],
          rows: [
            ['Noida Sector 150 (Expressway)', '₹11,200', '₹9,500 – ₹14,800', '+52.0%', '3.4%'],
            ['Noida Sector 137 (Metro Corridor)', '₹8,400', '₹7,200 – ₹10,200', '+38.5%', '3.8%'],
            ['Noida Sector 75 – 78 (Central)', '₹9,600', '₹8,100 – ₹12,400', '+44.0%', '3.9%'],
            ['Noida Extension (TechZone 4)', '₹6,800', '₹5,400 – ₹8,800', '+58.0%', '4.2%'],
            ['Pari Chowk & Greater Noida Alpha', '₹6,200', '₹4,800 – ₹8,200', '+41.0%', '4.5%'],
            ['Yamuna Expressway (YEIDA Sectors)', '₹7,800', '₹5,900 – ₹11,500', '+88.0%', '2.8%'],
            ['Golf Course Road (Gurugram)', '₹21,500', '₹16,000 – ₹38,000', '+72.0%', '2.7%'],
            ['Dwarka Expressway (Gurugram)', '₹14,500', '₹11,000 – ₹21,000', '+79.0%', '3.2%'],
            ['Indirapuram / Vaishali (Ghaziabad)', '₹7,600', '₹6,200 – ₹9,800', '+36.0%', '4.1%'],
          ],
        },
      },
      {
        id: 'carpet-vs-super',
        heading: 'Pricing Discrepancies: Carpet Area vs. Super Area',
        icon: 'square_foot',
        paragraphs: [
          'Under RERA regulations, all developers must price and sell units on RERA Carpet Area. However, legacy resale listings and brokers frequently quote rates on Super Built-Up Area (which includes common lobbies, clubhouses, and elevators).',
          'A flat listed at ₹7,000 per sq.ft super area with 35% loading actually costs ₹10,769 per sq.ft of real usable carpet area. Always calculate the net price on carpet area to perform apples-to-apples price comparisons.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How are property rates determined in a micro-market?',
        answer:
          'Property rates are governed by supply-demand dynamics, circle rate baselines, infrastructure connectivity (metro, expressways, airports), civic amenities (schools, hospitals), master-plan density, and developer brand equity. Secondary market rates reflect actual registry data from the Sub-Registrar Office.',
      },
      {
        question: 'Which corridor in Delhi NCR has the highest capital growth potential?',
        answer:
          'Yamuna Expressway (YEIDA sectors) and Dwarka Expressway have recorded the highest 3-year growth (+75% to +88%) driven by Jewar Airport commercial operations, Film City development, and seamless IGI Airport connectivity. In Noida, Sector 150 and Sector 140A are leading commercial and residential growth.',
      },
      {
        question: 'What is a healthy rental yield for residential property in NCR?',
        answer:
          'Residential rental yields in NCR typically range from 2.8% to 4.5% gross. High-density family hubs like Greater Noida West (Noida Extension) and Indirapuram offer the highest rental yields (4.0% – 4.5%), while ultra-luxury corridors like Golf Course Road yield lower percentages (2.5% – 3.0%) but deliver immense capital growth.',
      },
      {
        question: 'Why do rates vary between two towers in the same society?',
        answer:
          'Factors such as Floor Rise Charges (PLC), park-facing vs. road-facing orientation, corner unit ventilation, penthouse specifications, and tower possession phase cause 10% to 20% price variations within the exact same project.',
      },
      {
        question: 'How often are circle rates revised in Noida and Gurugram?',
        answer:
          'State revenue departments review circle rates annually (typically in August in UP and April/October in Haryana). When circle rates rise, stamp duty costs increase and property base valuations adjust upward.',
      },
      {
        question: 'What is CAGR in real estate price trends?',
        answer:
          'Compound Annual Growth Rate (CAGR) measures the geometric mean annualized rate of return on property price appreciation over a multi-year period (e.g. 3 or 5 years), smoothing out temporary quarterly market fluctuations.',
      },
    ],
  },

  // ─── Price Heatmap ─────────────────────────────────────────────────────
  'price-heatmap': {
    intro: {
      heading: 'Visualizing Real Estate Dynamics Across Delhi NCR',
      paragraphs: [
        'Traditional property listings give you isolated numbers, but they fail to show the bigger geographic picture. A price heatmap visualizes price clusters, affordability belts, high-yield zones, and rapid-growth infrastructure corridors at a single glance.',
        'Whether you are an investor looking for high rental yield (>4%) in student/IT zones or an end-user searching for a green family neighborhood under ₹10,000/sq.ft, this visual heatmap categorizes sectors across Noida, Greater Noida, Yamuna Expressway, Gurugram, and Ghaziabad.',
        'Toggle between Capital Value, Rental Yield, and 3-Year Appreciation metrics to uncover undervalued micro-markets primed for next-stage growth.',
      ],
    },
    sections: [
      {
        id: 'how-to-read-heatmap',
        heading: 'How to Read the Real Estate Heatmap',
        icon: 'palette',
        bullets: [
          {
            title: 'Gold / Burgundy Zones (Ultra Luxury & Prime Core)',
            body: 'Established luxury nodes (₹15,000 – ₹40,000+/sq.ft) like Golf Course Road and Central Noida with low rental yields (2.5% - 3.0%) but immense capital resilience.',
          },
          {
            title: 'Emerald Green Zones (High Yield & Rental Demand)',
            body: 'Affordable and mid-market hubs (₹5,500 – ₹9,000/sq.ft) like Noida Extension and Sector 137 delivering 3.8% – 4.5% rental yields driven by working professionals.',
          },
          {
            title: 'Cyan / Electric Blue Zones (Hyper-Growth Corridors)',
            body: 'Infrastructure-fueled sectors along Yamuna Expressway and Dwarka Expressway showing 50%+ 3-year capital appreciation.',
          },
        ],
      },
      {
        id: 'heatmap-investment-strategies',
        heading: 'Strategic Real Estate Playbooks by Zone',
        icon: 'psychology',
        table: {
          caption: 'Investment Strategy Matrix Based on Heatmap Metrics',
          headers: ['Target Strategy', 'Recommended Heatmap Zones', 'Typical Budget', 'Expected Return Horizon'],
          rows: [
            ['High Rental Cash Flow', 'Noida Extension, Sector 137, Indirapuram', '₹45L – ₹90L', '3.8% – 4.5% yield + 8% annual appreciation'],
            ['Aggressive Capital Growth', 'Yamuna Expressway (YEIDA), Sector 150', '₹70L – ₹2 Cr', '15% – 25% CAGR over 5–7 year horizon'],
            ['Wealth Preservation & Luxury', 'Golf Course Ext, DLF Phase 5, Central Noida', '₹3 Cr – ₹15 Cr+', 'Stable prime asset with high liquidity'],
            ['Early Infrastructure Entry', 'New Noida, Jewar Airport Aerocity, FNG', '₹35L – ₹80L', 'Pre-possession appreciation around milestone openings'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'What is a real estate price heatmap?',
        answer:
          'A price heatmap is an interactive data visualization tool that color-codes geographical micro-markets based on numerical values such as average price per square foot, gross rental yield percentage, or historical appreciation rate.',
      },
      {
        question: 'How do I use the heatmap to find high-yield rental properties?',
        answer:
          'Select the "Rental Yield (%)" metric toggle. Areas shaded in emerald green indicate localities where annual rental returns exceed 3.8% of the property value, such as Noida Extension, Sector 137, and Pari Chowk.',
      },
      {
        question: 'Why are rental yields lower in ultra-luxury sectors?',
        answer:
          'In ultra-luxury areas (like Golf Course Road, Gurugram), property purchase prices increase faster than monthly rental rates can keep up, causing gross yield percentages (2.5%–3.0%) to compress even though absolute monthly rents are substantial.',
      },
      {
        question: 'How frequently are heatmap values updated?',
        answer:
          'FiveX Growth Realty updates micro-market pricing data on a quarterly basis using registered sales deed data, developer pricing sheets, and live verified inventory.',
      },
    ],
  },

  // ─── Buyer Guide ───────────────────────────────────────────────────────
  'buyer-guide': {
    intro: {
      heading: 'The Definitive Indian Home Buyer’s Master Roadmap',
      paragraphs: [
        'Purchasing a home in India is one of the most financially and emotionally significant decisions of your life. Yet, a vast number of buyers navigate the complex journey without a structured process — exposing themselves to delayed possession, hidden fees, illegal title defects, and unfavorable payment plans.',
        'This comprehensive 8-stage interactive Buyer Guide provides the exact playbook used by seasoned real estate advisors: from early financial stress-testing and RERA verification to negotiating builder payment plans, conducting 30-point possession snagging, and registering your legal title.',
        'Follow each stage sequentially and use the interactive checklist to ensure total due diligence before signing any agreement or transferring funds.',
      ],
    },
    sections: [
      {
        id: 'eight-stages',
        heading: 'The 8 Stages of Property Acquisition',
        icon: 'alt_route',
        bullets: [
          {
            title: 'Stage 1: Financial Feasibility & Real Budgeting',
            body: 'Calculate all-in budget including 20% down payment, 7% stamp duty, 5% GST, interior furnishings, and maintain an untouched 6-month emergency reserve.',
          },
          {
            title: 'Stage 2: Micro-Market & Locality Due Diligence',
            body: 'Assess water supply, electricity backup reliability, traffic bottlenecks, master-plan zoning, and social infrastructure (schools, healthcare) within a 5 km radius.',
          },
          {
            title: 'Stage 3: Builder Track Record & RERA Scrutiny',
            body: 'Verify the mandatory UP-RERA / HRERA registration number, check past delivery timelines, promoter debt levels, and review verified quarterly progress reports.',
          },
          {
            title: 'Stage 4: Legal Title & Encumbrance Verification',
            body: 'Demand the 30-year chain of title, master layout sanction, environmental clearance, fire NOC, and bank approval (APF) code.',
          },
          {
            title: 'Stage 5: Payment Plan Selection & Builder Negotiation',
            body: 'Compare Construction-Linked Plans (CLP), Subvention / No-EMI schemes, and Time-Linked plans. Negotiate free car parking or PLC waivers.',
          },
          {
            title: 'Stage 6: Home Loan Sanction & Disbursement',
            body: 'Compare repo-linked floating rate loans across public and private lenders. Ensure loan sanction prior to paying the 10% booking advance.',
          },
          {
            title: 'Stage 7: Agreement to Sale (ATS) Vetting',
            body: 'Ensure the Builder-Buyer Agreement contains symmetrical penalty clauses for delays, unambiguous carpet area definitions, and zero forfeiture traps.',
          },
          {
            title: 'Stage 8: Pre-Possession Snagging & Sub-Registrar Registration',
            body: 'Conduct a thorough civil, plumbing, electrical, and measurement inspection before issuing the final disbursement and executing the registered Sale Deed.',
          },
        ],
      },
      {
        id: 'essential-checklist',
        heading: 'Essential Document Verification Checklist',
        icon: 'checklist',
        table: {
          caption: 'Mandatory Documents to Inspect Before Buying Property',
          headers: ['Document Name', 'Issuing Authority', 'What It Proves'],
          rows: [
            ['RERA Registration Certificate', 'State RERA Authority', 'Project is approved and legally authorized for sale'],
            ['Title Deed / Mother Deed', 'Sub-Registrar Office', 'Legal ownership history for past 30 years with clear chain of transfer'],
            ['Sanctioned Building Plan', 'Development Authority (NOIDA/YEIDA/DDA)', 'Approved floors, FAR limits, and structural compliance'],
            ['Encumbrance Certificate (EC)', 'Sub-Registrar Office', 'Property is free from legal dues, mortgages, or court attachments'],
            ['Occupancy Certificate (OC)', 'Local Municipal Authority', 'Building is fit for habitation; civic water/power connections enabled'],
            ['No Objection Certificates (NOCs)', 'Fire, Airport, Pollution Board', 'Environmental and safety clearances'],
            ['Bank Approval (APF Code)', 'Leading Banks (SBI, HDFC, ICICI)', 'Bank has vetted legal title and approved property for loans'],
          ],
        },
      },
      {
        id: 'red-flags',
        heading: 'Critical Red Flags to Watch Out For',
        icon: 'warning',
        bullets: [
          {
            title: 'Pre-launch or "Soft-launch" Bookings Without RERA Number',
            body: 'Selling or marketing unapproved real estate projects without an active RERA registration is strictly illegal under Section 3 of RERA Act 2016.',
          },
          {
            title: 'Asymmetrical Penalty Clauses in Builder-Buyer Agreements',
            body: 'Agreements charging buyers 18% interest for payment delays but offering only ₹5/sq.ft (approx 2%–3%) to buyers for possession delays. RERA mandates equal interest rates for both parties.',
          },
          {
            title: 'Taking Possession on "Fit-out" Without Occupancy Certificate (OC)',
            body: 'Moving into a flat on an informal fit-out possession before the developer receives the official Occupancy Certificate is legally hazardous and renders the property un-registrable.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is RERA and why is it crucial for home buyers?',
        answer:
          'The Real Estate (Regulation and Development) Act, 2016 (RERA) protects home buyers against project delays, false marketing, and fund diversion. It mandates that developers deposit 70% of buyer collections into a dedicated escrow account for construction, quote prices strictly on carpet area, and rectify construction defects free of cost for 5 years.',
      },
      {
        question: 'What is the ideal payment plan for under-construction property?',
        answer:
          'A Construction-Linked Plan (CLP) is the safest payment structure. In a CLP, loan disbursements and installments are released only when specific construction milestones (e.g. casting of 5th floor slab, brickwork, plaster) are certified by an architect.',
      },
      {
        question: 'What is the difference between an Occupancy Certificate (OC) and a Completion Certificate (CC)?',
        answer:
          'A Completion Certificate (CC) certifies that the builder constructed the project in accordance with approved building plans. An Occupancy Certificate (OC) certifies that the building complies with all health, sanitation, and safety norms and is officially certified safe for human habitation. You cannot legally register a flat without an OC.',
      },
      {
        question: 'How much total cash reserve do I need before booking a home?',
        answer:
          'You should hold at least 25% to 30% of the property value in liquid funds. This covers the mandatory 10%–20% loan down payment, 6%–8% stamp duty and registration fees, 5% GST (if under-construction), society club/IFMS corpus charges, and basic interior costs.',
      },
      {
        question: 'Can a builder change the layout plan without buyer consent?',
        answer:
          'No. Under Section 14 of RERA, a developer cannot make any additions or alterations to sanctioned building plans and common areas without the prior written consent of at least two-thirds (66.7%) of all allottees in the project.',
      },
    ],
  },

  // ─── Title Search & Encumbrance Check ──────────────────────────────────
  'title-search': {
    intro: {
      heading: 'Property Title Verification & 30-Year Chain-of-Title Audit',
      paragraphs: [
        'In India, land records operate under the principle of "presumptive title" (the registration of a sale deed registers the transaction, not the absolute ownership title guaranteed by the state). Therefore, verifying that the seller has an unblemished, legally marketable title is the buyer’s sole legal responsibility.',
        'A comprehensive Title Search traces the complete chain of ownership across the past 30 years to ensure that previous owners transferred title legitimately, that all original title deeds are accounted for, and that no undisclosed mortgages, pending litigations, or ancestral inheritance claims encumber the property.',
        'Use this tool to generate an instant title risk assessment and commission a certified 30-Year Title Due Diligence Report from experienced real estate advocates.',
      ],
    },
    sections: [
      {
        id: 'title-chain-importance',
        heading: 'Why a 30-Year Chain of Title is Legally Required',
        icon: 'history_edu',
        paragraphs: [
          'Under the Limitation Act, 1963, the statutory limitation period for filing suits concerning government claims and adverse possession claims on immovable property is 30 years. A thorough title search must examine every registered transaction spanning three decades.',
        ],
        bullets: [
          {
            title: 'Original Mother Deed Verification',
            body: 'Examining the initial government allotment, patta, or conveyance deed from the development authority (NOIDA, YEIDA, DDA, HUDA) to the first owner.',
          },
          {
            title: 'Unbroken Sequence of Conveyance Deeds',
            body: 'Ensuring there are no missing links or unregistered General Power of Attorney (GPA) transfers between successive owners.',
          },
          {
            title: 'Encumbrance Certificate (Form 15 & Form 16)',
            body: 'Verifying with the Sub-Registrar that no mortgages, court attachments, or long-term leaseholds are registered against the property.',
          },
          {
            title: 'Revenue Records & Mutation Extract (Jamabandi / Khata)',
            body: 'Confirming that the seller’s name is formally updated in municipal and revenue records for property tax assessment.',
          },
        ],
      },
      {
        id: 'common-title-defects',
        heading: 'Frequent Title Defects Uncovered in NCR',
        icon: 'gavel',
        table: {
          caption: 'High-Risk Title Flaws & Legal Ramifications',
          headers: ['Title Defect', 'How It Happens', 'Risk to Buyer'],
          rows: [
            ['Equitable Bank Mortgage', 'Owner took loan by depositing original deeds; sells on duplicate copies', 'Bank can seize and auction the property under SARFAESI Act'],
            ['Undivided Coparcenary Rights', 'Ancestral property sold without consent of all legal heirs or minor children', 'Excluded heirs can file a partition suit within 12 years to void sale'],
            ['Unauthorized GPA Sale', 'Sale executed solely on General Power of Attorney without registered Sale Deed', 'Supreme Court (Suraj Lamp case) ruled GPA is not a valid title transfer'],
            ['Authority Dues / Demolition Notice', 'Unapproved structural changes or unpaid lease rent to NOIDA/YEIDA', 'Authority can cancel the allotment or seal the premises'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'What is a Title Search Report in real estate?',
        answer:
          'A Title Search Report is a formal legal due diligence document prepared by an advocate after searching the jurisdictional Sub-Registrar records and municipal registers for 13 to 30 years. It verifies whether the seller holds a clear, marketable title free from mortgages, liens, and court disputes.',
      },
      {
        question: 'What is an Encumbrance Certificate (EC)?',
        answer:
          'An Encumbrance Certificate issued by the Sub-Registrar Office documents all registered financial and legal transactions on a property over a specified period. Form 15 lists all registered sale deeds, mortgages, and charges, while Form 16 (Nil Encumbrance Certificate) confirms no transactions are registered.',
      },
      {
        question: 'What should I do if the original title deed is lost?',
        answer:
          'If the seller lost the original title deed, they must: (1) Lodge a police First Information Report (FIR), (2) Publish public loss notices in two leading newspapers (English and regional language), (3) Obtain a certified copy from the Sub-Registrar, and (4) Execute a registered indemnity bond in favor of the buyer.',
      },
      {
        question: 'Does a bank home loan approval guarantee a clear title?',
        answer:
          'While banks conduct their own legal audit before approving loans, bank empanelled lawyers work to protect the bank’s collateral interest, not the buyer’s holistic legal position. Conducting independent buyer-side title verification is always recommended.',
      },
    ],
  },

  // ─── Litigation Search ─────────────────────────────────────────────────
  'litigation-search': {
    intro: {
      heading: 'Court Litigation, NCLT Insolvency & Dispute Due Diligence',
      paragraphs: [
        'A property may appear physically complete and possess clean-looking paperwork, yet be embroiled in a silent court dispute, debt recovery tribunal proceeding, or developer insolvency case that freezes ownership transfers indefinitely.',
        'Under the doctrine of "Lis Pendens" (Section 52 of the Transfer of Property Act, 1882), any property transaction executed while a court suit is pending is legally subordinate to the final court judgment. If the seller loses the lawsuit, the buyer loses their entire ownership claim.',
        'Our Litigation Search engine and advocate network screens High Courts, District Courts, State RERA Benches, NCLT (National Company Law Tribunal), and NCDRC (Consumer Forum) to detect disputes before you hand over any advance token.',
      ],
    },
    sections: [
      {
        id: 'court-jurisdictions',
        heading: 'Tribunals and Courts Screened in Due Diligence',
        icon: 'balance',
        bullets: [
          {
            title: '1. National Company Law Tribunal (NCLT / IBC)',
            body: 'Checking if financial creditors or home buyer associations have initiated Corporate Insolvency Resolution Process (CIRP) against the developer.',
          },
          {
            title: '2. State RERA Authorities & Appellate Tribunals',
            body: 'Searching non-compliance recovery certificates (RC), project deregistration orders, and penalty proceedings on UP-RERA and HRERA portals.',
          },
          {
            title: '3. High Court & District Civil Courts',
            body: 'Searching e-Courts records for injunction orders, land acquisition challenges, specific performance suits, and partition disputes.',
          },
          {
            title: '4. Debt Recovery Tribunals (DRT / SARFAESI)',
            body: 'Screening bank recovery notices and attachment orders on project land or individual inventory.',
          },
        ],
      },
      {
        id: 'nclt-risks',
        heading: 'Understanding NCLT Insolvency Risks for Home Buyers',
        icon: 'crisis_alert',
        paragraphs: [
          'Under the Insolvency and Bankruptcy Code (IBC), 2016, home buyers are recognized as "financial creditors in a class". However, if an insolvency application is admitted against a builder, a statutory moratorium immediately takes effect: all ongoing construction halts, bank accounts freeze, and control passes to an Interim Resolution Professional (IRP).',
          'Purchasing a flat in an NCLT-admitted project without Resolution Professional clearance is legally invalid and leaves the buyer with no immediate possession rights.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is Lis Pendens in property transactions?',
        answer:
          'Lis Pendens (Section 52, Transfer of Property Act) states that transfer of property under active litigation cannot prejudice the rights of any party under the court decree. If you buy a property involved in an active lawsuit, you are bound by whatever judgment the court delivers, even if you were unaware of the suit.',
      },
      {
        question: 'How do I check if a builder has cases in NCLT?',
        answer:
          'You can search the official NCLT portal (nclt.gov.in) and IBBI portal (ibbi.gov.in) using the builder’s registered company name and Corporate Identification Number (CIN) to verify whether any Section 7 or Section 9 CIRP petitions are admitted.',
      },
      {
        question: 'Can a property with a pending RERA complaint be sold?',
        answer:
          'Yes, unless the RERA authority has issued an explicit interim restraining order or Attachment Order on the specific unit or bank accounts of the promoter.',
      },
      {
        question: 'What is a Recovery Certificate (RC) issued by RERA?',
        answer:
          'When a promoter fails to refund money or pay delay compensation ordered by RERA, the authority issues a Recovery Certificate to the District Magistrate (DM) to recover the amount as arrears of land revenue through bank account attachment or property auction.',
      },
    ],
  },

  // ─── Property Legal Services ───────────────────────────────────────────
  'property-legal-services': {
    intro: {
      heading: 'Comprehensive Real Estate Legal Advisory & Drafting Hub',
      paragraphs: [
        'Real estate documentation requires meticulous legal precision. A single ambiguous clause in a Builder-Buyer Agreement or an improperly stamped Power of Attorney can trigger years of litigation and massive financial liabilities.',
        'FiveX Growth Realty provides end-to-end legal support through a dedicated panel of specialized property advocates. We handle agreement drafting, conveyance deed vetting, Sub-Registrar execution, property mutation, and RERA grievance resolution.',
        'Explore our transparent legal service packages below, request bespoke drafting, or schedule an immediate consultation with an advocate.',
      ],
    },
    sections: [
      {
        id: 'service-packages',
        heading: 'Specialized Legal Services & Drafting Packages',
        icon: 'assignment',
        table: {
          caption: 'Standard Real Estate Legal Service Packages & Turnaround Times',
          headers: ['Service Package', 'Scope of Work', 'Deliverables', 'Standard Turnaround'],
          rows: [
            ['Agreement to Sale (ATS) Vetting', 'Clause-by-clause scrutiny of builder/seller agreement, penalty leveling, lock-in terms', 'Redlined draft with legal risk advisory note', '24 – 48 Hours'],
            ['Sale Deed Drafting & Registration', 'Complete Sale/Conveyance Deed drafting, e-stamp calculation, Sub-Registrar appointment', 'Registered Sale Deed with physical assistance', '2 – 3 Working Days'],
            ['30-Year Title Due Diligence', 'Search of Sub-Registrar records, Encumbrance Certificate, mutation check, encumbrance audit', 'Certified 30-Year Title Search Report', '3 – 5 Working Days'],
            ['Property Mutation (Khata Transfer)', 'Filing mutation application with NOIDA/YEIDA/DDA/MCG, document submission, follow-up', 'Updated Mutation Certificate / Khata Extract', '15 – 25 Working Days'],
            ['Gift Deed / Relinquishment Deed', 'Drafting family settlement deeds, e-stamping, and execution at Sub-Registrar', 'Registered transfer deed', '2 Working Days'],
            ['RERA Complaint Filing & Representation', 'Drafting Form M / Form N complaints, evidence compilation, advocate representation', 'RERA case filing & hearing advocacy', 'Case Dependent'],
          ],
        },
      },
      {
        id: 'difference-ats-sale-deed',
        heading: 'Difference Between Agreement to Sale and Sale Deed',
        icon: 'compare',
        paragraphs: [
          'An Agreement to Sale (ATS) is an agreement promising to transfer property in the future upon satisfaction of agreed terms (e.g. loan disbursement, possession). It creates a right to obtain another document.',
          'A Sale Deed is the actual conveyance instrument that transfers absolute ownership rights from seller to buyer immediately upon registration at the Sub-Registrar Office.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why do I need an independent lawyer when the builder provides standard agreements?',
        answer:
          'Builder-drafted agreements are inherently one-sided, often containing penal interest rates for buyer payment delays, clauses permitting builders to unilaterally alter layouts, extended grace periods, and restrictive refund terms. An independent advocate protects your interests and negotiates protective addendums.',
      },
      {
        question: 'What is Property Mutation and why is it necessary after registration?',
        answer:
          'Registration of a Sale Deed establishes ownership between buyer and seller. Mutation (Khata / Dakhil Kharij) transfers the title in local municipal and revenue records for property tax billing and civic utilities. Without mutation, property tax receipts will continue in the previous owner’s name.',
      },
      {
        question: 'Is a General Power of Attorney (GPA) valid for selling property in India?',
        answer:
          'No. In the landmark judgment Suraj Lamp & Industries v. State of Haryana (2011), the Supreme Court ruled that a General Power of Attorney is not an instrument of conveyance. Immovable property can only be lawfully transferred via a registered Sale Deed.',
      },
      {
        question: 'How do I file a complaint in UP-RERA or HRERA for delayed possession?',
        answer:
          'Complaints are filed online on the respective state RERA portal under Form M (for delay compensation and possession) or Form N (before the Adjudicating Officer for refund with interest). Our legal team drafts the petition, computes compound delay interest, and represents you before the bench.',
      },
    ],
  },

  // ─── Escrow Services ───────────────────────────────────────────────────
  'escrow-services': {
    intro: {
      heading: 'Tripartite Real Estate Digital Escrow Services',
      paragraphs: [
        'In traditional Indian real estate transactions, the buyer faces acute risk when handing over an initial advance token (typically 10% to 20% of property value) before title verification is complete or before the seller clears existing bank mortgages.',
        'If the title turns out to be defective, or if the seller refuses to execute the sale, recovering the advance token requires lengthy civil litigation. Real Estate Escrow eliminates this vulnerability entirely.',
        'Funds deposited by the buyer are held safely in a neutral, RBI-regulated Trustee Escrow Account. The money is only disbursed to the seller in structured milestones once predefined conditions (clean title report, bank NOC, registered Sale Deed) are independently certified.',
      ],
    },
    sections: [
      {
        id: 'how-escrow-works',
        heading: 'The 4-Step Escrow Workflow',
        icon: 'account_tree',
        bullets: [
          {
            title: '1. Tripartite Escrow Agreement',
            body: 'Buyer, Seller, and the regulated Escrow Trustee sign a digital tripartite agreement defining exact release milestones and exit conditions.',
          },
          {
            title: '2. Buyer Deposits Token / Consideration',
            body: 'Buyer deposits the agreed consideration into the designated Escrow Account. Funds are safely held in trust and cannot be touched by either party.',
          },
          {
            title: '3. Milestone Verification & Due Diligence',
            body: 'Advocates verify title documents, obtain bank foreclosure letters, and ensure all conditions precedent are 100% satisfied.',
          },
          {
            title: '4. Milestone Release to Seller',
            body: 'Upon successful execution of the Sale Deed at the Sub-Registrar, the Escrow Trustee immediately releases the funds to the seller’s verified bank account.',
          },
        ],
      },
      {
        id: 'escrow-benefits-table',
        heading: 'Why Both Buyers and Sellers Benefit from Escrow',
        icon: 'handshake',
        table: {
          caption: 'Escrow Protection Matrix for Buyers, Sellers & NRIs',
          headers: ['Stakeholder', 'Key Risk Eliminated', 'Escrow Advantage'],
          rows: [
            ['Property Buyer', 'Loss of token advance if seller defaults or title fails', '100% money back guarantee if seller fails due diligence'],
            ['Property Seller', 'Uncertainty of buyer payment or cheque bouncing at registry', 'Guaranteed payment certainty as funds are pre-deposited in escrow'],
            ['NRI Buyer / Seller', 'Inability to physically oversee multi-stage payments across time zones', 'Completely digital, transparent cross-border milestone execution'],
            ['Mortgaged Resale', 'Complex clearing of seller’s existing home loan before registry', 'Escrow directly pays off seller’s bank to obtain original title deeds'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'What is a Real Estate Escrow account in India?',
        answer:
          'An Escrow Account is a secure financial arrangement where a neutral third-party trustee (authorized by the Reserve Bank of India) holds property transaction funds in trust until both buyer and seller fulfill their mutual contractual conditions.',
      },
      {
        question: 'What happens to my advance money if the property title fails due diligence?',
        answer:
          'If the property fails title verification, encumbrance checks, or if the seller fails to obtain bank NOCs within the agreed timeline, the Escrow Trustee automatically refunds 100% of the deposited funds back to the buyer’s bank account with zero forfeiture.',
      },
      {
        question: 'Is real estate escrow legal and regulated in India?',
        answer:
          'Yes. Escrow services are fully governed under the Indian Contract Act, 1872 and operated through SEBI-registered trustees and RBI-scheduled commercial banks (such as ICICI Bank, Axis Bank, and Yes Bank). RERA also mandates project-level escrow accounts for developers.',
      },
      {
        question: 'How much do escrow services cost?',
        answer:
          'Escrow fees typically range from 0.1% to 0.25% of the transaction value (or a transparent flat fee starting around ₹15,000 for standard residential transactions), which is often split equally between buyer and seller.',
      },
      {
        question: 'Can NRIs use escrow for buying or selling property in India?',
        answer:
          'Yes. Escrow is especially popular among Non-Resident Indians (NRIs) because it allows secure milestone-based fund transfers complying with FEMA regulations, NRE/NRO account rules, and Section 195 TDS deductions without requiring physical presence.',
      },
    ],
  },
};

export const getToolContent = (slug: string): ToolContent | undefined => toolContent[slug];

