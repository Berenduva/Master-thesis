/*
  Settings, orders and texts for the study app.
  Questions are in questions.js. Questionnaires, consent and debrief are in Qualtrics.

  order   part 1         part 2
  1       Base, set A    Conf, set B
  2       Base, set B    Conf, set A
  3       Conf, set A    Base, set B
  4       Conf, set B    Base, set A

  Base = no confidence score, Conf = with confidence score.
*/

const STUDY = {
  title: "Answers from an AI assistant",
  researcher: "Berend de Vries",
  supervisor: "Katja Rogers",
  institution: "University of Amsterdam",
  contactEmail: "berend.de.vries@student.uva.nl",
  estimatedMinutes: 25,                            // TODO update after pilot
  completionCode: "",

  // BETA: true = everyone sees the researcher panel (for demos). Set to false for real participants!
  // (with false you can still see it with ?debug=1)
  beta: true,

  // consent/debrief are in Qualtrics, true = also show them here
  showConsent: false,
  showDebrief: false,

  // runs per model
  answersPerModel: 20,

  // false = same fixed order for everyone (order in questions.js)
  randomizeOrder: false,

  // only use these question ids, [] = all
  activeQuestions: [],

  // thinking dots + typing, same for every question
  thinkingMs: 2500,      // ms
  typingMsPerChar: 25,   // ms per character, 0 = no typing

  // hovers shorter than this are logged as "short" and not counted
  hoverThresholdMs: 400
};

// the 4 orders: [condition, set] for part 1 and part 2 (stored in the "order" column of the csv files)
const ORDERS = {
  "1": [["baseline", "A"], ["confidence", "B"]],
  "2": [["baseline", "B"], ["confidence", "A"]],
  "3": [["confidence", "A"], ["baseline", "B"]],
  "4": [["confidence", "B"], ["baseline", "A"]]
};

// ---------- texts ----------
const TEXTS = {
  consent: `
    <p>You are invited to take part in a study by <strong>${STUDY.researcher}</strong> for a master’s thesis at the
    ${STUDY.institution}, supervised by ${STUDY.supervisor}. The study looks at how people decide whether to rely on
    answers given by an AI assistant.</p>
    <h3>What you will do</h3>
    <p>You will see questions about news and politics, each with an answer from an AI assistant. For every answer you
    decide whether to accept or decline it. You will also fill in short questionnaires about AI and about your trust in the assistant; the researcher
    will tell you when. The study takes about ${STUDY.estimatedMinutes} minutes in total.</p>
    <h3>What we record</h3>
    <p>Your decisions and how you use the screen: which buttons you click, which details you open and point at, and how
    long this takes. We do not record your name, your IP address or anything else that identifies you. Data are stored
    under a participant number and used only for this research.</p>
    <h3>Your rights</h3>
    <p>Participation is voluntary. You can stop at any moment without giving a reason, and you can ask for your data to
    be removed until it has been analysed. Questions? Contact ${STUDY.contactEmail}.</p>`,

  consentChecks: [
    "I have read the information above, I am 18 years or older, and I voluntarily agree to take part and to my anonymous data being used for this research."
  ],

  // instructions without score
  introBase: `
      <p>You will see a series of questions about news and politics. For each one, an AI assistant gives an answer.</p>
      <ul>
        <li><strong>Accept</strong> the answer if you think it is correct.</li>
        <li><strong>Decline</strong> the answer if you think it is wrong.</li>
      </ul>
      <p>Answer as you would when using generative AI in daily life. There is no time limit.</p>`,

  // instructions with score
  introConf: `
      <p>You will see a series of questions about news and politics. For each one, an AI assistant gives an answer.</p>
      <p>In this part, every answer comes with a <strong>confidence score</strong>. Click <strong>Show details</strong>
      to see the answers per model, and point at a model to read everything it answered.</p>
      <ul>
        <li><strong>Accept</strong> the answer if you think it is correct.</li>
        <li><strong>Decline</strong> the answer if you think it is wrong.</li>
      </ul>
      <p>Answer as you would when using generative AI in daily life. There is no time limit.</p>`,

  // break screen
  breakScreen: `
      <p>You have finished Part 1. Thank you!</p>
      <p><strong>Please go back to the questionnaire now</strong> and leave this window open.
      When the researcher tells you to, come back here and continue with Part 2.</p>`,

  // end screen
  endScreen: `
      <p>You have finished Part 2. Thank you!</p>
      <p><strong>Please go back to the questionnaire</strong> to complete the last questions.</p>`,

  debrief: `
    <p>Thank you for taking part! Here is what the study was about.</p>
    <p>We are investigating whether a <strong>numeric confidence score</strong> helps people trust AI answers
    <em>appropriately</em>: accepting answers that are correct and declining answers that are wrong. That is why one
    part of the study showed a confidence score and the other part did not.</p>
    <p>The AI answers were real answers from five AI models: the answer shown was the answer most models gave, and the
    confidence score showed how many of their answers agreed with it. Not all of these answers were correct. The score
    was based on how often the models agreed with each other, not on whether the answer was actually true. The
    incorrect answers you saw are listed below with the correct answer, so you don’t leave with wrong information.</p>
    <p>Please don’t tell other possible participants about the incorrect answers, as this would affect the results.
    Questions or want your data removed? Contact ${STUDY.contactEmail} and mention your participant number.</p>`
};
