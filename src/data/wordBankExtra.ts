/**
 * Authored per-sentence content for the curated word bank (Phase 7).
 *
 * - `PAIRS`: True Meaning pairs for sentences[1] and sentences[2] of the
 *   original 49 words (sentences[0] pairs live in wordBank.ts), so the game
 *   always matches the sentence the FSRS rotation selects.
 * - `DECOYS`: two same-form, wrong-meaning words per word for the Upgrade game.
 * - `EXTRA_SEEDS`: 25 additional full words (3 sentences, 3 pairs, decoys).
 *
 * Every pair is [correct paraphrase, same-sounding paraphrase with flipped logic].
 */
export type PairTuple = [string, string];

export const PAIRS: Record<string, [PairTuple, PairTuple]> = {
  overlook: [
    ['It is easy to miss a small typo in your own essay.', 'It is hard to miss a small typo in your own essay.'],
    ['Busy drivers often fail to see the speed limit signs on quiet roads.', 'Busy drivers always notice the speed limit signs on quiet roads.'],
  ],
  restore: [
    ['The technician managed to bring back the files that were deleted by mistake.', 'The technician was unable to bring back the files that were deleted by mistake.'],
    ['A good night of sleep will bring most of your energy back.', 'A good night of sleep will use up most of your energy.'],
  ],
  reluctant: [
    ['She did not want to admit that the plan had failed.', 'She was eager to admit that the plan had failed.'],
    ['The team did not want to change a system that already worked.', 'The team was keen to change a system that already worked.'],
  ],
  thrive: [
    ['Most houseplants grow well in bright but indirect light.', 'Most houseplants die in bright but indirect light.'],
    ['Some students do well under tight deadlines.', 'Some students do badly under tight deadlines.'],
  ],
  elevate: [
    ['A clear headline can make an ordinary article better.', 'A clear headline can make an ordinary article worse.'],
    ['Good lighting will improve any small apartment.', 'Good lighting will damage any small apartment.'],
  ],
  'tend to': [
    ['Larger companies usually move more slowly than start-ups.', 'Larger companies usually move faster than start-ups.'],
    ['Students usually remember the end of a lecture better than the middle.', 'Students usually remember the middle of a lecture better than the end.'],
  ],
  inevitable: [
    ['Mistakes will certainly happen when you learn a new language.', 'Mistakes can be avoided completely when you learn a new language.'],
    ['After the merger, job cuts seemed certain to happen.', 'After the merger, job cuts seemed very unlikely.'],
  ],
  substantial: [
    ['The study found a very large gap between the two groups.', 'The study found a very small gap between the two groups.'],
    ['The new route saved a very large amount of fuel.', 'The new route saved a very small amount of fuel.'],
  ],
  moreover: [
    ['The course is free. What is more, it comes with a certificate.', 'The course is free. However, it does not come with a certificate.'],
    ['The tool is fast, and what is more it works offline.', 'The tool is fast, but it does not work offline.'],
  ],
  whereas: [
    ['The first plan is cheap, but the second one is faster.', 'The first plan is cheap, and so the second one is faster.'],
    ['Some students prefer notes, but others learn by talking.', 'Some students prefer notes, and for that reason others learn by talking.'],
  ],
  unless: [
    ['You can only enter if you have a ticket.', 'You can enter even if you do not have a ticket.'],
    ['Prices will stay high if supply does not increase.', 'Prices will stay high if supply increases.'],
  ],
  'take into account': [
    ['A fair grade should consider how much students improved.', 'A fair grade should ignore how much students improved.'],
    ['The plan failed to think about the cost of travel.', 'The plan carefully considered the cost of travel.'],
  ],
  'a wide range of': [
    ['The survey covered many different opinions about remote work.', 'The survey covered only one opinion about remote work.'],
    ['The clinic treats many different sports injuries.', 'The clinic treats only one kind of sports injury.'],
  ],
  'in terms of': [
    ['The two cities are very different when it comes to cost.', 'The two cities are very similar when it comes to cost.'],
    ['We compared the apps when it comes to speed.', 'We did not compare the apps on speed at all.'],
  ],
  hinder: [
    ['Weak funding may slow down the progress of the project.', 'Weak funding may speed up the progress of the project.'],
    ['Strict rules should not get in the way of honest questions.', 'Strict rules should block honest questions.'],
  ],
  facilitate: [
    ['A good teacher will help discussion along instead of lecturing all hour.', 'A good teacher will stop discussion by lecturing all hour.'],
    ['New software can make faster payments easier.', 'New software can make faster payments harder.'],
  ],
  fluctuate: [
    ['Her mood seemed to go up and down during the week of exams.', 'Her mood seemed to stay exactly the same during the week of exams.'],
    ['Signal strength can go up and down in crowded stadiums.', 'Signal strength can never change in crowded stadiums.'],
  ],
  'draw on': [
    ["The team will use last year's data to plan the launch.", "The team will ignore last year's data to plan the launch."],
    ['Teachers often use stories to explain hard ideas.', 'Teachers often avoid stories when they explain hard ideas.'],
  ],
  coherent: [
    ['The report was long but not clear and logical.', 'The report was long and very clear and logical.'],
    ['She gave a clear and logical summary of a very messy meeting.', 'She gave a confusing summary of a very messy meeting.'],
  ],
  ambiguous: [
    ['An unclear headline can mislead readers.', 'A clear headline cannot mislead readers.'],
    ['His answer was unclear enough to please everyone.', 'His answer was so clear that it pleased no one.'],
  ],
  viable: [
    ['Solar power is now a workable option for many homes.', 'Solar power is still not a workable option for homes.'],
    ['Without more customers, the shop cannot survive.', 'Without more customers, the shop will survive easily.'],
  ],
  feasible: [
    ['The engineers say a smaller design can be done.', 'The engineers say a smaller design cannot be done.'],
    ['A schedule that can be done leaves time for testing.', 'A schedule that cannot be done leaves time for testing.'],
  ],
  plausible: [
    ['Her excuse sounded believable at first.', 'Her excuse sounded absurd at first.'],
    ['Scientists test every believable theory before choosing one.', 'Scientists reject every believable theory before choosing one.'],
  ],
  subsequent: [
    ['Later versions of the app fixed the bug.', 'Earlier versions of the app fixed the bug.'],
    ['Her later visits became shorter.', 'Her earlier visits became shorter.'],
  ],
  hence: [
    ['Demand doubled, and that is why prices went up.', 'Demand doubled, although prices went down.'],
    ['He studied for weeks, and that is why he stayed calm on exam day.', 'He studied for weeks, but he panicked on exam day.'],
  ],
  nevertheless: [
    ['Costs rose sharply. Even so, the project continued.', 'Costs rose sharply. Therefore, the project stopped.'],
    ['She was tired; even so, she finished the run.', 'She was tired; therefore, she did not finish the run.'],
  ],
  consequently: [
    ['Rents rose quickly. As a result, many students moved out of the city.', 'Rents rose quickly. Even so, many students moved into the city.'],
    ['The factory closed, and as a result the town lost its main employer.', 'The factory closed, but the town kept its main employer.'],
  ],
  'accounts for': [
    ["Tourism makes up a third of the town's income.", "Tourism makes up none of the town's income."],
    ['Rent makes up nearly half of the family budget.', 'Rent makes up only a tiny part of the family budget.'],
  ],
  negligible: [
    ['Their carbon footprint was too small to matter compared with the factory next door.', 'Their carbon footprint was much bigger than the factory next door.'],
    ['After the update, the delay became too small to matter for most users.', 'After the update, the delay became a serious problem for most users.'],
  ],
  tangible: [
    ['Managers want results they can see, not promises.', 'Managers want promises, not results they can see.'],
    ['There is no visible evidence that the pill works.', 'There is clear visible evidence that the pill works.'],
  ],
  prevalent: [
    ['The disease was once very common in the region.', 'The disease was once very rare in the region.'],
    ['Short videos are very common among teenagers.', 'Short videos are very rare among teenagers.'],
  ],
  arbitrary: [
    ['Choosing a team name was a random decision.', 'Choosing a team name was a carefully reasoned decision.'],
    ['The rules seem random to new employees.', 'The rules seem carefully reasoned to new employees.'],
  ],
  mitigate: [
    ['Good sleep helps reduce stress before exams.', 'Good sleep helps increase stress before exams.'],
    ['Engineers added a second pump to reduce the risk of flooding.', 'Engineers added a second pump to raise the risk of flooding.'],
  ],
  alleviate: [
    ['New buses should ease traffic near the stadium.', 'New buses should worsen traffic near the stadium.'],
    ['The grant will ease some of the pressure on small farms.', 'The grant will add to the pressure on small farms.'],
  ],
  undermine: [
    ['Small leaks may weaken the whole foundation.', 'Small leaks may strengthen the whole foundation.'],
    ["Unfair grading can weaken students' motivation.", "Unfair grading can build students' motivation."],
  ],
  scrutinize: [
    ['Reviewers will check the method section of the paper very closely.', 'Reviewers will skip the method section of the paper.'],
    ['Voters check each promise made during the campaign very closely.', 'Voters ignore each promise made during the campaign.'],
  ],
  deteriorate: [
    ['Without repairs, the old bridge will get worse.', 'Without repairs, the old bridge will get better.'],
    ['Her health began to get worse last winter.', 'Her health began to get better last winter.'],
  ],
  'give rise to': [
    ['Rapid growth may cause new problems.', 'Rapid growth may prevent new problems.'],
    ['The discovery could cause a whole new field of research to appear.', 'The discovery could end a whole field of research.'],
  ],
  'at the expense of': [
    ['Many apps grow quickly while harming user privacy.', 'Many apps grow quickly while protecting user privacy.'],
    ['She built a career while losing her free time.', 'She built a career while gaining free time.'],
  ],
  resilient: [
    ['Tough teams learn from failure instead of hiding it.', 'Tough teams hide failure instead of learning from it.'],
    ['Small farms are often tough in bad years.', 'Small farms are often weak in bad years.'],
  ],
  profound: [
    ['She felt a very deep sense of relief.', 'She felt only a very slight sense of relief.'],
    ['The report describes very deep changes in how people work.', 'The report describes very small changes in how people work.'],
  ],
  inherent: [
    ['The study discusses the built-in limits of online surveys.', 'The study discusses limits that come from outside online surveys.'],
    ['Some uncertainty is built into weather forecasts.', 'Weather forecasts can be made with no uncertainty at all.'],
  ],
  exacerbate: [
    ['Cutting the bus service would worsen the traffic problem.', 'Cutting the bus service would solve the traffic problem.'],
    ['Heavy rain could worsen the damage to the old road.', 'Heavy rain could repair the damage to the old road.'],
  ],
  albeit: [
    ['He agreed, even though he was reluctant.', 'He agreed, and he was delighted about it.'],
    ['The app is useful, even if a little confusing at first.', 'The app is useless, and it is also confusing at first.'],
  ],
  whereby: [
    ['The city runs a scheme by which residents can borrow tools for free.', 'The city runs a scheme that stops residents from borrowing tools.'],
    ['They agreed on a process by which every change must be reviewed.', 'They agreed on a process in which no change is ever reviewed.'],
  ],
  'on the grounds that': [
    ['The request was rejected because it was incomplete.', 'The request was accepted even though it was incomplete.'],
    ['She objected because the data were out of date.', 'She agreed even though the data were out of date.'],
  ],
  ubiquitous: [
    ["The brand's logo was found everywhere within two years.", "The brand's logo was almost never seen within two years."],
    ['Cameras are now found everywhere, and that has changed how people behave in public.', 'Cameras are now almost never seen, and that has changed how people behave in public.'],
  ],
  notwithstanding: [
    ['The flight left on time, despite the storm.', 'The flight left late because of the storm.'],
    ['Despite earlier warnings, the bridge stayed open.', 'Because of earlier warnings, the bridge was closed.'],
  ],
  'insofar as': [
    ['The law is fair to the degree that it applies to everyone equally.', 'The law is fair even when it applies to some people only.'],
    ['A theory matters to the degree that it can be tested.', 'A theory matters most when it cannot be tested.'],
  ],
};

