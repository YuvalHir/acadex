import type { AcademicCardContent } from '../types';
import { DECOYS, EXTRA_SEEDS, PAIRS } from './wordBankExtra';

/**
 * Word-centric built-in bank (Phase 7). Every entry is ONE word/concept with
 * three distinct sentences (the target appears in the SAME grammatical form in
 * all three, so the everyday phrase can replace it in any of them), a plain
 * meaning, an everyday phrase for the Upgrade game, a Hebrew gloss and a
 * True Meaning pair. The pair is written for sentence 1 (`sentences[0]`).
 */
interface WordSeed {
  word: string;
  level: number;
  pos: 'adj' | 'verb' | 'conn' | 'chunk';
  everyday: string;
  meaning: string;
  he: string;
  tag: string;
  s: [string, string, string];
  tm: [string, string];
}

const SEEDS: WordSeed[] = [
  // ---- Everyday-to-academic verbs and adjectives -------------------------
  {
    word: 'overlook', level: 3, pos: 'verb', everyday: 'fail to notice', tag: 'Everyday · Tech',
    meaning: 'to fail to notice something, or to skip past it by accident',
    he: 'לפספס / להתעלם מ',
    s: [
      'Most people overlook tiny privacy toggles hidden deep inside phone settings.',
      'It is easy to overlook a small typo in your own essay.',
      'Busy drivers often overlook the speed limit signs on quiet roads.',
    ],
    tm: ['Most people do not notice the small privacy switches in their phone settings.', 'Most people carefully check every privacy switch in their phone settings.'],
  },
  {
    word: 'restore', level: 3, pos: 'verb', everyday: 'bring back', tag: 'Everyday · Habits',
    meaning: 'to bring something back to a good or normal state',
    he: 'להחזיר / לשחזר',
    s: [
      'A ten-minute walk after lunch can restore your afternoon focus.',
      'The technician managed to restore the files that were deleted by mistake.',
      'A good night of sleep will restore most of your energy.',
    ],
    tm: ['A short walk after lunch can bring your focus back.', 'A short walk after lunch makes your focus disappear.'],
  },
  {
    word: 'reluctant', level: 4, pos: 'adj', everyday: 'not keen', tag: 'Everyday · Work',
    meaning: 'unwilling and hesitant to do something',
    he: 'מסויג / נרתע',
    s: [
      'Many new users are reluctant to share personal data with an unknown app.',
      'She was reluctant to admit that the plan had failed.',
      'The team was reluctant to change a system that already worked.',
    ],
    tm: ['New users hesitate to give personal data to an app they do not know.', 'New users happily give personal data to any app they find.'],
  },
  {
    word: 'thrive', level: 4, pos: 'verb', everyday: 'do really well', tag: 'Everyday · Life',
    meaning: 'to grow, develop or succeed strongly',
    he: 'לשגשג',
    s: [
      'Small cafes can thrive when they know their neighbourhood well.',
      'Most houseplants thrive in bright but indirect light.',
      'Some students thrive under tight deadlines.',
    ],
    tm: ['Small cafes can do very well when they understand their area.', 'Small cafes usually fail when they understand their area.'],
  },
  {
    word: 'elevate', level: 4, pos: 'verb', everyday: 'improve', tag: 'Everyday · Food',
    meaning: 'to raise something to a higher or better level',
    he: 'לשדרג / להעלות',
    s: [
      'Fresh basil and garlic can elevate a plain bowl of pasta.',
      'A clear headline can elevate an ordinary article.',
      'Good lighting will elevate any small apartment.',
    ],
    tm: ['Fresh basil and garlic can make plain pasta much better.', 'Fresh basil and garlic make plain pasta worse.'],
  },
  {
    word: 'tend to', level: 4, pos: 'chunk', everyday: 'usually', tag: 'Academic · Chunks',
    meaning: 'to usually do something, or to be likely to do it',
    he: 'נוטה ל',
    s: [
      'People tend to underestimate how long a simple task will take.',
      'Larger companies tend to move more slowly than start-ups.',
      'Students tend to remember the end of a lecture better than the middle.',
    ],
    tm: ['People usually think a simple task will take less time than it really does.', 'People usually think a simple task will take more time than it really does.'],
  },
  {
    word: 'inevitable', level: 5, pos: 'adj', everyday: 'certain to happen', tag: 'Academic · Logic',
    meaning: 'certain to happen and impossible to avoid',
    he: 'בלתי נמנע',
    s: [
      'Some delay is inevitable when hundreds of people use the same server.',
      'Mistakes are inevitable when you learn a new language.',
      'After the merger, job cuts seemed inevitable.',
    ],
    tm: ['Some delay will certainly happen when many people share one server.', 'Some delay can easily be avoided when many people share one server.'],
  },
  {
    word: 'substantial', level: 5, pos: 'adj', everyday: 'very large', tag: 'Academic · Data',
    meaning: 'large in amount, size or importance',
    he: 'ניכר / משמעותי',
    s: [
      'A substantial share of the budget goes to rent.',
      'The study found a substantial gap between the two groups.',
      'The new route saved a substantial amount of fuel.',
    ],
    tm: ['A big part of the money is spent on rent.', 'Only a tiny part of the money is spent on rent.'],
  },
  {
    word: 'moreover', level: 5, pos: 'conn', everyday: 'what is more', tag: 'Connectors · Addition',
    meaning: 'adds a second point that supports the first',
    he: 'יתרה מזאת',
    s: [
      'The new plan saves money; moreover, it is easier to manage.',
      'The course is free. Moreover, it comes with a certificate.',
      'The tool is fast, and moreover it works offline.',
    ],
    tm: ['The plan saves money and also has another advantage.', 'The plan saves money but also has a disadvantage.'],
  },
  {
    word: 'whereas', level: 5, pos: 'conn', everyday: 'but', tag: 'Connectors · Contrast',
    meaning: 'compares two things that are different from each other',
    he: 'ואילו',
    s: [
      'Cats usually sleep during the day, whereas dogs wake up early.',
      'The first plan is cheap, whereas the second one is faster.',
      'Some students prefer notes, whereas others learn by talking.',
    ],
    tm: ['Cats are sleepy by day, but dogs are awake early.', 'Cats and dogs both wake up early in the day.'],
  },
  {
    word: 'unless', level: 5, pos: 'conn', everyday: 'except if', tag: 'Connectors · Condition',
    meaning: 'introduces the only case in which something will not happen',
    he: 'אלא אם כן',
    s: [
      'The match will go ahead unless it rains.',
      'You cannot enter unless you have a ticket.',
      'Prices will stay high unless supply increases.',
    ],
    tm: ['Rain is the only thing that would stop the match.', 'The match will only take place if it rains.'],
  },
  {
    word: 'take into account', level: 5, pos: 'chunk', everyday: 'think about', tag: 'Academic · Chunks',
    meaning: 'to consider something when you make a decision',
    he: 'לקחת בחשבון',
    s: [
      'Designers must take into account older users who read slowly.',
      'A fair grade should take into account how much students improved.',
      'The plan failed to take into account the cost of travel.',
    ],
    tm: ['Designers need to think about older users who read slowly.', 'Designers need to ignore older users who read slowly.'],
  },
  {
    word: 'a wide range of', level: 5, pos: 'chunk', everyday: 'many different', tag: 'Academic · Chunks',
    meaning: 'many different kinds of something',
    he: 'מגוון רחב של',
    s: [
      'The library offers a wide range of tools for beginners.',
      'The survey covered a wide range of opinions about remote work.',
      'The clinic treats a wide range of sports injuries.',
    ],
    tm: ['The library has many different tools for beginners.', 'The library has only one tool for beginners.'],
  },
  {
    word: 'in terms of', level: 5, pos: 'chunk', everyday: 'when it comes to', tag: 'Academic · Chunks',
    meaning: 'used to say which side of a topic you are talking about',
    he: 'מבחינת',
    s: [
      'The new laptop is impressive in terms of battery life.',
      'The two cities are very different in terms of cost.',
      'We compared the apps in terms of speed.',
    ],
    tm: ['The laptop does very well when you look at battery life.', 'The laptop does badly when you look at battery life.'],
  },
  {
    word: 'hinder', level: 6, pos: 'verb', everyday: 'get in the way of', tag: 'Academic · Verbs',
    meaning: 'to make it harder for something to happen or progress',
    he: 'להפריע / לעכב',
    s: [
      'Constant noise can hinder concentration in open offices.',
      'Weak funding may hinder the progress of the project.',
      'Strict rules should not hinder honest questions.',
    ],
    tm: ['Constant noise can make it harder to focus in an open office.', 'Constant noise can make it easier to focus in an open office.'],
  },
  {
    word: 'facilitate', level: 6, pos: 'verb', everyday: 'support', tag: 'Academic · Verbs',
    meaning: 'to make a process easier or more likely',
    he: 'להקל / לאפשר',
    s: [
      'Shared folders facilitate teamwork across different time zones.',
      'A good teacher will facilitate discussion instead of lecturing all hour.',
      'New software can facilitate faster payments.',
    ],
    tm: ['Shared folders make teamwork across time zones easier.', 'Shared folders make teamwork across time zones harder.'],
  },
  {
    word: 'fluctuate', level: 6, pos: 'verb', everyday: 'go up and down', tag: 'Academic · Verbs',
    meaning: 'to change often, rising and falling',
    he: 'להתנודד / להשתנות',
    s: [
      'Fuel prices fluctuate with the seasons.',
      'Her mood seemed to fluctuate during the week of exams.',
      'Signal strength can fluctuate in crowded stadiums.',
    ],
    tm: ['Fuel prices rise and fall during the year.', 'Fuel prices stay the same all year.'],
  },
  {
    word: 'draw on', level: 6, pos: 'chunk', everyday: 'use', tag: 'Academic · Chunks',
    meaning: 'to use knowledge, experience or a resource that you already have',
    he: 'להסתמך על',
    s: [
      'Good writers draw on personal experience.',
      'The team will draw on last year\'s data to plan the launch.',
      'Teachers often draw on stories to explain hard ideas.',
    ],
    tm: ['Good writers make use of what they have lived through.', 'Good writers avoid anything they have lived through.'],
  },
  {
    word: 'coherent', level: 6, pos: 'adj', everyday: 'clear and logical', tag: 'Academic · Writing',
    meaning: 'clear, logical and easy to follow',
    he: 'קוהרנטי / מגובש',
    s: [
      'A coherent argument moves from one point to the next without gaps.',
      'The report was long but not coherent.',
      'She gave a coherent summary of a very messy meeting.',
    ],
    tm: ['A good argument moves from point to point in a logical way.', 'A good argument jumps between points with no logic.'],
  },
  {
    word: 'ambiguous', level: 6, pos: 'adj', everyday: 'unclear', tag: 'Academic · Writing',
    meaning: 'having more than one possible meaning, so it is not clear',
    he: 'דו-משמעי',
    s: [
      'The contract wording was ambiguous, so both sides read it differently.',
      'An ambiguous headline can mislead readers.',
      'His answer was ambiguous enough to please everyone.',
    ],
    tm: ['The contract could be understood in two ways, so each side read it differently.', 'The contract was very clear, so both sides read it the same way.'],
  },
  {
    word: 'viable', level: 6, pos: 'adj', everyday: 'workable', tag: 'Academic · Business',
    meaning: 'able to work successfully in practice',
    he: 'בר-קיימא / ישים',
    s: [
      'The start-up needs a viable plan for earning money.',
      'Solar power is now a viable option for many homes.',
      'Without more customers, the shop is not viable.',
    ],
    tm: ['The start-up needs a plan that can really make money.', 'The start-up needs a plan that cannot really make money.'],
  },
  {
    word: 'feasible', level: 6, pos: 'adj', everyday: 'doable', tag: 'Academic · Planning',
    meaning: 'possible to do in a practical way',
    he: 'בר-ביצוע',
    s: [
      'Finishing the whole app in one week is not feasible.',
      'The engineers say a smaller design is feasible.',
      'A feasible schedule leaves time for testing.',
    ],
    tm: ['It is not realistic to finish the whole app in a week.', 'It is easy to finish the whole app in a week.'],
  },
  {
    word: 'plausible', level: 6, pos: 'adj', everyday: 'believable', tag: 'Academic · Reasoning',
    meaning: 'reasonable and likely to be true',
    he: 'סביר / מתקבל על הדעת',
    s: [
      'The detective found a plausible explanation for the missing keys.',
      'Her excuse sounded plausible at first.',
      'Scientists test every plausible theory before choosing one.',
    ],
    tm: ['The detective found an explanation that could well be true.', 'The detective found an explanation that could not possibly be true.'],
  },
  {
    word: 'subsequent', level: 6, pos: 'adj', everyday: 'later', tag: 'Academic · Writing',
    meaning: 'coming after something else in time or order',
    he: 'עוקב / שלאחר מכן',
    s: [
      'The first test failed, but subsequent tests were successful.',
      'Subsequent versions of the app fixed the bug.',
      'Her subsequent visits became shorter.',
    ],
    tm: ['The first test failed, but the tests that came after it worked.', 'The first test worked, but the tests that came after it failed.'],
  },
  {
    word: 'hence', level: 6, pos: 'conn', everyday: 'which explains', tag: 'Connectors · Cause',
    meaning: 'shows that the next thing is a result of what was just said',
    he: 'מכאן / לכן',
    s: [
      'The road was icy; hence the delay.',
      'Demand doubled, hence the higher prices.',
      'He studied for weeks, hence his calm on exam day.',
    ],
    tm: ['The icy road caused the delay.', 'The delay caused the road to be icy.'],
  },
  {
    word: 'nevertheless', level: 6, pos: 'conn', everyday: 'even so', tag: 'Connectors · Contrast',
    meaning: 'shows that something is true in spite of what was just said',
    he: 'בכל זאת / אף על פי כן',
    s: [
      'The test was hard; nevertheless, most students passed.',
      'Costs rose sharply. Nevertheless, the project continued.',
      'She was tired; nevertheless, she finished the run.',
    ],
    tm: ['The test was hard, but most students still passed.', 'The test was hard, so most students failed.'],
  },
  {
    word: 'consequently', level: 6, pos: 'conn', everyday: 'as a result', tag: 'Connectors · Cause',
    meaning: 'shows that the next thing happened because of what came before',
    he: 'כתוצאה מכך',
    s: [
      'The server crashed; consequently, several orders were lost.',
      'Rents rose quickly. Consequently, many students moved out of the city.',
      'The factory closed, and consequently the town lost its main employer.',
    ],
    tm: ['The crash caused some orders to be lost.', 'Some orders were lost first, and that caused the crash.'],
  },
  {
    word: 'accounts for', level: 6, pos: 'chunk', everyday: 'makes up', tag: 'Academic · Chunks',
    meaning: 'forms a certain part or share of a total',
    he: 'מהווה',
    s: [
      'Housing accounts for most of his monthly spending.',
      'Tourism accounts for a third of the town\'s income.',
      'Rent accounts for nearly half of the family budget.',
    ],
    tm: ['Most of his monthly spending goes on housing.', 'Housing is only a small part of his monthly spending.'],
  },
  {
    word: 'negligible', level: 6, pos: 'adj', everyday: 'too small to matter', tag: 'Academic · Data',
    meaning: 'so small or unimportant that it can be ignored',
    he: 'זניח',
    s: [
      'The difference in battery life between the two models is negligible.',
      'Their carbon footprint was negligible compared with the factory next door.',
      'After the update, the delay became negligible for most users.',
    ],
    tm: ['The two models last almost exactly the same time.', 'One model lasts far longer than the other.'],
  },
  {
    word: 'tangible', level: 7, pos: 'adj', everyday: 'visible', tag: 'Academic · Results',
    meaning: 'real and clear enough to be seen or measured',
    he: 'מוחשי',
    s: [
      'The new bike lanes brought tangible benefits within a month.',
      'Managers want tangible results, not promises.',
      'There is no tangible evidence that the pill works.',
    ],
    tm: ['The new bike lanes gave clear, real benefits within a month.', 'The new bike lanes gave no real benefits within a month.'],
  },
  {
    word: 'prevalent', level: 7, pos: 'adj', everyday: 'very common', tag: 'Academic · Society',
    meaning: 'widespread and common at a particular time or place',
    he: 'נפוץ',
    s: [
      'Remote work is now prevalent in the software industry.',
      'The disease was once prevalent in the region.',
      'Short videos are prevalent among teenagers.',
    ],
    tm: ['Working from home is now very common in software.', 'Working from home is now very rare in software.'],
  },
  {
    word: 'arbitrary', level: 7, pos: 'adj', everyday: 'random', tag: 'Academic · Reasoning',
    meaning: 'based on chance or personal choice, not on a clear reason',
    he: 'שרירותי',
    s: [
      'The deadline felt arbitrary because nobody could explain it.',
      'Choosing a team name was an arbitrary decision.',
      'The rules seem arbitrary to new employees.',
    ],
    tm: ['The deadline seemed random since no one could give a reason.', 'The deadline seemed logical since everyone could give a reason.'],
  },
  {
    word: 'mitigate', level: 7, pos: 'verb', everyday: 'reduce', tag: 'Academic · Verbs',
    meaning: 'to make something bad less serious or less harmful',
    he: 'להפחית / למתן',
    s: [
      'Planting trees can mitigate the effects of heat in crowded cities.',
      'Good sleep helps mitigate stress before exams.',
      'Engineers added a second pump to mitigate the risk of flooding.',
    ],
    tm: ['Trees can make the effects of heat in cities less bad.', 'Trees make the effects of heat in cities worse.'],
  },
  {
    word: 'alleviate', level: 7, pos: 'verb', everyday: 'ease', tag: 'Academic · Verbs',
    meaning: 'to make pain or a problem less severe',
    he: 'להקל',
    s: [
      'A short walk can alleviate a headache.',
      'New buses should alleviate traffic near the stadium.',
      'The grant will alleviate some of the pressure on small farms.',
    ],
    tm: ['A short walk can make a headache feel better.', 'A short walk can make a headache feel worse.'],
  },
  {
    word: 'undermine', level: 7, pos: 'verb', everyday: 'weaken', tag: 'Academic · Verbs',
    meaning: 'to make something less strong or less effective, often slowly',
    he: 'לערער / לחתור תחת',
    s: [
      'Constant changes to the plan can undermine trust in the manager.',
      'Small leaks may undermine the whole foundation.',
      'Unfair grading can undermine students\' motivation.',
    ],
    tm: ['Changing the plan all the time can slowly reduce trust in the manager.', 'Changing the plan all the time can build trust in the manager.'],
  },
  {
    word: 'scrutinize', level: 7, pos: 'verb', everyday: 'check very closely', tag: 'Academic · Verbs',
    meaning: 'to examine something very carefully and in detail',
    he: 'לבחון בקפדנות',
    s: [
      'Auditors scrutinize every invoice before the accounts are signed.',
      'Reviewers will scrutinize the method section of the paper.',
      'Voters scrutinize each promise made during the campaign.',
    ],
    tm: ['Auditors look at every invoice very carefully before signing the accounts.', 'Auditors sign the accounts without looking at the invoices.'],
  },
  {
    word: 'deteriorate', level: 7, pos: 'verb', everyday: 'get worse', tag: 'Academic · Verbs',
    meaning: 'to become worse over time',
    he: 'להידרדר',
    s: [
      'Air quality can deteriorate quickly during a heatwave.',
      'Without repairs, the old bridge will deteriorate.',
      'Her health began to deteriorate last winter.',
    ],
    tm: ['Air quality can quickly get worse in a heatwave.', 'Air quality can quickly get better in a heatwave.'],
  },
  {
    word: 'give rise to', level: 7, pos: 'chunk', everyday: 'cause', tag: 'Academic · Chunks',
    meaning: 'to cause something to begin or happen',
    he: 'לגרום ל / להוליד',
    s: [
      'Poor design can give rise to costly errors.',
      'Rapid growth may give rise to new problems.',
      'The discovery could give rise to a whole new field of research.',
    ],
    tm: ['Bad design can cause expensive mistakes.', 'Bad design can prevent expensive mistakes.'],
  },
  {
    word: 'at the expense of', level: 7, pos: 'chunk', everyday: 'while harming', tag: 'Academic · Chunks',
    meaning: 'gaining one thing while damaging or losing another',
    he: 'על חשבון',
    s: [
      'He chased speed at the expense of quality.',
      'Many apps grow quickly at the expense of user privacy.',
      'She built a career at the expense of her free time.',
    ],
    tm: ['He wanted speed and the quality suffered.', 'He wanted speed and the quality improved too.'],
  },
  {
    word: 'resilient', level: 7, pos: 'adj', everyday: 'tough', tag: 'Academic · Systems',
    meaning: 'able to recover quickly after problems or shocks',
    he: 'עמיד / גמיש',
    s: [
      'A resilient network keeps working even when one server fails.',
      'Resilient teams learn from failure instead of hiding it.',
      'Small farms are often resilient in bad years.',
    ],
    tm: ['The network keeps going even if one server breaks.', 'The network stops completely if one server breaks.'],
  },
  {
    word: 'profound', level: 7, pos: 'adj', everyday: 'very deep', tag: 'Academic · Impact',
    meaning: 'very strong, deep or far-reaching',
    he: 'עמוק',
    s: [
      'The invention of the printing press had a profound effect on education.',
      'She felt a profound sense of relief.',
      'The report describes profound changes in how people work.',
    ],
    tm: ['The printing press changed education in a very big way.', 'The printing press changed education in a very small way.'],
  },
  {
    word: 'inherent', level: 7, pos: 'adj', everyday: 'built-in', tag: 'Academic · Reasoning',
    meaning: 'existing as a natural and permanent part of something',
    he: 'טבוע / מובנה',
    s: [
      'Every experiment carries inherent risk.',
      'The study discusses the inherent limits of online surveys.',
      'Some uncertainty is inherent to weather forecasts.',
    ],
    tm: ['Every experiment carries some risk by its very nature.', 'Some experiments carry a risk only by bad luck.'],
  },
  {
    word: 'exacerbate', level: 8, pos: 'verb', everyday: 'worsen', tag: 'Academic · Verbs',
    meaning: 'to make a problem or a bad situation worse',
    he: 'להחמיר',
    s: [
      'Skipping meals can exacerbate stress during exam week.',
      'Cutting the bus service would exacerbate the traffic problem.',
      'Heavy rain could exacerbate the damage to the old road.',
    ],
    tm: ['Not eating can make exam stress worse.', 'Not eating can make exam stress go away.'],
  },
  {
    word: 'albeit', level: 8, pos: 'conn', everyday: 'even if', tag: 'Connectors · Concession',
    meaning: 'introduces a point that makes the main idea a little weaker',
    he: 'אם כי',
    s: [
      'The solution works, albeit slowly.',
      'He agreed, albeit reluctantly.',
      'The app is useful, albeit a little confusing at first.',
    ],
    tm: ['The solution works, but it is not fast.', 'The solution works, and it is very fast.'],
  },
  {
    word: 'whereby', level: 8, pos: 'conn', everyday: 'by which', tag: 'Connectors · Method',
    meaning: 'describes the way or system through which something happens',
    he: 'שבאמצעותו / לפיו',
    s: [
      'The company introduced a system whereby staff choose their own hours.',
      'The city runs a scheme whereby residents can borrow tools for free.',
      'They agreed on a process whereby every change must be reviewed.',
    ],
    tm: ['Under the system, staff can pick their own working hours.', 'Under the system, the company picks the working hours for its staff.'],
  },
  {
    word: 'on the grounds that', level: 8, pos: 'chunk', everyday: 'because', tag: 'Academic · Chunks',
    meaning: 'giving a reason, often a formal one, for a decision',
    he: 'בנימוק ש',
    s: [
      'He declined the offer on the grounds that he lacked time.',
      'The request was rejected on the grounds that it was incomplete.',
      'She objected on the grounds that the data were out of date.',
    ],
    tm: ['He said no because he did not have enough time.', 'He said no even though he had plenty of time.'],
  },
  {
    word: 'ubiquitous', level: 8, pos: 'adj', everyday: 'found everywhere', tag: 'Academic · Tech',
    meaning: 'seeming to be present everywhere at the same time',
    he: 'נפוץ בכל מקום',
    s: [
      'Smartphones are ubiquitous in modern cities.',
      'The brand\'s logo was ubiquitous within two years.',
      'Cameras are now ubiquitous, and that has changed how people behave in public.',
    ],
    tm: ['You can see smartphones almost everywhere in modern cities.', 'You can hardly ever see smartphones in modern cities.'],
  },
  {
    word: 'notwithstanding', level: 9, pos: 'conn', everyday: 'despite', tag: 'Connectors · Concession',
    meaning: 'in spite of something, used in formal writing',
    he: 'על אף',
    s: [
      'Notwithstanding the cost, the team bought the new tool.',
      'The flight left on time, notwithstanding the storm.',
      'Notwithstanding earlier warnings, the bridge stayed open.',
    ],
    tm: ['The team bought the tool even though it was costly.', 'The team did not buy the tool because it was costly.'],
  },
  {
    word: 'insofar as', level: 9, pos: 'conn', everyday: 'to the degree that', tag: 'Connectors · Limit',
    meaning: 'limits a claim: it is true only to the degree that something else is true',
    he: 'במידה ש',
    s: [
      'The model is useful insofar as it predicts real behaviour.',
      'The law is fair insofar as it applies to everyone equally.',
      'A theory matters insofar as it can be tested.',
    ],
    tm: ['The model is only as useful as its ability to predict real behaviour.', 'The model is useful whether or not it predicts real behaviour.'],
  },
];

