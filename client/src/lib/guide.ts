// Extra guide content: fair lobola, other ways to pay, numbers, true stories and
// customs elsewhere. Every figure and story carries its source.

export type Source = { name: string; url?: string };

export const FAIR_LOBOLA = {
  intro:
    "Lobola is meant to honour the bride's family and join two families. Many young men say the numbers keep climbing, and some families now treat it more like a bill than a bond. It's worth talking about openly and kindly.",
  signs: [
    "Her education or upbringing is charged back as a cost to recover, item by item.",
    "New items or amounts appear after a figure was already agreed.",
    "Instalments are refused and the full amount is demanded at once.",
    "The groom is pushed to take a loan, or the couple would start married life in debt.",
    "The amount is compared with what other families got, as if it were a competition.",
  ],
  responses: [
    "Agree a ceiling as a couple first. She can speak to her own family before the talks.",
    "Let your negotiators say it plainly and respectfully: we come with what we have, and we will return.",
    "Ask for instalments. Most families accept a deposit and an agreed date for the rest.",
    "Ask what each item honours. It turns a price list back into a conversation about respect.",
    "Bring an elder the bride's family already trusts. It lowers the temperature.",
    "Avoid high-interest loans. A debt that outlives the celebration helps no one.",
  ],
  balance:
    "Many families keep lobola modest and are flexible. Raising affordability is not an insult when it's done with respect, and a family that values the union will usually meet you halfway.",
  sources: [
    { name: "Mail & Guardian, 'Time to press the reset button on lobola?' (Feb 2022)", url: "https://mg.co.za/2022-02-14-time-to-press-the-reset-button-on-lobola/" },
  ] as Source[],
};

export const ALTERNATIVES = [
  {
    title: "Pay in instalments",
    text: "The most common route. Pay a deposit, agree what remains and a date to return. Write it down so both sides remember the same thing.",
  },
  {
    title: "Groom pays for the wedding",
    text: "Some families agree a smaller lobola because the groom's side carries the wedding costs instead. Agree it openly during the talks.",
  },
  {
    title: "Share the celebration costs",
    text: "Both families contribute to the feast and gifts, so no single side carries everything.",
  },
  {
    title: "A token amount, honoured in full",
    text: "Some families accept a token payment and acknowledge the full count in words, especially when the couple is young or starting out.",
  },
  {
    title: "Live cattle, cash or a mix",
    text: "Families can agree actual cattle, cash per cow, or some of each. Check today's cattle prices before agreeing a value.",
  },
  {
    title: "Invest in the couple's future",
    text: "Part of the agreed value can go toward the couple's home or something the bride's family needs, if both families agree.",
  },
];

export const LEGAL_NOTE = {
  text:
    "The Recognition of Customary Marriages Act sets no lobola amount. Courts look at whether the families agreed and followed their customs, and they can be flexible: in Mbungela v Mkabi (2019) the Supreme Court of Appeal held that the handing over of the bride is not an absolute requirement and can be waived by agreement. This is general information, not legal advice.",
  source: { name: "Mbungela v Mkabi [2019] ZASCA 134, summary by Schindlers", url: "https://www.schindlers.co.za/mbungela-another-v-mkabi-others-820-2018-2019-zasca-134/" } as Source,
};

export type Stat = { figure: string; label: string; source: Source; note?: string };

