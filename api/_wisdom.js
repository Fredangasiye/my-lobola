// Built-in answers so Uncle Wisdom still helps when the AI service is not
// available. Files starting with "_" are not exposed as API routes on Vercel.

const TOPICS = [
  {
    test: /\b(not (african|black)|white|indian|coloured|foreign|foreigner|different culture|non[- ]?african|non[- ]?black)\b/i,
    answer:
      "My child, you are welcome. Come with humility and curiosity. Ask someone who knows the bride's culture to guide you, or to speak for your family. Learn to greet her elders in their language. Understand that lobola joins families; it is not a purchase. Ask your partner which customs her family keeps, and follow their lead.",
  },
  {
    test: /\b(too much|too high|greed\w*|exploit\w*|inflat\w*|ripp?(ing|ed) off|asking (for )?(so|too) much|unfair|can'?t afford( it)?|debt|loan)\b/i,
    answer:
      "My child, I hear you. Lobola should honour her family, not bury you in debt. First agree a limit with your partner; she can speak to her own family. Let your negotiators say plainly and kindly what you can bring, and ask for instalments. Ask what each item honours, so it becomes a conversation, not a bill. Avoid expensive loans. A family that values the union will usually meet you halfway.",
  },
  {
    test: /\b(instead of lobola|alternatives?|other ways?|pay for the wedding|wedding instead|token|symbolic|without (paying )?lobola)\b/i,
    answer:
      "There are other ways, my child, if both families agree. You can pay in instalments, agree a smaller lobola because the groom's side pays for the wedding, share the celebration costs, give a token amount while honouring the full count in words, or put part of the value toward the couple's home. Raise it through your negotiators during the talks, never as a surprise afterwards.",
  },
  {
    test: /\b(letter|write|invitation|request a date|first step|start|begin|how do (we|i) (start|begin))\b/i,
    answer:
      "It begins with a letter, my child. Your family writes to the bride's family to introduce yourselves, say that your son wishes to marry their daughter, and ask for a date to meet. Keep it short and respectful, and let an elder sign it. Then choose your negotiators and wait for their reply. Do not rush them.",
  },
  {
    test: /\b(negotiat\w*|team|delegation|abakhongi|uncles?|who (should|must) (go|come|speak))\b/i,
    answer:
      "The groom does not speak for himself. Choose two or three respected men from your family, often uncles, who are calm, patient and know the customs. In isiZulu they are called abakhongi. Brief them on what you can afford before the day, and trust them to speak for you.",
  },
  {
    test: /\b(instal+ments?|deposit|pay in parts|part payment|can'?t afford all|pay later|balance)\b/i,
    answer:
      "Yes, my child. Lobola is rarely paid all at once. Families often accept a first payment on the day and agree when the rest will follow. What matters is that you keep your word. Write down what was agreed and what was paid, so nobody is confused later.",
  },
  {
    test: /\b(gifts?|izibizo|presents?|blankets?|what (do|should) we bring)\b/i,
    answer:
      "After the lobola is agreed, the bride's family may give you a list of gifts for her parents and relatives, called izibizo in isiZulu. Blankets, clothing and household items are common. Follow their list rather than guessing, and present the gifts with your family on the agreed day.",
  },
  {
    test: /\b(mouth opener|ivulamlomo|open(ing)? the mouth)\b/i,
    answer:
      "Before talks begin, your negotiators offer a small gift to 'open the mouth', ivulamlomo in isiZulu. It can be cash, brandy or traditional beer, depending on the family. Until it is offered, the bride's family may sit in silence. Ask quietly beforehand what is expected.",
  },
  {
    test: /\b(damages|inhlawulo|pregnant|child before|has a child|children)\b/i,
    answer:
      "If a child was born before marriage, many families first settle damages, inhlawulo in isiZulu, separately from lobola. It acknowledges the child and the family's dignity. Some families then lower the lobola count a little. Let your elders discuss it openly; hiding it causes more hurt later.",
  },
  {
    test: /\b(how much|how many (cows|cattle)|cost|price|amount|expensive|rand|money|afford|too high)\b/i,
    answer:
      "My child, there is no fixed price. Families agree a number of cattle and a cash value per cow. Ten or eleven cattle is a common starting point, and education, work and family standing can move it. Use the estimate in this app to prepare, be honest about what you can afford, and let your negotiators speak with respect.",
  },
  {
    test: /\b(wear|dress|clothes|outfit)\b/i,
    answer:
      "Dress neatly and modestly, my child. Many families wear traditional attire or smart clothes. Ask the bride what her family expects, especially for the women in your delegation.",
  },
  {
    test: /\b(refuse|refused|rejected|they said no|disagree|argument|fight)\b/i,
    answer:
      "Do not lose heart, my child. Sometimes the first meeting ends without agreement. Thank them, go home, and let your elders send word asking for another meeting. Patience and respect open more doors than pressure.",
  },
  {
    test: /^\s*(hi|hello|hey|sawubona|molo|dumela|dumelang|lumela|avuxeni|thobela|good (morning|afternoon|evening))\b/i,
    answer:
      "Sawubona, my child! I am Uncle Wisdom. Ask me about lobola: how to start, who should negotiate, what the cattle mean, or what gifts to bring.",
  },
  {
    test: /\b(thank|thanks|ngiyabonga|enkosi|ke a leboga)\b/i,
    answer: "You are welcome, my child. Go well, and let your elders guide you.",
  },
];

const DEFAULT_ANSWER =
  "My child, lobola is about joining two families with respect. Talk with your partner first, let your elders lead, listen more than you speak, and be honest about what you can afford. Ask me about the letter, the negotiators, the cattle, instalments or the gifts, and I will tell you more.";

export function localAnswer(question) {
  const q = String(question || "");
  for (const t of TOPICS) if (t.test.test(q)) return t.answer;
  return DEFAULT_ANSWER;
}
