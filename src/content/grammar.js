// Grammar lessons: gender, matching endings and the first four cases.
// In texts, *…* highlights an ending. Drill items:
//   choose: { prompt with ___, hint, options, answer, why }
//   sort:   { word, en, answer: 'm' | 'f' | 'n', why }
// Phrase `distract` lists wrong words that appear among the tiles when building the sentence.

const choose = (prompt, hint, options, answer, why) => ({ t: 'choose', prompt, hint, options, answer, why })
const sort = (word, en, answer, why) => ({
  t: 'sort',
  word,
  en,
  answer,
  why: why ?? {
    m: `${word} ends in a consonant, so it is masculine: ten ${word}.`,
    f: `${word} ends in -a, so it is feminine: tá ${word}.`,
    n: `${word} ends in -${word.slice(-1)}, so it is neuter: to ${word}.`,
  }[answer],
})

export const grammarUnits = [
  // ---------------------------------------------------------------- gender
  {
    id: 'gender',
    title: 'Masculine, feminine, neuter',
    subtitle: 'Why every word has a gender',
    goal: 'You can tell the gender of most nouns and use ten, tá and to.',
    steps: ['intro', 'explain', 'learn', 'drill', 'build', 'speak', 'together'],
    intro: [
      'Slovak has no "a" or "the". Instead, every noun is masculine, feminine or neuter.',
      'The good news: the last letter of a noun usually tells you the gender. This lesson gives you the rule and lots of practice.',
    ],
    explain: [
      {
        title: 'Every noun has a gender',
        body: [
          'A noun is masculine, feminine or neuter. The gender decides how the words around it change.',
          'Three small words show the gender. They mean "the" or "that":',
        ],
        table: {
          head: ['Gender', 'Word', 'Example'],
          rows: [
            ['Masculine', 'ten', 'ten chlieb (the bread)'],
            ['Feminine', 'tá', 'tá káva (the coffee)'],
            ['Neuter', 'to', 'to mlieko (the milk)'],
          ],
        },
      },
      {
        title: 'Read the ending',
        body: ['Most of the time the last letter tells you the gender.'],
        table: {
          head: ['Gender', 'Ends in', 'Examples'],
          rows: [
            ['Masculine', 'a consonant', 'chlieb, syr, stôl, pes'],
            ['Feminine', '-a', 'káva, voda, škola, kniha'],
            ['Neuter', '-o or -e', 'mlieko, pivo, mesto, more'],
          ],
        },
      },
      {
        title: 'Exceptions to remember',
        body: [
          'Some feminine words end in a consonant, like noc (night). Learn them as they come.',
          'A few words for men end in -a, like tata (dad). They are still masculine.',
          'Tip: always learn a new noun together with ten, tá or to.',
        ],
      },
    ],
    phrases: [
      { id: 'ge-chlieb', sk: 'ten chlieb', en: 'the bread (masculine)', say: 'ten khlyeb', note: 'Masculine: ends in a consonant.' },
      { id: 'ge-syr', sk: 'ten syr', en: 'the cheese (masculine)', say: 'ten sir' },
      { id: 'ge-stol', sk: 'ten stôl', en: 'the table (masculine)', say: 'ten stwol', note: 'ô sounds like "wo".' },
      { id: 'ge-pes', sk: 'ten pes', en: 'the dog (masculine)', say: 'ten pes' },
      { id: 'ge-kava', sk: 'tá káva', en: 'the coffee (feminine)', say: 'tah KAH-va', note: 'Feminine: ends in -a.' },
      { id: 'ge-voda', sk: 'tá voda', en: 'the water (feminine)', say: 'tah VO-da' },
      { id: 'ge-skola', sk: 'tá škola', en: 'the school (feminine)', say: 'tah SHKO-la' },
      { id: 'ge-noc', sk: 'tá noc', en: 'the night (feminine)', say: 'tah nots', note: 'An exception: feminine, but ends in a consonant.' },
      { id: 'ge-mlieko', sk: 'to mlieko', en: 'the milk (neuter)', say: 'to MLYE-ko', note: 'Neuter: ends in -o.' },
      { id: 'ge-pivo', sk: 'to pivo', en: 'the beer (neuter)', say: 'to PEE-vo' },
      { id: 'ge-mesto', sk: 'to mesto', en: 'the town (neuter)', say: 'to MES-to' },
      { id: 'ge-more', sk: 'to more', en: 'the sea (neuter)', say: 'to MO-re', note: 'Neuter: ends in -e.' },
      { id: 'ge-s-pes', sk: 'To je ten pes', en: 'That is the dog', say: 'to ye ten pes' },
      { id: 'ge-s-kava', sk: 'To je tá káva', en: 'That is the coffee', say: 'to ye tah KAH-va' },
      { id: 'ge-s-voda', sk: 'To je tá voda', en: 'That is the water', say: 'to ye tah VO-da' },
      { id: 'ge-s-mlieko', sk: 'To je to mlieko', en: 'That is the milk', say: 'to ye to MLYE-ko' },
    ],
    drills: [
      sort('chlieb', 'bread', 'm'),
      sort('káva', 'coffee', 'f'),
      sort('mlieko', 'milk', 'n'),
      sort('stôl', 'table', 'm'),
      sort('voda', 'water', 'f'),
      sort('auto', 'car', 'n'),
      sort('škola', 'school', 'f'),
      sort('pes', 'dog', 'm'),
      sort('mesto', 'town', 'n'),
      sort('kniha', 'book', 'f'),
      sort('pivo', 'beer', 'n'),
      sort('syr', 'cheese', 'm'),
      sort('dom', 'house', 'm'),
      sort('more', 'sea', 'n'),
      sort('ulica', 'street', 'f'),
      sort('noc', 'night', 'f', 'noc ends in a consonant, but it is one of the feminine exceptions: tá noc.'),
      sort('tata', 'dad', 'm', 'tata ends in -a, but it means "dad", so it is masculine: ten tata.'),
      choose('___ voda', 'the water', ['ten', 'tá', 'to'], 'tá', 'voda ends in -a: feminine, so tá voda.'),
      choose('___ pivo', 'the beer', ['ten', 'tá', 'to'], 'to', 'pivo ends in -o: neuter, so to pivo.'),
      choose('___ pes', 'the dog', ['ten', 'tá', 'to'], 'ten', 'pes ends in a consonant: masculine, so ten pes.'),
      choose('___ škola', 'the school', ['ten', 'tá', 'to'], 'tá', 'škola ends in -a: feminine, so tá škola.'),
      choose('___ more', 'the sea', ['ten', 'tá', 'to'], 'to', 'more ends in -e: neuter, so to more.'),
      choose('___ syr', 'the cheese', ['ten', 'tá', 'to'], 'ten', 'syr ends in a consonant: masculine, so ten syr.'),
    ],
    dialog: null,
    together: [
      'Point at ten objects around you. Say ten, tá or to plus the word, for example ten stôl. Your partner says whether you are right.',
      'Your partner names a Slovak noun. You answer with the right little word: ten, tá or to. Switch after ten words.',
      'Say the sentence To je … for five things in the room, for example To je tá voda.',
    ],
  },

  // ------------------------------------------------------------- agreement
  {
    id: 'agreement',
    title: 'Matching endings',
    subtitle: 'Good, big, new and "my"',
    goal: 'You can make describing words and "my" match the gender of the noun.',
    steps: ['intro', 'explain', 'learn', 'drill', 'build', 'speak', 'together'],
    intro: [
      'In Slovak, a word that describes a noun changes to match its gender.',
      'You learn one set of endings: -ý, -á, -é. The same set works for most describing words.',
    ],
    explain: [
      {
        title: 'Describing words match the noun',
        body: ['Look at the ending of dobrý (good). It changes with the gender of the noun:'],
        table: {
          head: ['Gender', 'Ending', 'Example'],
          rows: [
            ['Masculine', '-ý', 'dobr*ý* chlieb'],
            ['Feminine', '-á', 'dobr*á* káva'],
            ['Neuter', '-é', 'dobr*é* mlieko'],
          ],
        },
        after: ['The same endings work for veľký (big), malý (small), nový (new) and studený (cold).'],
      },
      {
        title: 'The word for "my" matches too',
        body: ['My changes in the same way, only the words look different:'],
        table: {
          head: ['Gender', 'My', 'Example'],
          rows: [
            ['Masculine', 'môj', 'môj brat (my brother)'],
            ['Feminine', 'moj*a*', 'moja sestra (my sister)'],
            ['Neuter', 'moj*e*', 'moje auto (my car)'],
          ],
        },
      },
      {
        title: 'With "is" it still matches',
        body: ['When you say something is good or new, the ending still follows the noun:'],
        examples: [
          { sk: 'Chlieb je dobr*ý*.', en: 'The bread is good.', audio: 'Chlieb je dobrý.' },
          { sk: 'Káva je dobr*á*.', en: 'The coffee is good.', audio: 'Káva je dobrá.' },
          { sk: 'Mlieko je dobr*é*.', en: 'The milk is good.', audio: 'Mlieko je dobré.' },
        ],
        after: ['Find the gender first (ten, tá, to), then choose the ending.'],
      },
    ],
    phrases: [
      { id: 'ag-dobry', sk: 'dobr*ý* chlieb', en: 'good bread', say: 'DOB-ree khlyeb' },
      { id: 'ag-dobra', sk: 'dobr*á* káva', en: 'good coffee', say: 'DOB-rah KAH-va' },
      { id: 'ag-dobre', sk: 'dobr*é* mlieko', en: 'good milk', say: 'DOB-reh MLYE-ko' },
      { id: 'ag-velky', sk: 'veľk*ý* pes', en: 'a big dog', say: 'VEL-kee pes' },
      { id: 'ag-velka', sk: 'veľk*á* škola', en: 'a big school', say: 'VEL-kah SHKO-la' },
      { id: 'ag-velke', sk: 'veľk*é* mesto', en: 'a big town', say: 'VEL-keh MES-to' },
      { id: 'ag-moj', sk: 'môj brat', en: 'my brother', say: 'mwoy brat' },
      { id: 'ag-moja', sk: 'moj*a* sestra', en: 'my sister', say: 'MO-ya SES-tra' },
      { id: 'ag-moje', sk: 'moj*e* auto', en: 'my car', say: 'MO-ye OW-to' },
      { id: 's-ag-chlieb', sk: 'Chlieb je dobr*ý*', en: 'The bread is good', say: 'khlyeb ye DOB-ree', distract: ['dobrá', 'dobré'] },
      { id: 's-ag-kava', sk: 'Káva je dobr*á*', en: 'The coffee is good', say: 'KAH-va ye DOB-rah', distract: ['dobrý', 'dobré'] },
      { id: 's-ag-mlieko', sk: 'Mlieko je dobr*é*', en: 'The milk is good', say: 'MLYE-ko ye DOB-reh', distract: ['dobrý', 'dobrá'] },
      { id: 's-ag-brat', sk: 'Môj brat je veľk*ý*', en: 'My brother is big', say: 'mwoy brat ye VEL-kee', distract: ['moja', 'veľká'] },
      { id: 's-ag-kniha', sk: 'Moja kniha je nov*á*', en: 'My book is new', say: 'MO-ya KNI-ha ye NO-vah', distract: ['môj', 'nový'] },
      { id: 's-ag-auto', sk: 'Moje auto je nov*é*', en: 'My car is new', say: 'MO-ye OW-to ye NO-veh', distract: ['moja', 'nová'] },
    ],
    drills: [
      choose('___ chlieb', 'good bread', ['dobrý', 'dobrá', 'dobré'], 'dobrý', 'chlieb is masculine, so the ending is -ý.'),
      choose('___ káva', 'good coffee', ['dobrý', 'dobrá', 'dobré'], 'dobrá', 'káva is feminine, so the ending is -á.'),
      choose('___ mlieko', 'good milk', ['dobrý', 'dobrá', 'dobré'], 'dobré', 'mlieko is neuter, so the ending is -é.'),
      choose('___ sestra', 'my sister', ['môj', 'moja', 'moje'], 'moja', 'sestra is feminine, so we say moja.'),
      choose('___ auto', 'my car', ['môj', 'moja', 'moje'], 'moje', 'auto is neuter, so we say moje.'),
      choose('___ brat', 'my brother', ['môj', 'moja', 'moje'], 'môj', 'brat is masculine, so we say môj.'),
      choose('Škola je ___.', 'The school is big.', ['veľký', 'veľká', 'veľké'], 'veľká', 'škola is feminine: veľk*á*.'),
      choose('Mesto je ___.', 'The town is big.', ['veľký', 'veľká', 'veľké'], 'veľké', 'mesto is neuter: veľk*é*.'),
      choose('Stôl je ___.', 'The table is new.', ['nový', 'nová', 'nové'], 'nový', 'stôl is masculine: nov*ý*.'),
      choose('Kniha je ___.', 'The book is new.', ['nový', 'nová', 'nové'], 'nová', 'kniha is feminine: nov*á*.'),
      choose('Pivo je ___.', 'The beer is cold.', ['studený', 'studená', 'studené'], 'studené', 'pivo is neuter: studen*é*.'),
      choose('Voda je ___.', 'The water is cold.', ['studený', 'studená', 'studené'], 'studená', 'voda is feminine: studen*á*.'),
      choose('Môj pes je ___.', 'My dog is big.', ['veľký', 'veľká', 'veľké'], 'veľký', 'pes is masculine: veľk*ý*.'),
      choose('___ pivo je dobré.', 'My beer is good.', ['môj', 'moja', 'moje'], 'moje', 'pivo is neuter, so we say moje.'),
    ],
    dialog: null,
    together: [
      'Describe five things around you with the right ending, for example dobrá káva or nový stôl. Your partner corrects the ending.',
      'Your partner says a noun. You add môj, moja or moje, for example môj pes, moja kniha.',
      'Say three sentences with je, for example Káva je dobrá. Use dobrý, veľký or nový.',
    ],
  },

  // ------------------------------------------------------------ accusative
  {
    id: 'accusative',
    title: 'What you have, want and see',
    subtitle: 'The accusative case',
    goal: 'You can change a noun correctly after mám, chcem, vidím and hľadám.',
    steps: ['intro', 'explain', 'learn', 'drill', 'build', 'dialog', 'speak', 'together'],
    intro: [
      'In Slovak, the ending of a noun shows its job in the sentence. These endings are called cases, and there are six.',
      'You will learn them one at a time. The first is the one you use for things you have, want, see or buy.',
    ],
    explain: [
      {
        title: 'What is a case?',
        body: [
          'In English the word order shows who does what. In Slovak the ending does it.',
          'The form in a dictionary is the basic form: káva, brat, mlieko. After certain words the ending changes.',
        ],
      },
      {
        title: 'What you have, want, see or buy',
        body: ['After verbs like mám (I have), chcem (I want), vidím (I see), hľadám (I am looking for) and kupujem (I am buying), the object takes the accusative:'],
        table: {
          head: ['Word type', 'Change', 'Example'],
          rows: [
            ['Feminine (-a)', '-a becomes -u', 'káv*a* → káv*u*'],
            ['Masculine, alive', 'add -a', 'brat → brat*a*, pes → ps*a*'],
            ['Masculine, a thing', 'no change', 'chlieb → chlieb'],
            ['Neuter', 'no change', 'mlieko → mlieko'],
          ],
        },
      },
      {
        title: 'Alive or not?',
        body: [
          'For masculine words ask one question: is it a person or an animal? If yes, add -a. If it is a thing, nothing changes.',
          'You already know this from phrases like Dám si kávu, Mám sestru and Mám brata.',
          'Greetings use it too: Dobrý deň, Dobrú noc. The feminine noc needs dobrú.',
        ],
      },
    ],
    phrases: [
      { id: 'ac-kavu', sk: 'Mám káv*u*', en: 'I have a coffee', say: 'mahm KAH-voo', distract: ['káva', 'kávy'] },
      { id: 'ac-vodu', sk: 'Chcem vod*u*', en: 'I want water', say: 'khtsem VO-doo', distract: ['voda', 'vody'] },
      { id: 'ac-zenu', sk: 'Vidím žen*u*', en: 'I see a woman', say: 'VI-deem ZHE-noo', distract: ['žena', 'ženy'] },
      { id: 'ac-knihu', sk: 'Mám knih*u*', en: 'I have a book', say: 'mahm KNI-hoo', distract: ['kniha', 'knihy'] },
      { id: 'ac-skolu', sk: 'Hľadám škol*u*', en: 'I am looking for the school', say: 'HLYA-dahm SHKO-loo', distract: ['škola', 'školy'] },
      { id: 'ac-brata', sk: 'Mám brat*a*', en: 'I have a brother', say: 'mahm BRA-ta', note: 'Alive and masculine: add -a.', distract: ['brat', 'bratu'] },
      { id: 'ac-psa', sk: 'Vidím ps*a*', en: 'I see a dog', say: 'VI-deem psa', note: 'pes becomes psa. The e drops out.', distract: ['pes', 'psu'] },
      { id: 'ac-kamarata', sk: 'Hľadám kamarát*a*', en: 'I am looking for a friend (male)', say: 'HLYA-dahm KA-ma-rah-ta', distract: ['kamarát', 'kamarátovi'] },
      { id: 'ac-chlieb', sk: 'Chcem chlieb', en: 'I want bread', say: 'khtsem khlyeb', note: 'A masculine thing: no change.', distract: ['chleba', 'chlieby'] },
      { id: 'ac-syr', sk: 'Kupujem syr', en: 'I am buying cheese', say: 'KOO-poo-yem sir', distract: ['syra', 'syru'] },
      { id: 'ac-dom', sk: 'Mám dom', en: 'I have a house', say: 'mahm dom', distract: ['domu', 'dome'] },
      { id: 'ac-mlieko', sk: 'Chcem mlieko', en: 'I want milk', say: 'khtsem MLYE-ko', note: 'Neuter: no change.', distract: ['mlieka', 'mliekom'] },
      { id: 'ac-auto', sk: 'Mám auto', en: 'I have a car', say: 'mahm OW-to', distract: ['auta', 'autom'] },
      { id: 'ac-dieta', sk: 'Mám dieťa', en: 'I have a child', say: 'mahm DYE-tya', distract: ['dieťaťu', 'dieťaťom'] },
    ],
    drills: [
      choose('Mám ___.', 'a coffee', ['káva', 'kávu', 'kávy'], 'kávu', 'Feminine: káv*a* → káv*u* after mám.'),
      choose('Chcem ___.', 'water', ['voda', 'vodu', 'vody'], 'vodu', 'Feminine: vod*a* → vod*u* after chcem.'),
      choose('Vidím ___.', 'a woman', ['žena', 'ženu', 'ženy'], 'ženu', 'Feminine: žen*a* → žen*u* after vidím.'),
      choose('Hľadám ___.', 'the school', ['škola', 'školu', 'školy'], 'školu', 'Feminine: škol*a* → škol*u* after hľadám.'),
      choose('Mám ___.', 'a brother', ['brat', 'brata', 'bratu'], 'brata', 'A brother is alive and masculine: add -a.'),
      choose('Vidím ___.', 'a dog', ['pes', 'psa', 'psu'], 'psa', 'A dog is alive and masculine: add -a (pes → psa).'),
      choose('Chcem ___.', 'bread', ['chlieb', 'chleba', 'chlebu'], 'chlieb', 'Bread is a masculine thing: no change.'),
      choose('Kupujem ___.', 'cheese', ['syr', 'syra', 'syru'], 'syr', 'Cheese is a masculine thing: no change.'),
      choose('Mám ___.', 'milk', ['mlieko', 'mlieka', 'mliekom'], 'mlieko', 'Neuter words do not change here.'),
      choose('Hľadám ___.', 'a friend (male)', ['kamarát', 'kamaráta', 'kamarátovi'], 'kamaráta', 'A male friend is alive and masculine: add -a.'),
      choose('Mám ___.', 'a car', ['auto', 'auta', 'autom'], 'auto', 'Neuter words do not change here.'),
      choose('Hľadám ___.', 'a friend (female)', ['kamarátka', 'kamarátku', 'kamarátky'], 'kamarátku', 'Feminine: kamarátk*a* → kamarátk*u*.'),
      choose('Mám ___.', 'a sister', ['sestra', 'sestru', 'sestry'], 'sestru', 'Feminine: sestr*a* → sestr*u*.'),
      choose('Mám ___.', 'a house', ['dom', 'dome', 'domu'], 'dom', 'A house is a masculine thing: no change.'),
    ],
    dialog: {
      title: 'In a bookshop',
      scene: 'You are in a small bookshop. The shop assistant comes over to help.',
      steps: [
        { npc: 'Dobrý deň! Čo hľadáte?', en: 'Good day! What are you looking for?' },
        { hint: 'Say you are looking for a book.', choices: [
          { sk: 'Hľadám knihu.', en: 'I am looking for a book.', ok: true },
          { sk: 'Hľadám kniha.', en: 'I am looking for a book.', why: 'After hľadám the feminine -a becomes -u.' },
          { sk: 'Hľadám knihy.', en: 'I am looking for a book.', why: 'That ending is for something else. Use -u here.' },
        ] },
        { npc: 'Dobre. A čo ešte?', en: 'Good. And what else?' },
        { hint: 'Say you want bread.', choices: [
          { sk: 'Chcem chlieb.', en: 'I want bread.', ok: true },
          { sk: 'Chcem chleba.', en: 'I want bread.', why: 'Bread is a masculine thing, so it does not change here.' },
          { sk: 'Chcem chlebom.', en: 'I want bread.', why: 'That is the "with" ending. Not needed here.' },
        ] },
      ],
    },
    together: [
      'Say what you have at home: Mám … and then a noun. Think about feminine words (-u) and alive masculine words (-a).',
      'Your partner names a thing. You say Chcem … with the correct ending, for example kávu, chlieb, mlieko.',
      'Play a game: your partner says a noun in its basic form. You say Vidím … and change it correctly.',
    ],
  },

  // -------------------------------------------------------------- locative
  {
    id: 'locative',
    title: 'Where are you?',
    subtitle: 'The locative case with v and na',
    goal: 'You can say where something is, using v and na with the right ending.',
    steps: ['intro', 'explain', 'learn', 'drill', 'build', 'dialog', 'speak', 'together'],
    intro: [
      'To say where something is, Slovak uses v (in) or na (on, at) and a changed ending.',
      'Good news: the ending is nearly always -e.',
    ],
    explain: [
      {
        title: 'Where? After v and na',
        body: ['After v and na, the noun takes the locative case. The ending is mostly -e:'],
        table: {
          head: ['Word type', 'Change', 'Example'],
          rows: [
            ['Feminine (-a)', '-a becomes -e', 'v škol*e*, v Bratislav*e*'],
            ['Masculine', 'add -e', 'v obchod*e*, v dom*e*, na stol*e*'],
            ['Neuter (-o)', '-o becomes -e', 'v mest*e*'],
          ],
        },
      },
      {
        title: 'Soft endings take -i',
        body: ['Words that end in a soft sound take -i instead of -e:'],
        examples: [
          { sk: 'kaviareň → v kaviarn*i*', en: 'in the café', audio: 'v kaviarni' },
          { sk: 'stanica → na stanic*i*', en: 'at the station', audio: 'na stanici' },
          { sk: 'ulica → na ulic*i*', en: 'on the street', audio: 'na ulici' },
        ],
        after: ['A few place names take -u: v Anglick*u* (in England), na Slovensk*u* (in Slovakia). Learn these as chunks.'],
      },
      {
        title: 'v or na?',
        body: [
          'v means inside: v škole, v meste, v obchode.',
          'na means on or at an open place or event: na stanici, na ulici, na stole, na Slovensku.',
          'Learn the common ones as chunks. Slovak speakers do exactly the same.',
        ],
      },
    ],
    phrases: [
      { id: 'lo-skole', sk: 'Som v škol*e*', en: 'I am at school', say: 'som v SHKO-le', distract: ['škola', 'školu'] },
      { id: 'lo-meste', sk: 'Som v mest*e*', en: 'I am in town', say: 'som v MES-te', distract: ['mesto', 'mesta'] },
      { id: 'lo-obchode', sk: 'Som v obchod*e*', en: 'I am in the shop', say: 'som v OP-kho-de', distract: ['obchod', 'obchodu'] },
      { id: 'lo-kaviarni', sk: 'Som v kaviarn*i*', en: 'I am in the café', say: 'som v KA-vyar-nyi', distract: ['kaviareň', 'kaviarne'] },
      { id: 'lo-stanici', sk: 'Som na stanic*i*', en: 'I am at the station', say: 'som na STA-nyi-tsi', distract: ['stanica', 'stanicu'] },
      { id: 'lo-ulici', sk: 'Som na ulic*i*', en: 'I am on the street', say: 'som na OO-li-tsi', distract: ['ulica', 'ulicu'] },
      { id: 'lo-bratislave', sk: 'Bývam v Bratislav*e*', en: 'I live in Bratislava', say: 'BEE-vam v BRA-ti-sla-ve', distract: ['Bratislava', 'Bratislavu'] },
      { id: 'lo-slovensku', sk: 'Bývam na Slovensk*u*', en: 'I live in Slovakia', say: 'BEE-vam na SLO-ven-skoo', note: 'Countries ending in -sko take -u after na or v.', distract: ['Slovensko', 'Slovenska'] },
      { id: 'lo-anglicku', sk: 'Bývam v Anglick*u*', en: 'I live in England', say: 'BEE-vam v AN-glits-koo', distract: ['Anglicko', 'Anglicka'] },
      { id: 'lo-stole', sk: 'Kniha je na stol*e*', en: 'The book is on the table', say: 'KNI-ha ye na STO-le', distract: ['stôl', 'stola'] },
      { id: 'lo-dome', sk: 'Pes je v dom*e*', en: 'The dog is in the house', say: 'pes ye v DO-me', distract: ['dom', 'domu'] },
      { id: 'lo-doma', sk: 'Som doma', en: 'I am at home', say: 'som DO-ma', note: 'doma is a ready-made word. It does not change.' },
      { id: 'lo-kde-si', sk: 'Kde si?', en: 'Where are you? (friends)', say: 'gde see' },
      { id: 'lo-kde-ste', sk: 'Kde ste?', en: 'Where are you? (formal)', say: 'gde ste' },
    ],
    drills: [
      choose('Som v ___.', 'school', ['škola', 'škole', 'školu'], 'škole', 'v = where. Feminine -a becomes -e: v škol*e*.'),
      choose('Som v ___.', 'the town', ['mesto', 'meste', 'mesta'], 'meste', 'v = where. Neuter -o becomes -e: v mest*e*.'),
      choose('Som v ___.', 'the shop', ['obchod', 'obchode', 'obchodu'], 'obchode', 'v = where. Masculine adds -e: v obchod*e*.'),
      choose('Som na ___.', 'the station', ['stanica', 'stanici', 'stanicu'], 'stanici', 'A soft ending takes -i: na stanic*i*.'),
      choose('Som v ___.', 'the café', ['kaviareň', 'kaviarne', 'kaviarni'], 'kaviarni', 'A soft ending takes -i: v kaviarn*i*.'),
      choose('Kniha je na ___.', 'the table', ['stôl', 'stole', 'stola'], 'stole', 'Masculine adds -e and ô becomes o: na stol*e*.'),
      choose('Bývam v ___.', 'Bratislava', ['Bratislava', 'Bratislave', 'Bratislavu'], 'Bratislave', 'v = where. Feminine -a becomes -e: v Bratislav*e*.'),
      choose('Bývam na ___.', 'Slovakia', ['Slovensko', 'Slovensku', 'Slovenska'], 'Slovensku', 'Countries ending in -sko take -u: na Slovensk*u*.'),
      choose('Bývam v ___.', 'England', ['Anglicko', 'Anglicku', 'Anglicka'], 'Anglicku', 'Countries ending in -cko take -u: v Anglick*u*.'),
      choose('Pes je v ___.', 'the house', ['dom', 'dome', 'domu'], 'dome', 'Masculine adds -e: v dom*e*.'),
      choose('Som ___ stanici.', 'at the station', ['v', 'na'], 'na', 'Stations are open places, so we use na: na stanici.'),
      choose('Som ___ škole.', 'at school', ['v', 'na'], 'v', 'School is inside, so we use v: v škole.'),
      choose('Kniha je ___ stole.', 'on the table', ['v', 'na'], 'na', 'On a surface, so na: na stole.'),
      choose('Bývam ___ Slovensku.', 'in Slovakia', ['v', 'na'], 'na', 'This is a fixed expression: na Slovensku.'),
      choose('Som ___ meste.', 'in town', ['v', 'na'], 'v', 'Inside a town, so v: v meste.'),
    ],
    dialog: {
      title: 'A phone call',
      scene: 'A friend phones you. You are at the station.',
      steps: [
        { npc: 'Ahoj! Kde si?', en: 'Hi! Where are you?' },
        { hint: 'Say you are at the station.', choices: [
          { sk: 'Som na stanici.', en: 'I am at the station.', ok: true },
          { sk: 'Som v stanici.', en: 'I am at the station.', why: 'For a station Slovak uses na, not v.' },
          { sk: 'Som na stanica.', en: 'I am at the station.', why: 'After na you need the locative ending: stanic*i*.' },
        ] },
        { npc: 'Ja som v kaviarni. Kde bývaš?', en: 'I am in the café. Where do you live?' },
        { hint: 'Say you live in Bratislava.', choices: [
          { sk: 'Bývam v Bratislave.', en: 'I live in Bratislava.', ok: true },
          { sk: 'Bývam v Bratislava.', en: 'I live in Bratislava.', why: 'After v you need the locative: Bratislav*e*.' },
          { sk: 'Bývam na Bratislave.', en: 'I live in Bratislava.', why: 'For a town Slovak uses v, not na.' },
        ] },
      ],
    },
    together: [
      'Ask your partner Kde si? Answer with a place, for example Som v obchode, Som na stanici, Som doma.',
      'Hide a small object. Your partner asks Kde je kniha? and you answer with na or v and the right ending.',
      'Tell your partner where five things in your home are, for example Pes je v dome.',
    ],
  },

  // -------------------------------------------------------------- genitive
  {
    id: 'genitive',
    title: 'From, to and without',
    subtitle: 'The genitive case with z, do, od and bez',
    goal: 'You can say where you are from or going to and what you want without.',
    steps: ['intro', 'explain', 'learn', 'drill', 'build', 'dialog', 'speak', 'together'],
    intro: [
      'After words like z (from), do (to), od (from a person) and bez (without), the noun takes the genitive case.',
      'This explains phrases you already know: Som z Anglicka, päť eur.',
    ],
    explain: [
      {
        title: 'From, to, without',
        body: ['These small words are followed by the genitive:'],
        table: {
          head: ['Word', 'Meaning', 'Example'],
          rows: [
            ['z / zo', 'from, out of', 'Som z Bratislavy.'],
            ['do', 'to, into', 'Idem do školy.'],
            ['od', 'from (a person)', 'od brata'],
            ['bez', 'without', 'bez cukru'],
          ],
        },
      },
      {
        title: 'The endings',
        body: ['The genitive endings are:'],
        table: {
          head: ['Word type', 'Change', 'Example'],
          rows: [
            ['Feminine (-a)', '-a becomes -y', 'škol*y*, Bratislav*y*, káv*y*'],
            ['Masculine, alive', 'add -a', 'brat*a*, ps*a*'],
            ['Masculine, a thing', 'usually -u', 'obchod*u*, cukr*u*, dom*u*'],
            ['Neuter (-o)', '-o becomes -a', 'mest*a*, mliek*a*, Anglick*a*'],
          ],
        },
        after: ['A few masculine things take -a instead: chlieb → chleba, syr → syra, stôl → stola. Learn them as you meet them.'],
      },
      {
        title: 'You already used it',
        body: [
          'Numbers from five up use the genitive plural. That is why you say päť eur and desať eur, but dve eurá.',
          'Feminine words with a soft ending take -e instead of -y: do kaviarne (to the café).',
        ],
      },
    ],
    phrases: [
      { id: 'gn-z', sk: 'z / zo', en: 'from, out of', say: 'z / zo' },
      { id: 'gn-do', sk: 'do', en: 'to, into', say: 'do' },
      { id: 'gn-od', sk: 'od', en: 'from (a person)', say: 'od' },
      { id: 'gn-bez', sk: 'bez', en: 'without', say: 'bez' },
      { id: 'gn-bratislavy', sk: 'Som z Bratislav*y*', en: 'I am from Bratislava', say: 'som z BRA-ti-sla-vi', distract: ['Bratislava', 'Bratislave'] },
      { id: 'gn-kosic', sk: 'Som z Košíc', en: 'I am from Košice', say: 'som z KO-sheets', note: 'Košice is a plural name, so it ends differently.', distract: ['Košice', 'Košiciach'] },
      { id: 'gn-skoly', sk: 'Idem do škol*y*', en: 'I am going to school', say: 'I-dyem do SHKO-li', distract: ['škola', 'škole'] },
      { id: 'gn-obchodu', sk: 'Idem do obchod*u*', en: 'I am going to the shop', say: 'I-dyem do OP-kho-doo', distract: ['obchod', 'obchode'] },
      { id: 'gn-mesta', sk: 'Idem do mest*a*', en: 'I am going to town', say: 'I-dyem do MES-ta', distract: ['mesto', 'meste'] },
      { id: 'gn-do-bratislavy', sk: 'Idem do Bratislav*y*', en: 'I am going to Bratislava', say: 'I-dyem do BRA-ti-sla-vi', distract: ['Bratislava', 'Bratislave'] },
      { id: 'gn-cukru', sk: 'Kávu bez cukr*u*', en: 'Coffee without sugar', say: 'KAH-voo bez TSOO-kroo', distract: ['cukor', 'cukrom'] },
      { id: 'gn-mlieka', sk: 'Čaj bez mliek*a*', en: 'Tea without milk', say: 'chai bez MLYE-ka', distract: ['mlieko', 'mliekom'] },
      { id: 'gn-brata', sk: 'Mám list od brat*a*', en: 'I have a letter from my brother', say: 'mahm list od BRA-ta', distract: ['brat', 'bratom'] },
    ],
    drills: [
      choose('Som z ___.', 'Bratislava', ['Bratislava', 'Bratislavy', 'Bratislavu'], 'Bratislavy', 'z = from. Feminine -a becomes -y: z Bratislav*y*.'),
      choose('Idem do ___.', 'school', ['škola', 'školy', 'škole'], 'školy', 'do = to. Feminine -a becomes -y: do škol*y*.'),
      choose('Idem do ___.', 'town', ['mesto', 'mesta', 'meste'], 'mesta', 'do = to. Neuter -o becomes -a: do mest*a*.'),
      choose('Idem do ___.', 'the shop', ['obchod', 'obchode', 'obchodu'], 'obchodu', 'do = to. A masculine thing usually takes -u: do obchod*u*.'),
      choose('Kávu bez ___.', 'sugar', ['cukor', 'cukru', 'cukrom'], 'cukru', 'bez = without. Masculine thing: bez cukr*u*.'),
      choose('Čaj bez ___.', 'milk', ['mlieko', 'mlieka', 'mliekom'], 'mlieka', 'bez = without. Neuter -o becomes -a: bez mliek*a*.'),
      choose('Mám list od ___.', 'my brother', ['brat', 'brata', 'bratom'], 'brata', 'od = from a person. Alive masculine adds -a: od brat*a*.'),
      choose('Som z ___.', 'England', ['Anglicko', 'Anglicka', 'Anglicku'], 'Anglicka', 'z = from. Neuter -o becomes -a: z Anglick*a*.'),
      choose('Idem do ___.', 'the café', ['kaviareň', 'kaviarne', 'kaviarni'], 'kaviarne', 'A feminine soft word takes -e after do: do kaviarn*e*.'),
      choose('Čaj bez ___.', 'water', ['voda', 'vody', 'vodu'], 'vody', 'bez = without. Feminine -a becomes -y: bez vod*y*.'),
      choose('Idem do ___.', 'Bratislava', ['Bratislava', 'Bratislavy', 'Bratislave'], 'Bratislavy', 'do = to. Feminine -a becomes -y: do Bratislav*y*.'),
      choose('Káva bez ___.', 'milk', ['mlieko', 'mlieka', 'mliekom'], 'mlieka', 'bez = without. Neuter -o becomes -a: bez mliek*a*.'),
    ],
    dialog: {
      title: 'Small talk on the train',
      scene: 'You sit next to a friendly traveller on a train in Slovakia.',
      steps: [
        { npc: 'Dobrý deň! Odkiaľ ste?', en: 'Good day! Where are you from?' },
        { hint: 'Say you are from Bratislava.', choices: [
          { sk: 'Som z Bratislavy.', en: 'I am from Bratislava.', ok: true },
          { sk: 'Som v Bratislave.', en: 'I am in Bratislava.', why: 'That says where you are now, not where you are from.' },
          { sk: 'Idem do Bratislavy.', en: 'I am going to Bratislava.', why: 'That says where you are going.' },
        ] },
        { npc: 'A kam idete?', en: 'And where are you going?' },
        { hint: 'Say you are going to the shop.', choices: [
          { sk: 'Idem do obchodu.', en: 'I am going to the shop.', ok: true },
          { sk: 'Idem z obchodu.', en: 'I am coming from the shop.', why: 'z means from. For going to, use do.' },
          { sk: 'Som v obchode.', en: 'I am in the shop.', why: 'That says where you are, not where you are going.' },
        ] },
      ],
    },
    together: [
      'Tell your partner where you are from and where you are going today. Use z and do with the right ending.',
      'Order a drink three ways: Kávu bez cukru, Čaj bez mlieka, Vodu bez … (your partner suggests a word).',
      'Your partner names a place. You say Idem do … with the correct ending, for example do školy, do obchodu.',
    ],
  },

  // ---------------------------------------------------------- instrumental
  {
    id: 'instrumental',
    title: 'With and by',
    subtitle: 'The instrumental case',
    goal: 'You can say who you are with and how you travel or pay.',
    steps: ['intro', 'explain', 'learn', 'drill', 'build', 'dialog', 'speak', 'together'],
    intro: [
      'The instrumental case says "with" (company) and "by" (how you travel or pay).',
      'It is the easiest case: only two endings, -ou and -om.',
    ],
    explain: [
      {
        title: 'With and by',
        body: [
          'Use s or so (with) for company. For transport and payment there is no extra word: Idem vlakom (I go by train).',
          'Two endings do all the work:',
        ],
        table: {
          head: ['Word type', 'Change', 'Example'],
          rows: [
            ['Feminine (-a)', '-a becomes -ou', 'kamarátk*ou*, kart*ou*'],
            ['Masculine', 'add -om', 'brat*om*, autobus*om*'],
            ['Neuter (-o)', '-o becomes -om', 'mliek*om*, aut*om*'],
          ],
        },
      },
      {
        title: 'Small details',
        body: [
          'Before some words s becomes so: so sestrou. Learn this from the examples.',
          'A feminine word that ends in a consonant also takes -ou: hotovosťou.',
        ],
      },
      {
        title: 'You already know it',
        body: ['S mliekom, prosím. Platím kartou. Platím hotovosťou. These are all instrumental. Now you know why the endings look like that.'],
      },
    ],
    phrases: [
      { id: 'in-mliekom', sk: 'Kávu s mliek*om*', en: 'Coffee with milk', say: 'KAH-voo s MLYE-kom', distract: ['mlieko', 'mlieka'] },
      { id: 'in-cukrom', sk: 'Čaj s cukr*om*', en: 'Tea with sugar', say: 'chai s TSOO-krom', distract: ['cukor', 'cukru'] },
      { id: 'in-kamaratom', sk: 'Idem s kamarát*om*', en: 'I am going with a friend (male)', say: 'I-dyem s KA-ma-rah-tom', distract: ['kamarát', 'kamaráta'] },
      { id: 'in-kamaratkou', sk: 'Idem s kamarátk*ou*', en: 'I am going with a friend (female)', say: 'I-dyem s KA-ma-rah-tkow', distract: ['kamarátka', 'kamarátku'] },
      { id: 'in-bratom', sk: 'Bývam s brat*om*', en: 'I live with my brother', say: 'BEE-vam s BRA-tom', distract: ['brat', 'brata'] },
      { id: 'in-sestrou', sk: 'Bývam so sestr*ou*', en: 'I live with my sister', say: 'BEE-vam so SES-trow', distract: ['sestra', 'sestru'] },
      { id: 'in-mamou', sk: 'Hovorím s mam*ou*', en: 'I am talking with mum', say: 'HO-vo-reem s MA-mow', distract: ['mama', 'mamu'] },
      { id: 'in-autobusom', sk: 'Idem autobus*om*', en: 'I go by bus', say: 'I-dyem OW-to-bu-som', distract: ['autobus', 'autobusu'] },
      { id: 'in-vlakom', sk: 'Idem vlak*om*', en: 'I go by train', say: 'I-dyem VLA-kom', distract: ['vlak', 'vlaku'] },
      { id: 'in-elektrickou', sk: 'Idem električk*ou*', en: 'I go by tram', say: 'I-dyem E-lek-trich-kow', distract: ['električka', 'električku'] },
      { id: 'in-autom', sk: 'Idem aut*om*', en: 'I go by car', say: 'I-dyem OW-tom', distract: ['auto', 'auta'] },
      { id: 'in-kartou', sk: 'Platím kart*ou*', en: 'I pay by card', say: 'PLA-teem KAR-tow', distract: ['karta', 'kartu'] },
    ],
    drills: [
      choose('Kávu s ___.', 'milk', ['mlieko', 'mlieka', 'mliekom'], 'mliekom', 'Neuter -o becomes -om: s mliek*om*.'),
      choose('Čaj s ___.', 'sugar', ['cukor', 'cukru', 'cukrom'], 'cukrom', 'Masculine adds -om: s cukr*om*.'),
      choose('Idem s ___.', 'a friend (male)', ['kamarát', 'kamaráta', 'kamarátom'], 'kamarátom', 'Masculine adds -om: s kamarát*om*.'),
      choose('Idem s ___.', 'a friend (female)', ['kamarátka', 'kamarátku', 'kamarátkou'], 'kamarátkou', 'Feminine -a becomes -ou: s kamarátk*ou*.'),
      choose('Bývam so ___.', 'my sister', ['sestra', 'sestru', 'sestrou'], 'sestrou', 'Feminine -a becomes -ou: so sestr*ou*.'),
      choose('Idem ___.', 'by bus', ['autobus', 'autobusu', 'autobusom'], 'autobusom', 'Masculine adds -om: autobus*om*.'),
      choose('Idem ___.', 'by tram', ['električka', 'električky', 'električkou'], 'električkou', 'Feminine -a becomes -ou: električk*ou*.'),
      choose('Idem ___.', 'by train', ['vlak', 'vlaku', 'vlakom'], 'vlakom', 'Masculine adds -om: vlak*om*.'),
      choose('Platím ___.', 'by card', ['karta', 'kartu', 'kartou'], 'kartou', 'Feminine -a becomes -ou: kart*ou*.'),
      choose('Hovorím s ___.', 'mum', ['mama', 'mamu', 'mamou'], 'mamou', 'Feminine -a becomes -ou: s mam*ou*.'),
      choose('Idem ___.', 'by car', ['auto', 'auta', 'autom'], 'autom', 'Neuter -o becomes -om: aut*om*.'),
    ],
    dialog: {
      title: 'Getting to town',
      scene: 'A new colleague asks how you get around.',
      steps: [
        { npc: 'Ako idete do mesta?', en: 'How are you getting to town?' },
        { hint: 'Say you go by bus.', choices: [
          { sk: 'Idem autobusom.', en: 'I go by bus.', ok: true },
          { sk: 'Idem autobus.', en: 'I go by bus.', why: 'For transport you need the instrumental ending -om.' },
          { sk: 'Idem autobusu.', en: 'I go by bus.', why: 'That ending is for another case. Use -om.' },
        ] },
        { npc: 'A s kým?', en: 'And with whom?' },
        { hint: 'Say you go with a female friend.', choices: [
          { sk: 'S kamarátkou.', en: 'With a friend.', ok: true },
          { sk: 'S kamarátka.', en: 'With a friend.', why: 'After s a feminine word needs -ou.' },
          { sk: 'S kamarátku.', en: 'With a friend.', why: 'That is the -u of "I have a friend". After s you need -ou.' },
        ] },
      ],
    },
    together: [
      'Tell your partner how you get to work or school, with whom, and how you pay.',
      'Your partner names a type of transport. You say Idem … with the right ending, for example autobusom, vlakom, električkou.',
      'Order coffee in three ways: Kávu s mliekom, Kávu bez mlieka, Kávu s cukrom. Notice the case after s and after bez.',
    ],
  },

  // ----------------------------------------------------------------- mixed
  {
    id: 'cases-mix',
    title: 'Cases: mixed practice',
    subtitle: 'Choose the right ending',
    goal: 'You can pick the right ending by looking at the little word before the noun.',
    steps: ['intro', 'learn', 'drill', 'build', 'speak', 'together'],
    intro: [
      'Look at the word before the noun and the verb. They tell you the case.',
      'mám, chcem, vidím, hľadám, kupujem: accusative. Feminine -a becomes -u. Alive masculine adds -a.',
      'v or na (where): locative. Mostly -e. Soft endings -i.',
      'do, z, od, bez: genitive. Feminine -y, neuter -a, masculine thing usually -u.',
      's, so, or a way of travel or paying: instrumental. Feminine -ou, everything else -om.',
    ],
    phrases: [
      { id: 'mx-1', sk: 'Idem s kamarát*om* do obchod*u*', en: 'I am going to the shop with a friend', say: 'I-dyem s KA-ma-rah-tom do OP-kho-doo', distract: ['kamarátom', 'obchode'] },
      { id: 'mx-2', sk: 'Mám knih*u* na stol*e*', en: 'I have a book on the table', say: 'mahm KNI-hoo na STO-le', distract: ['kniha', 'stolu'] },
      { id: 'mx-3', sk: 'Hľadám sestr*u* v škol*e*', en: 'I am looking for my sister at school', say: 'HLYA-dahm SES-troo v SHKO-le', distract: ['sestra', 'školu'] },
      { id: 'mx-4', sk: 'Bývam s brat*om* v Bratislav*e*', en: 'I live with my brother in Bratislava', say: 'BEE-vam s BRA-tom v BRA-ti-sla-ve', distract: ['brata', 'Bratislavy'] },
      { id: 'mx-5', sk: 'Idem autobus*om* do škol*y*', en: 'I go to school by bus', say: 'I-dyem OW-to-bu-som do SHKO-li', distract: ['autobus', 'škole'] },
      { id: 'mx-6', sk: 'Kávu s mliek*om* bez cukr*u*, prosím', en: 'Coffee with milk, without sugar, please', say: 'KAH-voo s MLYE-kom bez TSOO-kroo PRO-seem', distract: ['mlieka', 'cukrom'] },
      { id: 'mx-7', sk: 'Vidím ps*a* v mest*e*', en: 'I see a dog in town', say: 'VI-deem psa v MES-te', distract: ['pes', 'mesta'] },
      { id: 'mx-8', sk: 'Som z Bratislav*y* a bývam v Anglick*u*', en: 'I am from Bratislava and I live in England', say: 'som z BRA-ti-sla-vi a BEE-vam v AN-glits-koo', distract: ['Bratislave', 'Anglicka'] },
    ],
    drills: [
      choose('Idem do ___.', 'the shop', ['obchod', 'obchodu', 'obchode'], 'obchodu', 'do = genitive. A masculine thing usually takes -u.'),
      choose('Som v ___.', 'the shop', ['obchod', 'obchodu', 'obchode'], 'obchode', 'v = where, so the locative: -e.'),
      choose('Chcem ___.', 'a coffee', ['káva', 'kávu', 'kávou'], 'kávu', 'chcem = accusative. Feminine -a becomes -u.'),
      choose('Kávu s ___.', 'milk', ['mlieko', 'mlieka', 'mliekom'], 'mliekom', 's = with, so the instrumental: -om.'),
      choose('Hľadám ___.', 'a brother', ['brat', 'brata', 'bratom'], 'brata', 'hľadám = accusative. Alive masculine adds -a.'),
      choose('Bývam v ___.', 'town', ['mesto', 'meste', 'mesta'], 'meste', 'v = where, so the locative: -e.'),
      choose('Čaj bez ___.', 'sugar', ['cukor', 'cukru', 'cukrom'], 'cukru', 'bez = genitive. A masculine thing usually takes -u.'),
      choose('Mám ___.', 'a sister', ['sestra', 'sestru', 'sestrou'], 'sestru', 'mám = accusative. Feminine -a becomes -u.'),
      choose('Idem ___.', 'by train', ['vlak', 'vlaku', 'vlakom'], 'vlakom', 'Travelling by something uses the instrumental: -om.'),
      choose('Som z ___.', 'England', ['Anglicko', 'Anglicka', 'Anglicku'], 'Anglicka', 'z = genitive. Neuter -o becomes -a.'),
      choose('Kniha je na ___.', 'the table', ['stôl', 'stole', 'stola'], 'stole', 'na (where) = locative: -e.'),
      choose('Vidím ___.', 'a dog', ['pes', 'psa', 'psom'], 'psa', 'vidím = accusative. Alive masculine adds -a.'),
      choose('Bývam so ___.', 'my sister', ['sestra', 'sestru', 'sestrou'], 'sestrou', 'so = with, so the instrumental: feminine -ou.'),
      choose('Idem do ___.', 'school', ['škola', 'školy', 'škole'], 'školy', 'do = genitive. Feminine -a becomes -y.'),
      choose('Platím ___.', 'by card', ['karta', 'kartu', 'kartou'], 'kartou', 'Paying by something uses the instrumental: feminine -ou.'),
    ],
    dialog: null,
    together: [
      'Say five sentences about your day. Use mám or chcem, then v or na, then do or z, then s or bez. Your partner listens to the endings.',
      'Your partner gives you a frame, for example Idem do … Finish it with a place and the right ending.',
      'Write the four rules (accusative, locative, genitive, instrumental) on a card in your own words and check them with your partner.',
    ],
  },
]
