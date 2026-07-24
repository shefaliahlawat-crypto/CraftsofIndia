import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'quiz-1',
    stateCode: 'KA',
    craftId: 'bidriware-metalwork',
    question: 'Where does the special soil used to darken Bidriware zinc alloy into jet black originate from?',
    options: [
      'The banks of the River Cauvery',
      'Inside the historic 15th-century Bidar Fort',
      'The Thar Desert sand dunes',
      'Volcanic rocks of Western Ghats'
    ],
    correctIndex: 1,
    explanation: 'Bidriware gets its pitch-black contrast when dipped in a boiling bath containing saltpetre soil collected exclusively from inside the ruins of Bidar Fort in Karnataka.',
    funFact: 'Artisans test genuine fort soil by tasting a drop on their tongue for saltiness before boiling!'
  },
  {
    id: 'quiz-2',
    stateCode: 'JK',
    craftId: 'pashmina-weaving',
    question: 'How fine is an authentic hand-spun Pashmina wool fiber compared to human hair?',
    options: [
      '2 times thicker',
      'Same thickness',
      '6 times finer',
      '20 times finer'
    ],
    correctIndex: 2,
    explanation: 'Pashmina goat fleece fiber diameter is between 12-15 microns, making it six times finer than a single strand of human hair!',
    funFact: 'The famous "Ring Test" proves authentic Pashmina: an entire 2-meter shawl slides through a small finger ring.'
  },
  {
    id: 'quiz-3',
    stateCode: 'RJ',
    craftId: 'jaipur-blue-pottery',
    question: 'What unique ingredient differentiates Jaipur Blue Pottery from traditional clay pottery?',
    options: [
      'It contains 100% powdered terracotta',
      'It contains ZERO clay; it is made from powdered quartz stone and glass',
      'It is made from marble dust and cement',
      'It is baked from ocean sand and lime'
    ],
    correctIndex: 1,
    explanation: 'Jaipur Blue Pottery is unique because it uses zero clay! Instead, it is made from quartz stone powder, crushed glass frit, Multani Mitti, and Katira gum dough.',
    funFact: 'Because there is no clay expansion, Jaipur Blue Pottery never cracks when holding boiling liquids!'
  },
  {
    id: 'quiz-4',
    stateCode: 'BR',
    craftId: 'madhubani-painting',
    question: 'Which natural ingredient was traditionally mixed with mud paste to plaster walls before Madhubani painting?',
    options: [
      'Cow dung and turmeric',
      'Crushed lotus leaves',
      'Jute fiber and lime',
      'Coconut oil and chalk'
    ],
    correctIndex: 0,
    explanation: 'Madhubani artists historically plastered mud walls of village huts with cow dung slurry and turmeric to create a smooth, insect-resistant natural canvas.',
    funFact: 'Cow dung acts as an organic binder and naturally keeps silverfish insects away from paper and walls.'
  },
  {
    id: 'quiz-5',
    stateCode: 'TN',
    craftId: 'kanjeevaram-silk',
    question: 'What is the signature interlocking handloom technique used to join contrasting borders to Kanjeevaram sarees?',
    options: [
      'Tapestry weave',
      'Korvai three-shuttle technique',
      'Shadow stitching',
      'Cross-stitch latching'
    ],
    correctIndex: 1,
    explanation: 'The Korvai technique uses three separate wooden shuttles operated by two weavers simultaneously to lock body and border weaves tightly together.',
    funFact: 'The Korvai joint is so strong that even if the saree tears over decades, the border and body join will never separate.'
  },
  {
    id: 'quiz-6',
    stateCode: 'WB',
    craftId: 'dhokra-metalwork',
    question: 'How old is the "Lost-Wax" (Cire Perdue) casting method used in Dhokra metal craft?',
    options: [
      '500 years old',
      '1,000 years old',
      '4,000 years old (dating back to Mohenjo-daro)',
      '10,000 years old'
    ],
    correctIndex: 2,
    explanation: 'Dhokra utilizes a 4,000-year-old lost-wax casting technique—the exact process used to create the famous 2500 BCE Dancing Girl of Mohenjo-daro.',
    funFact: 'No two Dhokra pieces are identical because every clay-and-wax mold is shattered to retrieve the bronze object.'
  },
  {
    id: 'quiz-7',
    stateCode: 'UP',
    craftId: 'chikankari-embroidery',
    question: 'What is unique about how the "Jali" (net) stitch is made in Lucknow Chikankari embroidery?',
    options: [
      'Small holes are punched with scissors',
      'Threads are pulled apart with needles without cutting a single thread',
      'Net cloth is patched onto the back',
      'Laser perfs are burned into cotton'
    ],
    correctIndex: 1,
    explanation: 'In Chikankari Jali work, embroiderers use needle tips to gently push warp and weft fabric yarns apart to create honeycomb mesh windows without tearing or cutting thread.',
    funFact: 'Chikankari incorporates 32 distinct stitch variations, including flat, raised knot, and net stitches.'
  },
  {
    id: 'quiz-8',
    stateCode: 'AS',
    craftId: 'muga-silk-weaving',
    question: 'What happens to Assam Muga Silk when it is washed over time?',
    options: [
      'It fades to pale cream',
      'It grows shinier and richer in golden luster',
      'It shrinks by 20%',
      'It turns silvery white'
    ],
    correctIndex: 1,
    explanation: 'Unlike most fabrics, wild Muga Silk from Assam naturally increases its golden brilliance and smooth sheen with every wash!',
    funFact: 'Muga Silk garments frequently outlive their owners and last over 100 years as prized family heirlooms.'
  }
];