export const STATS: Stat[] = [
  {
    figure: "2 634",
    label: "customary marriages registered in 2024, down 25.5% from 3 537 in 2023",
    note: "Many customary marriages are never registered, so the real number is higher.",
    source: { name: "Stats SA via The Citizen, Mar 2026", url: "https://citizen.co.za/news/south-africa/fewer-south-africans-choosing-customary-marriage-here-are-the-provinces-with-the-most-decline" },
  },
  {
    figure: "38 and 34",
    label: "median age of grooms and brides at civil marriage in 2023, up from 35 and 31 in 2014",
    source: { name: "Stats SA, Marriages and Divorces 2023", url: "https://www.statssa.gov.za/?p=18313" },
  },
  {
    figure: "34%",
    label: "fewer civil marriages in 2023 (99 289) than in 2014 (150 852)",
    source: { name: "Stats SA, Marriages and Divorces 2023", url: "https://www.statssa.gov.za/?p=18313" },
  },
  {
    figure: "14%",
    label: "of people who had paid lobola said they took out a loan. 39% saved up, 34% had the money and 8% got help from parents",
    note: "An informal online survey of over 1 000 people, so treat it as a rough picture.",
    source: { name: "Genius Level lobola survey (2017)", url: "https://www.geniuslevels.com/2022/07/2017-south-african-lobola-survey-results-must-see-geniuslevel-moneymonday/" },
  },
  {
    figure: "R40k vs R31k",
    label: "what women and men in that survey felt was a fair lobola, on average",
    note: "Same informal survey.",
    source: { name: "Genius Level lobola survey (2017)", url: "https://www.geniuslevels.com/2022/07/2017-south-african-lobola-survey-results-must-see-geniuslevel-moneymonday/" },
  },
];

export type Story = { kind: "funny" | "disaster"; title: string; text: string; lesson: string; source: Source };

// Real stories reported in the media. Private people are not named.
export const STORIES: Story[] = [
  {
    kind: "funny",
    title: "The uncles forgot the clan names",
    text: "Two uncles arrived to negotiate and couldn't remember the bride's clan names at the gate. The bride's family only let them in after they got the names right and sang. The video passed half a million views in two days.",
    lesson: "Practise her family's clan names before the day.",
    source: { name: "Briefly News", url: "https://briefly.co.za/people/216280-trusted-wrong-people-uncles-fumble-ladys-lobola-negotiations/" },
  },
  {
    kind: "funny",
    title: "The little gatekeeper",
    text: "At an Eastern Cape home, a young girl kept a delegation of elderly men waiting at the gate, sitting down, playing games and taking selfies, until they added more money. The gate fee reportedly ended at R2 000.",
    lesson: "Bring small notes for the gate, and your patience.",
    source: { name: "Briefly News, Sep 2025", url: "https://briefly.co.za/people/family-relationships/225243-chief-negotiator-gate-lobola-uncles-face-childish-games-sa-amused/" },
  },
  {
    kind: "funny",
    title: "The man on the mat",
    text: "A man lay on a mat across the gate and kept shaking his head at the in-laws' offers until they offered enough. Only then did he pick up the cash and let the talks begin.",
    lesson: "Gate games are part of the fun. Keep your sense of humour.",
    source: { name: "Briefly News", url: "https://briefly.co.za/people/family-relationships/150061-viral-video-a-man-lying-ground-gate-uncles-show-lobola-negotiations-mzansi-divided/" },
  },
  {
    kind: "disaster",
    title: "R30 000 spent, R10 000 paid",
    text: "A woman said her family spent over R30 000 preparing and feeding the groom's delegation. They paid R10 000, promised to return for the rest, and never did.",
    lesson: "Both sides carry costs. Agree and write down the plan for the balance.",
    source: { name: "Briefly News", url: "https://briefly.co.za/people/family-relationships/186835-woman-shares-astound-story-spending-r30k-receive-r10k-lobola-a-video/" },
  },
  {
    kind: "disaster",
    title: "Mum sent the uncles home",
    text: "A delegation arrived to pay lobola, and the bride's mother met them and told them to go back home. Her daughter's video of the moment drew hundreds of comments from people with similar stories.",
    lesson: "Make sure both families are ready before the uncles travel.",
    source: { name: "Briefly News", url: "https://briefly.co.za/people/206143-marriage-isnt-a-joke-sa-reacts-mom-chasing-uncles-wanted-pay-lobola-daughter/" },
  },
];

export type World = { place: string; name: string; flow: string; text: string; source?: Source };