/** Two wrong-meaning words of the same grammatical form for the Upgrade game. */
export const DECOYS: Record<string, [string, string]> = {
  overlook: ['persuade', 'advertise'],
  restore: ['inspect', 'delete'],
  reluctant: ['competent', 'generous'],
  thrive: ['vanish', 'hesitate'],
  elevate: ['disturb', 'ignore'],
  'tend to': ['refuse to', 'pretend to'],
  inevitable: ['harmless', 'suspicious'],
  substantial: ['temporary', 'random'],
  moreover: ['however', 'instead'],
  whereas: ['because', 'so that'],
  unless: ['because', 'whereas'],
  'take into account': ['make fun of', 'get rid of'],
  'a wide range of': ['a small number of', 'a narrow set of'],
  'in terms of': ['in spite of', 'on behalf of'],
  hinder: ['inform', 'reward'],
  facilitate: ['postpone', 'measure'],
  fluctuate: ['conclude', 'accelerate'],
  'draw on': ['turn down', 'look down on'],
  coherent: ['visible', 'generous'],
  ambiguous: ['accurate', 'aggressive'],
  viable: ['hazardous', 'familiar'],
  feasible: ['durable', 'invisible'],
  plausible: ['hostile', 'costly'],
  subsequent: ['remarkable', 'generous'],
  hence: ['although', 'meanwhile'],
  nevertheless: ['therefore', 'similarly'],
  consequently: ['nevertheless', 'moreover'],
  'accounts for': ['turns into', 'argues with'],
  negligible: ['remarkable', 'profitable'],
  tangible: ['fragile', 'temporary'],
  prevalent: ['profitable', 'harmless'],
  arbitrary: ['ambitious', 'anxious'],
  mitigate: ['predict', 'celebrate'],
  alleviate: ['measure', 'transfer'],
  undermine: ['decorate', 'inspect'],
  scrutinize: ['celebrate', 'summarize'],
  deteriorate: ['accelerate', 'evaporate'],
  'give rise to': ['get rid of', 'look up to'],
  'at the expense of': ['on top of', 'in front of'],
  resilient: ['generous', 'careless'],
  profound: ['private', 'temporary'],
  inherent: ['temporary', 'optional'],
  exacerbate: ['celebrate', 'estimate'],
  albeit: ['because', 'whenever'],
  whereby: ['whenever', 'wherever'],
  'on the grounds that': ['in the event that', 'even though'],
  ubiquitous: ['unstable', 'unusual'],
  notwithstanding: ['because of', 'thanks to'],
  'insofar as': ['as soon as', 'in case'],
};