function build(
  seed: Omit<WordSeed, 'tm'>,
  pairs: [string, string][],
  decoys: string[]
): AcademicCardContent {
  const tmp = pairs.map(([correct, flippedLogic]) => ({ correct, flippedLogic }));
  return {
    id: `wb-${seed.word.replace(/\s+/g, '-')}`,
    kind: seed.pos === 'conn' ? 'cloze' : 'chunk',
    track: seed.pos === 'conn' ? 'connectors' : seed.level <= 4.5 ? 'ngsl' : 'nawl',
    difficultyLevel: seed.level,
    sourceTag: seed.tag,
    sentence: seed.s[0],
    sentences: [...seed.s],
    targetChunk: seed.word,
    targetLemma: seed.word.toLowerCase(),
    l2Rephrase: seed.meaning,
    l1Translation: seed.he,
    everyday: seed.everyday,
    pos: seed.pos,
    trueMeaningPair: tmp[0],
    trueMeaningPairs: tmp,
    decoys: [...decoys],
  };
}

export const WORD_BANK: AcademicCardContent[] = [
  ...SEEDS.map((seed) => {
    const extra = PAIRS[seed.word];
    return build(seed, [seed.tm, ...(extra ?? [])], DECOYS[seed.word] ?? []);
  }),
  ...EXTRA_SEEDS.map((e) => build(e, e.pairs, e.decoys)),
];