export const WORLD: World[] = [
  {
    place: "Zimbabwe",
    name: "Roora (Shona), lobola (Ndebele)",
    flow: "Groom's family to bride's family",
    text: "Very close to South African lobola: negotiators, a cash value per cow, and a special cow for the bride's mother.",
  },
  {
    place: "Kenya",
    name: "Ruracio (Kikuyu) and others",
    flow: "Groom's family to bride's family",
    text: "A bride price ceremony with goats, cattle or cash, followed by a celebration. Many communities have their own version.",
  },
  {
    place: "Uganda",
    name: "Bride price",
    flow: "Groom's family to bride's family",
    text: "Widely practised. In 2015 the Supreme Court ruled that demanding the bride price back after a divorce is unconstitutional.",
    source: { name: "NPR, Aug 2015", url: "https://www.npr.org/sections/goatsandsoda/2015/08/21/432922451/an-ex-husband-can-no-longer-demand-a-refund-of-the-bride-price" },
  },
  {
    place: "Nigeria and Ghana",
    name: "Bride price and the bride's family list",
    flow: "Groom's family to bride's family",
    text: "The bride's family often gives a list of items such as drinks, cloth and a cash amount, presented at a traditional engagement.",
  },
  {
    place: "China",
    name: "Caili (betrothal gifts)",
    flow: "Groom's family to bride's family",
    text: "Amounts have soared in some regions. In March 2026 the Supreme People's Court warned again against demanding excessive betrothal gifts.",
    source: { name: "Caixin Global, Mar 2026", url: "https://www.caixinglobal.com/2026-03-03/china-intensifies-crackdown-on-excessive-bride-prices-102419078.html" },
  },
  {
    place: "India",
    name: "Dowry",
    flow: "Bride's family to groom's family",
    text: "The opposite direction: the bride's family gives money or goods. It has been illegal since the Dowry Prohibition Act of 1961, but it still happens.",
  },
  {
    place: "Muslim marriages",
    name: "Mahr",
    flow: "Groom to the bride herself",
    text: "A gift the groom gives to the bride, not her family. It is hers to keep.",
  },
  {
    place: "Thailand",
    name: "Sin sod",
    flow: "Groom to the bride's parents",
    text: "A payment shown at the engagement. Some families quietly give it back to the couple after the wedding.",
  },
];

export type Couple = {
  names: string;
  initials: [string, string];
  who: string;
  when: string;
  title: string;
  quote?: string;
  text: string;
  lesson: string;
  sources: Source[];
};