export interface ExtraSeed {
  word: string;
  level: number;
  pos: 'adj' | 'verb' | 'conn' | 'chunk';
  everyday: string;
  meaning: string;
  he: string;
  tag: string;
  s: [string, string, string];
  pairs: [PairTuple, PairTuple, PairTuple];
  decoys: [string, string];
}

export const EXTRA_SEEDS: ExtraSeed[] = [
  {
    word: 'postpone', level: 4, pos: 'verb', everyday: 'put off', tag: 'Everyday · Planning',
    meaning: 'to move an event or task to a later time',
    he: 'לדחות',
    s: [
      'The council decided to postpone the vote until next month.',
      'Heavy snow forced the airline to postpone several flights.',
      'It is tempting to postpone hard tasks until the last minute.',
    ],
    pairs: [
      ['The council decided to put the vote off until next month.', 'The council decided to hold the vote this week.'],
      ['Heavy snow forced the airline to delay several flights.', 'Heavy snow let the airline run several flights earlier than planned.'],
      ['It is tempting to leave hard tasks until the last minute.', 'It is tempting to do hard tasks right away.'],
    ],
    decoys: ['approve', 'reveal'],
  },
  {
    word: 'expand', level: 4, pos: 'verb', everyday: 'get bigger', tag: 'Everyday · Growth',
    meaning: 'to become larger in size, amount or reach',
    he: 'להתרחב',
    s: [
      'The small cafe plans to expand next year.',
      'Metals expand when they are heated.',
      'The city continues to expand toward the coast.',
    ],
    pairs: [
      ['The small cafe plans to get bigger next year.', 'The small cafe plans to get smaller next year.'],
      ['Metals get bigger when they are heated.', 'Metals get smaller when they are heated.'],
      ['The city continues to get bigger toward the coast.', 'The city continues to shrink away from the coast.'],
    ],
    decoys: ['refuse', 'retire'],
  },
  {
    word: 'clarify', level: 4, pos: 'verb', everyday: 'make clear', tag: 'Everyday · Communication',
    meaning: 'to make something easier to understand',
    he: 'להבהיר',
    s: [
      'Could you clarify what you mean by that?',
      'The new guidelines clarify who is allowed to vote.',
      'A simple diagram can clarify a complicated idea.',
    ],
    pairs: [
      ['Could you explain more clearly what you mean by that?', 'Could you leave it unclear what you mean by that?'],
      ['The new guidelines make it clear who is allowed to vote.', 'The new guidelines hide who is allowed to vote.'],
      ['A simple diagram can make a complicated idea easier to understand.', 'A simple diagram can make a complicated idea harder to understand.'],
    ],
    decoys: ['delete', 'witness'],
  },
  {
    word: 'streamline', level: 4.5, pos: 'verb', everyday: 'make simpler', tag: 'Everyday · Work',
    meaning: 'to make a process simpler and more efficient',
    he: 'לייעל',
    s: [
      'A shared calendar can streamline how a small team plans its week.',
      'The bank wants to streamline its sign-up process.',
      'New tools help engineers streamline repetitive tasks.',
    ],
    pairs: [
      ["A shared calendar can make a small team's weekly planning simpler and faster.", "A shared calendar can make a small team's weekly planning slower and more complicated."],
      ['The bank wants to make its sign-up process simpler.', 'The bank wants to make its sign-up process more complicated.'],
      ['New tools help engineers make repetitive tasks more efficient.', 'New tools force engineers to repeat tasks by hand.'],
    ],
    decoys: ['duplicate', 'announce'],
  },
  {
    word: 'absorb', level: 5, pos: 'verb', everyday: 'take in', tag: 'Everyday · Science',
    meaning: 'to take in a liquid, heat, sound or information',
    he: 'לספוג',
    s: [
      'Dark clothes absorb more heat than light clothes.',
      'It takes time to absorb so much new information.',
      'Thick carpets absorb sound in noisy offices.',
    ],
    pairs: [
      ['Dark clothes take in more heat than light clothes.', 'Dark clothes take in less heat than light clothes.'],
      ['It takes time to understand and remember so much new information.', 'It takes no time to understand and remember so much new information.'],
      ['Thick carpets soak up sound in noisy offices.', 'Thick carpets make sound louder in noisy offices.'],
    ],
    decoys: ['reflect', 'invent'],
  },
  {
    word: 'eliminate', level: 5, pos: 'verb', everyday: 'get rid of', tag: 'Everyday · Problem solving',
    meaning: 'to remove something completely',
    he: 'לבטל / לחסל',
    s: [
      'Good design can eliminate most user errors.',
      'The team worked to eliminate the final bug before launch.',
      'Tests help doctors eliminate unlikely causes.',
    ],
    pairs: [
      ['Good design can get rid of most user errors.', 'Good design can cause most user errors.'],
      ['The team worked to remove the final bug before launch.', 'The team left the final bug in place before launch.'],
      ['Tests help doctors rule out unlikely causes.', 'Tests help doctors prove that unlikely causes are real.'],
    ],
    decoys: ['measure', 'welcome'],
  },
  {
    word: 'curb', level: 5, pos: 'verb', everyday: 'hold back', tag: 'Everyday · City life',
    meaning: 'to limit or hold back something harmful',
    he: 'לרסן',
    s: [
      'The city introduced new fines to curb illegal parking.',
      'Schools are trying to curb phone use during lessons.',
      'Higher interest rates may curb spending.',
    ],
    pairs: [
      ['The city introduced new fines to limit illegal parking.', 'The city introduced new fines to encourage illegal parking.'],
      ['Schools are trying to limit phone use during lessons.', 'Schools are trying to increase phone use during lessons.'],
      ['Higher interest rates may hold back spending.', 'Higher interest rates may boost spending.'],
    ],
    decoys: ['imitate', 'publish'],
  },
  {
    word: 'reinforce', level: 5, pos: 'verb', everyday: 'strengthen', tag: 'Everyday · Learning',
    meaning: 'to make something stronger or more certain',
    he: 'לחזק',
    s: [
      'Regular practice will reinforce what you learned in class.',
      'Engineers used steel bars to reinforce the old wall.',
      'The new data reinforce the idea that sleep improves memory.',
    ],
    pairs: [
      ['Regular practice will help you remember what you learned in class.', 'Regular practice will erase what you learned in class.'],
      ['Engineers used steel bars to make the old wall stronger.', 'Engineers used steel bars to make the old wall weaker.'],
      ['The new data support the idea that sleep improves memory.', 'The new data contradict the idea that sleep improves memory.'],
    ],
    decoys: ['interrupt', 'estimate'],
  },
  {
    word: 'subtle', level: 5, pos: 'adj', everyday: 'barely noticeable', tag: 'Everyday · Observation',
    meaning: 'small and not easy to notice',
    he: 'עדין / לא בולט',
    s: [
      'There was a subtle change in her tone after the meeting.',
      'The film hints at the villain in a subtle way.',
      'The two paintings differ in subtle ways that most visitors miss.',
    ],
    pairs: [
      ['There was a small change in her tone after the meeting that was easy to miss.', 'There was a loud, obvious change in her tone after the meeting.'],
      ['The film hints at the villain in a gentle, indirect way.', 'The film shows the villain in a loud, direct way.'],
      ['The two paintings differ in small ways that most visitors miss.', 'The two paintings differ in obvious ways that every visitor sees.'],
    ],
    decoys: ['costly', 'generous'],
  },
  {
    word: 'concise', level: 5, pos: 'adj', everyday: 'short and clear', tag: 'Everyday · Writing',
    meaning: 'giving a lot of information in few words',
    he: 'תמציתי',
    s: [
      'A concise email is more likely to get a quick answer.',
      'The manual gives a concise summary of the safety rules.',
      'Her notes were concise, so revising was easy.',
    ],
    pairs: [
      ['A short, clear email is more likely to get a quick answer.', 'A long, rambling email is more likely to get a quick answer.'],
      ['The manual gives a short, clear summary of the safety rules.', 'The manual gives a long, rambling summary of the safety rules.'],
      ['Her notes were short and clear, so revising was easy.', 'Her notes were long and messy, so revising was easy.'],
    ],
    decoys: ['careless', 'costly'],
  },
  {
    word: 'exaggerate', level: 5, pos: 'verb', everyday: 'make too much of', tag: 'Everyday · Judgement',
    meaning: 'to make something seem bigger, better or worse than it is',
    he: 'להגזים',
    s: [
      'People often exaggerate small risks and ignore big ones.',
      'It would be wrong to exaggerate the benefits of the new drug.',
      'Travel ads tend to exaggerate how quiet the beaches are.',
    ],
    pairs: [
      ['People often make small risks seem bigger than they are and ignore big ones.', 'People often shrink small risks and notice big ones.'],
      ['It would be wrong to make the benefits of the new drug sound bigger than they are.', 'It would be wrong to make the benefits of the new drug sound smaller than they are.'],
      ['Travel ads tend to make the beaches sound quieter than they are.', 'Travel ads tend to make the beaches sound busier than they are.'],
    ],
    decoys: ['compare', 'recover'],
  },
  {
    word: 'navigate', level: 5, pos: 'verb', everyday: 'find a way through', tag: 'Everyday · Travel',
    meaning: 'to find a way through a place or system that is hard to follow',
    he: 'לנווט',
    s: [
      'New students often struggle to navigate the campus on their first day.',
      'It takes time to navigate a complex tax system.',
      'Good signs help visitors navigate a large hospital.',
    ],
    pairs: [
      ['New students often struggle to find their way around the campus on their first day.', 'New students always find their way around the campus easily on their first day.'],
      ['It takes time to find your way through a complex tax system.', 'You can find your way through a complex tax system in seconds.'],
      ['Good signs help visitors find their way through a large hospital.', 'Good signs make visitors lose their way in a large hospital.'],
    ],
    decoys: ['purchase', 'repair'],
  },
  {
    word: 'foster', level: 6, pos: 'verb', everyday: 'help grow', tag: 'Everyday · People',
    meaning: 'to help something develop and grow',
    he: 'לטפח',
    s: [
      'Group projects can foster trust between classmates.',
      'The library runs events to foster a love of reading.',
      'Open feedback helps foster honest conversation.',
    ],
    pairs: [
      ['Group projects can help trust grow between classmates.', 'Group projects can destroy trust between classmates.'],
      ['The library runs events to help a love of reading grow.', 'The library runs events to put people off reading.'],
      ['Open feedback helps honest conversation develop.', 'Open feedback keeps honest conversation from developing.'],
    ],
    decoys: ['borrow', 'interrupt'],
  },
  {
    word: 'mimic', level: 6, pos: 'verb', everyday: 'copy', tag: 'Everyday · Technology',
    meaning: 'to copy the way someone or something looks, sounds or acts',
    he: 'לחקות',
    s: [
      'Some robots mimic the way animals walk.',
      'Young children mimic the speech of adults.',
      'The software can mimic a human voice.',
    ],
    pairs: [
      ['Some robots copy the way animals walk.', 'Some robots walk in ways animals never do.'],
      ['Young children copy the speech of adults.', 'Young children never copy the speech of adults.'],
      ['The software can copy a human voice.', 'The software cannot copy a human voice.'],
    ],
    decoys: ['weigh', 'arrange'],
  },
  {
    word: 'accumulate', level: 6, pos: 'verb', everyday: 'build up', tag: 'Everyday · Change',
    meaning: 'to gradually collect or grow in amount',
    he: 'להצטבר',
    s: [
      'Dust can accumulate quickly behind old computers.',
      'Savings accumulate when you set aside a little each month.',
      'Small errors accumulate over a long calculation.',
    ],
    pairs: [
      ['Dust can build up quickly behind old computers.', 'Dust can disappear quickly from behind old computers.'],
      ['Savings build up when you set aside a little each month.', 'Savings shrink when you set aside a little each month.'],
      ['Small errors pile up over a long calculation.', 'Small errors cancel out over a long calculation.'],
    ],
    decoys: ['apologize', 'dissolve'],
  },
  {
    word: 'allocate', level: 6, pos: 'verb', everyday: 'share out', tag: 'Everyday · Resources',
    meaning: 'to give out a limited resource for a particular use',
    he: 'להקצות',
    s: [
      'Schools must allocate limited funds carefully.',
      'The manager will allocate tasks at the start of the week.',
      'Cloud providers allocate computing power as demand changes.',
    ],
    pairs: [
      ['Schools must share out limited funds carefully.', 'Schools must hoard limited funds and share none.'],
      ['The manager will give out tasks at the start of the week.', 'The manager will take back all tasks at the start of the week.'],
      ['Cloud providers hand out computing power as demand changes.', 'Cloud providers keep computing power fixed whatever demand does.'],
    ],
    decoys: ['rehearse', 'inherit'],
  },
  {
    word: 'distort', level: 6, pos: 'verb', everyday: 'twist', tag: 'Everyday · Media',
    meaning: 'to change something so that it is no longer accurate',
    he: 'לעוות',
    s: [
      'Heavy editing can distort the meaning of a quote.',
      'Bad lenses distort the edges of a photograph.',
      'Some charts distort the data by cutting off the axis.',
    ],
    pairs: [
      ['Heavy editing can twist the meaning of a quote so it is no longer accurate.', 'Heavy editing can make the meaning of a quote clearer and more accurate.'],
      ['Bad lenses bend the edges of a photograph out of shape.', 'Bad lenses keep the edges of a photograph perfectly straight.'],
      ['Some charts make the data look wrong by cutting off the axis.', 'Some charts show the data accurately because they cut off the axis.'],
    ],
    decoys: ['organize', 'recommend'],
  },
  {
    word: 'scarce', level: 6, pos: 'adj', everyday: 'hard to find', tag: 'Everyday · Resources',
    meaning: 'not available in large enough amounts',
    he: 'נדיר / במחסור',
    s: [
      'Fresh water is scarce in many dry regions.',
      'Jobs became scarce after the factory closed.',
      'When food is scarce, animals travel farther.',
    ],
    pairs: [
      ['Fresh water is hard to find in many dry regions.', 'Fresh water is easy to find in many dry regions.'],
      ['Jobs became hard to find after the factory closed.', 'Jobs became easy to find after the factory closed.'],
      ['When food is hard to find, animals travel farther.', 'When food is easy to find, animals travel farther.'],
    ],
    decoys: ['durable', 'familiar'],
  },
  {
    word: 'obsolete', level: 6, pos: 'adj', everyday: 'out of date', tag: 'Everyday · Technology',
    meaning: 'no longer used because something newer is better',
    he: 'מיושן',
    s: [
      'Many paper forms are now obsolete.',
      'The old phone became obsolete within two years.',
      'Skills can become obsolete faster than people expect.',
    ],
    pairs: [
      ['Many paper forms are now out of date.', 'Many paper forms are now more popular than ever.'],
      ['The old phone was out of date within two years.', 'The old phone was still modern after twenty years.'],
      ['Skills can go out of date faster than people expect.', 'Skills can never go out of date.'],
    ],
    decoys: ['optional', 'accurate'],
  },
  {
    word: 'compensate for', level: 7, pos: 'chunk', everyday: 'make up for', tag: 'Academic · Balance',
    meaning: 'to balance a loss or weakness with something good',
    he: 'לפצות על',
    s: [
      'Extra practice can compensate for a late start.',
      'The airline will compensate for the lost luggage.',
      'Strong writing cannot compensate for weak evidence.',
    ],
    pairs: [
      ['Extra practice can make up for a late start.', 'Extra practice can make a late start worse.'],
      ['The airline will pay you back for the lost luggage.', 'The airline will charge you extra for the lost luggage.'],
      ['Strong writing cannot make up for weak evidence.', 'Strong writing can always make up for weak evidence.'],
    ],
    decoys: ['search for', 'hope for'],
  },
  {
    word: 'offset', level: 7, pos: 'verb', everyday: 'cancel out', tag: 'Academic · Balance',
    meaning: 'to balance or cancel out the effect of something',
    he: 'לקזז / לאזן',
    s: [
      'Lower fuel costs may offset the higher price of the new engine.',
      "Solar panels can offset part of a home's electricity bill.",
      'The company hired extra staff to offset the loss of two key employees.',
    ],
    pairs: [
      ['Lower fuel costs may balance out the higher price of the new engine.', 'Lower fuel costs may add to the higher price of the new engine.'],
      ["Solar panels can cancel out part of a home's electricity bill.", "Solar panels can add to a home's electricity bill."],
      ['The company hired extra staff to make up for the loss of two key employees.', 'The company dismissed extra staff, which made the loss of two key employees worse.'],
    ],
    decoys: ['inspire', 'demonstrate'],
  },
  {
    word: 'curtail', level: 7, pos: 'verb', everyday: 'cut short', tag: 'Academic · Limits',
    meaning: 'to reduce or cut short something',
    he: 'לקצץ / לצמצם',
    s: [
      'Bad weather forced the team to curtail the expedition.',
      'Regulators curtail excessive risk taking.',
      "Budget problems may curtail the museum's opening hours.",
    ],
    pairs: [
      ['Bad weather forced the team to cut the expedition short.', 'Bad weather let the team extend the expedition.'],
      ['Regulators cut back excessive risk taking.', 'Regulators encourage excessive risk taking.'],
      ["Budget problems may cut the museum's opening hours.", "Budget problems may extend the museum's opening hours."],
    ],
    decoys: ['sponsor', 'relocate'],
  },
  {
    word: 'overt', level: 8, pos: 'adj', everyday: 'open and obvious', tag: 'Academic · Behaviour',
    meaning: 'done openly, not hidden',
    he: 'גלוי',
    s: [
      'The company showed overt support for the strike.',
      'There was no overt anger, only quiet frustration.',
      'The rule was never stated in an overt way.',
    ],
    pairs: [
      ['The company showed open and obvious support for the strike.', 'The company hid its support for the strike.'],
      ['There was no open anger, only quiet frustration.', 'There was open anger and no quiet frustration.'],
      ['The rule was never stated in a direct and open way.', 'The rule was always stated in a direct and open way.'],
    ],
    decoys: ['occasional', 'unusual'],
  },
  {
    word: 'nascent', level: 9, pos: 'adj', everyday: 'just starting to develop', tag: 'Academic · Development',
    meaning: 'just beginning to develop',
    he: 'בראשית דרכו',
    s: [
      'The nascent industry still lacks clear rules.',
      'She studied a nascent theory of dark matter.',
      'Investors are cautious about nascent technologies.',
    ],
    pairs: [
      ['The industry that is just starting to develop still lacks clear rules.', 'The long-established industry still lacks clear rules.'],
      ['She studied a theory of dark matter that was just starting to develop.', 'She studied a long-established theory of dark matter.'],
      ['Investors are cautious about technologies that are just starting to develop.', 'Investors are cautious about technologies that have existed for decades.'],
    ],
    decoys: ['permanent', 'distant'],
  },
];
