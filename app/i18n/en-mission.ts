import type { MissionPageTexts } from './fr-mission'

/** Texts of the Mission 01 donation page (/donate). Same shape as fr-mission.ts. */
export const missionPage: MissionPageTexts = {
  brand: 'Aurora Kidz Impact',
  give: 'Support the mission',
  giveItems: 'Give equipment',
  nav: { label: 'Sections', mission: 'The mission', budget: 'Budget', items: 'Equipment', questions: 'Questions' },
  hero: {
    title: 'The talent is already there. Let us give it', accent: 'access.',
    text: 'From 26 to 31 December, we train 24 children from a Kinshasa orphanage in digital skills, free of charge. Their chair is ready. The computer is missing.',
    chair: 'The wooden chair of the campaign, empty, waiting for a child',
    of: 'of',
  },
  stats: {
    label: 'The fundraising in figures', raised: 'Raised so far', ofGoal: 'of the goal', toEquip: 'to equip the mission.', cta: 'Help reach the goal',
    children: '24 children', groups: 'in 2 groups of 12', daysLabel: 'The six workshop days', month: 'Dec', party: 'party', days: '6 days', daysNote: 'of workshops, party on the 31st',
    rate: 'Congolese francs converted at $1 = {rate} CDF.',
    note: 'Updated every Saturday. Only money actually received is counted, not pledges.',
  },
  why: {
    title: 'A place is waiting for them',
    text: 'Many children in Kinshasa have never had a computer in their hands. The curiosity and the ideas are there. What is missing is access, equipment and someone to guide them.',
    watch: 'Watch the full film', film: 'Les Questions du Futur', soon: 'Film coming soon',
  },
  days: {
    title: 'Six days of workshops at the orphanage', text: 'From 26 to 31 December, on site, with the partner orphanage.', label: 'The programme', tag: '24 children · 2 groups',
    items: [
      { title: 'Digital literacy', short: 'Getting to know the computer', text: 'Getting to know the computer. For many children, it is their very first.' },
      { title: 'Scratch', short: 'Their first programs', text: 'Putting blocks together to write their first programs.' },
      { title: 'Excel', short: 'Their first spreadsheets', text: 'Filling in their first spreadsheets.' },
      { title: 'Handing over donations', short: 'Food first', text: 'Donations are handed over to the home, food first.' },
      { title: 'The 31 December party', short: 'They present their creations', text: 'The closing party: the children present their creations.' },
    ],
  },
  donate: {
    title: 'I support *Mission 01.*', text: 'Make your donation in three steps, by mobile money or by card.', textVideo: 'Watch the video, then make your donation in three steps, by mobile money or by card.',
    videoTitle: 'The need, explained', videoTag: 'Video', videoCaption: '24 children discover digital skills on 26 December.', play: 'Play the video', videoSoon: 'Video coming soon', onYoutube: 'Watch on YouTube ↗', close: 'Close the video',
    total: 'Total', trustLabel: 'Good to know before you give',
    trust: [
      { title: 'Fees shown first', text: 'About 5% depending on the network, shown before you confirm.' },
      { title: 'Confirmed on your phone', text: 'With your secret code, which we never see.' },
      { title: 'Report in January 2027', text: 'Any surplus goes to the next Impact mission.' },
    ],
  },
  items: {
    title: 'Give equipment', text: 'A computer you no longer use can serve two children for six days. Here is what we still need.',
    whatsapp: 'Offer equipment on WhatsApp', email: 'Offer equipment by email', offer: 'I can offer this', urgent: 'most urgent', received: '{got} of {goal}', progress: 'Equipment collection progress',
    message: 'Hello, I would like to offer equipment for Mission 01: ',
    list: [
      { title: 'Laptops', text: 'In working order, with their charger.' },
      { title: 'A projector', text: 'To show the screens to the whole group.' },
      { title: 'Food', text: 'For the home that looks after the children.' },
    ],
    promises: ['Your data is erased before use', 'You get a receipt'],
  },
  selection: {
    title: 'How we chose the orphanage', text: 'Every step was filmed, from the call to orphanages to the trials on site.', step: 'Step {n}', next: 'Next step',
    steps: [
      { title: 'The call to orphanages', text: 'We put out a call to the orphanages of Kinshasa.' },
      { title: 'The field visits', text: 'We visited the homes that answered.' },
      { title: 'The choice', text: 'We chose the mission’s partner orphanage.' },
      { title: 'The training rehearsal', text: 'We test the workshops on site before 26 December.' },
    ],
  },
  faqTitle: 'Questions about giving',
  faq: [
    { q: 'Can I give from abroad?', a: 'Yes, by bank card.' },
    { q: 'Will I get a receipt?', a: 'Yes, as soon as the payment is confirmed.' },
    { q: 'Why is the orphanage not named?', a: 'To protect the children.' },
    { q: 'I cannot give money, what can I do?', a: 'Give equipment, or share this page around you.' },
  ],
  close: { title: 'A chair is ready. Help us put a computer in front of it.', share: 'Share on WhatsApp', message: 'Support Mission 01 of Aurora Kidz Impact: ' },
  footer: { text: 'An initiative of Aurora Academy, Kinshasa.', page: 'This page', write: 'Contact us', site: 'See the Aurora Kidz website', language: 'Français', photo: 'River photograph: EdwinAlden.1995, Wikimedia Commons, CC BY-SA 4.0' },
  form: {
    step: 'Step {n} of {total}', titles: { amount: 'Your donation', phone: 'Your number', person: 'For your receipt' },
    method: 'Payment method', mobile: 'Mobile money', card: 'Bank card',
    mobileHint: 'Airtel Money, Orange Money, M-Pesa or Afrimoney, in Congolese francs.', cardHint: 'Visa or Mastercard, in US dollars, from any country.',
    amount: 'Donation amount', custom: 'Other amount', phone: 'The number that will receive the payment request', network: 'Mobile money network',
    netAsk: 'Your network will be recognised from the number, or choose it below.', netFound: 'Network recognised: {network}. Wrong one? Change it below.', netChosen: 'Network chosen: {network}.',
    firstName: 'First name', lastName: 'Last name', email: 'Email, for the receipt', cite: 'Name me among the donors', citeNote: 'First name and initial, never the amount',
    yourGift: 'Your donation', fees: '{network} fees, about {percent}%', debited: 'Taken from your account, about', feesUnknown: 'Payment fees of about 5% are added to the donation.',
    back: 'Previous step', next: 'Continue', submit: 'Give {amount}', submitCard: 'Pay by card', sending: 'Sending the request…', opening: 'Opening the payment…',
    noteAmount: 'Your donation: {amount}', notePhone: 'Next step: your receipt.', noteMobile: 'You will confirm on your phone with your PIN, which we never see.', noteCard: 'Payment handled by SasPay. We never see your card number.',
    waitTitle: 'Look at your phone', waitText: 'A payment request for {amount}, plus fees, was sent to {phone}. Confirm it with your {network} PIN.', waiting: 'Waiting for your confirmation…',
    change: 'Change my donation', paidTitle: 'Thank you {name}!', paidText: 'Your donation of {amount} is confirmed.', cited: 'Your name will appear among the donors.', anonymous: 'Your donation stays anonymous.', receipt: 'See my receipt',
    failedTitle: 'The payment did not go through', failedText: 'It was declined or cancelled, or the balance was too low. You can try again.', retry: 'Try again',
    slowTitle: 'No confirmation yet', slowText: 'If you confirmed, your donation will count as soon as the network confirms it.', follow: 'Track my payment',
    sandbox: 'Test mode: no real money will be charged.', closed: 'Online payment for Mission 01 is not open at the moment. Write to us and we will tell you how to give.', contact: 'Write to us to give', mailSubject: 'Donation to Mission 01',
    errors: {
      amount: 'Choose an amount between {min} and {max}.', name: 'Please enter your first and last name.', email: 'This email address looks incomplete, e.g. name@example.cd.',
      phone: 'Some digits are missing: a Congolese number has 9 after +243, e.g. 81 234 5678.', network: 'Choose your mobile money network, or another one if this one is unavailable.',
      limited: 'Too many attempts in a short time. Wait ten minutes, then try again. If you have already confirmed a payment, do not repeat it.',
      unavailable: 'Online payment is not open. Write to us to give another way.', busy: 'Many payments are under way. Please wait a minute, then try again.', failed: 'The payment could not start. Please try again in a moment; if it keeps failing, write to us.',
    },
  },
}