// Lobola stories that well-known couples shared in public themselves.
// We never put a price, rating or estimate on anyone here.
export const COUPLES: Couple[] = [
  {
    names: "Anele & Buzza",
    initials: ["A", "B"],
    who: "Radio and TV host Anele and lawyer Bonelela \"Buzza\" Mgudlwa",
    when: "2024 to 2026",
    title: "Engaged when the cows are in the kraal",
    quote: "You're not engaged when you have a ring on your hand; you're engaged when the cows are in the kraal.",
    text: "After Buzza proposed in Dubai in October 2024, his family's elders asked to start lobola talks, and the cattle were delivered at a ceremony welcoming the groom. In May 2025 Anele told her radio listeners they were not married yet. Their Netflix series, Stars and Vows: Anele & Buzza, follows the whole journey.",
    lesson: "IOL pointed out that once both agree, lobola is paid (even in part) and the families celebrate, the law may already see a couple as married. Know where you stand.",
    sources: [
      { name: "TimesLIVE, Nov 2026", url: "https://www.timeslive.co.za/news/2026-11-14-love-lobola-and-a-netflix-deal/" },
      { name: "IOL, May 2025", url: "https://iol.co.za/lifestyle/love-sex/relationships/2025-05-02-did-anele-mdoda-and-bonelela-buzza-james-get-married/" },
    ],
  },
  {
    names: "Thabo & Bokang",
    initials: ["T", "B"],
    who: "Actors Thabo Rametsi and Bokang Phelane",
    when: "July 2024",
    title: "The cows crossed the border",
    quote: "The cows have crossed the border.",
    text: "Thabo's family paid lobola at Bokang's home in Lesotho. Bokang shared a video of the day on Instagram, and fellow actors and friends filled the comments with congratulations.",
    lesson: "Lobola works across borders. The families set the terms, not the map.",
    sources: [{ name: "The Citizen, Jul 2024", url: "https://www.citizen.co.za/entertainment/celebrity-news/watch-a-promise-fulfilled-inside-actors-thabo-and-bokangs-lobola-ceremony" }],
  },
  {
    names: "Wandile & Bianca",
    initials: ["W", "B"],
    who: "Rugby player Wandile Simelane and actress Bianca Coster",
    when: "August 2024",
    title: "Promise kept",
    quote: "Promise kept, Ngiyabonga Myeni Wam.",
    text: "Wandile paid lobola at Bianca's grandmother's home in Eswatini. Bianca said he first raised the idea earlier that year, and she only knew he was serious by June. Her caption thanks \"my husband\" in siSwati.",
    lesson: "Talk about it early with your partner, then keep the promise.",
    sources: [{ name: "The Citizen, Aug 2024", url: "https://www.citizen.co.za/entertainment/celebrity-news/watch-rugby-star-wandile-simelani-and-bianca-costers-lobola-ceremony" }],
  },
  {
    names: "Nomsa & Zandile",
    initials: ["N", "Z"],
    who: "Actress Nomsa Buthelezi and her wife Zandile Shezi",
    when: "2020",
    title: "Tough talks, common ground",
    quote: "At first it was difficult, because they were demanding a high price.",
    text: "Zandile said their lobola talks started hard. Her chief negotiator kept talking until both families reached common ground. Nomsa said they wanted to do everything properly, because traditions \"are made for two people who love one another.\"",
    lesson: "A calm, skilled chief negotiator matters more than a big first offer.",
    sources: [{ name: "TimesLIVE, Oct 2020", url: "https://www.timeslive.co.za/tshisa-live/tshisa-live/2020-10-02-nomsa-buthelezi-wife-on-their-tough-lobola-talks/" }],
  },
  {
    names: "Tamaryn & Ze",
    initials: ["T", "Z"],
    who: "Former Miss South Africa Tamaryn Green and Ze Nxumalo",
    when: "2021",
    title: "Lobola first, then umembeso",
    quote: "Thank you Lord for a beautiful and blessed day.",
    text: "Ze paid lobola in June 2021. Months later the couple held their umembeso in Cape Town, the Zulu ceremony where the two families come together with dancing, a slaughter and gifts for the bride's family.",
    lesson: "Lobola is often one step of several. Budget and plan for the ceremonies that follow.",
    sources: [{ name: "Sowetan, Oct 2021", url: "https://www.sowetan.co.za/s-mag/2021-10-11-wedding-bells-inside-former-miss-sa-tamaryn-green-beau-ze-nxumalos-swoon-worthy-umembeso-ceremony/" }],
  },
  {
    names: "Mandla N & Melissa",
    initials: ["M", "M"],
    who: "Producer Mandla N and Miss Universe South Africa 2025 Melissa Nayimuli",
    when: "March 2026",
    title: "So happy, so in love",
    quote: "We are still feeling so overwhelmed with the love and support we've received from our families.",
    text: "Mandla N paid lobola a few weeks after he proposed. The couple shared photos and videos of the day together, and thanked both families for the support.",
    lesson: "It's a family day. The two families showing up for each other is the point.",
    sources: [
      { name: "The Citizen, Mar 2026", url: "https://www.citizen.co.za/lifestyle/entertainment/celebrity-news/mandla-n-pays-lobola-for-melissa-nayimuli" },
      { name: "TimesLIVE, Mar 2026", url: "https://www.timeslive.co.za/tshisa-live/2026-03-03-watch-a-glimpse-into-mandla-n-and-melissa-nayimuli-lobola-ceremony/" },
    ],
  },
  {
    names: "Khumo & Thabang",
    initials: ["K", "T"],
    who: "Makhumo \"Khumo\" Ngobeni and Thabang Mvuyane of Married at First Sight Mzansi",
    when: "May 2026",
    title: "From strangers to \"paid in full\"",
    quote: "Lobola paid in full.",
    text: "The couple met as strangers on the reality show. They later shared, dressed in traditional attire, that their lobola had been paid in full.",
    lesson: "Many couples pay over time. Finishing is a milestone worth celebrating.",
    sources: [{ name: "The Citizen, May 2026", url: "https://www.citizen.co.za/lifestyle/entertainment/tv/lobola-paid-in-full-married-at-first-sight-mzansi-khumo-and-thabang/" }],
  },
];
