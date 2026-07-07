export interface DialogLine {
  id: number;
  speaker: 'Lucía' | 'Carlos';
  spanish: string;
  armenian: string;
}

export interface ReadingSentence {
  id: number;
  paragraphIndex: number;
  spanish: string;
  armenian: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    key: string;
    text: string;
  }[];
  correctAnswer: string;
  explanation: string;
}

export interface VocabularyWord {
  spanish: string;
  armenian: string;
  category: string;
}

export const dialogLines: DialogLine[] = [
  {
    id: 1,
    speaker: 'Lucía',
    spanish: 'Hola, Carlos. ¿Tienes la llave de la habitación?',
    armenian: 'Բարև, Կառլոս։ Ունե՞ս սենյակի բանալին։'
  },
  {
    id: 2,
    speaker: 'Carlos',
    spanish: 'Sí, tengo la llave y la tarjeta.',
    armenian: 'Այո, ունեմ բանալին և քարտը։'
  },
  {
    id: 3,
    speaker: 'Lucía',
    spanish: 'Perfecto. Yo tengo el pasaporte y la maleta.',
    armenian: 'Հիանալի է։ Ես ունեմ անձնագիրը և ճամպրուկը։'
  },
  {
    id: 4,
    speaker: 'Carlos',
    spanish: '¿Dónde está la habitación?',
    armenian: 'Որտե՞ղ է սենյակը։'
  },
  {
    id: 5,
    speaker: 'Lucía',
    spanish: 'Está en el segundo piso. Podemos subir por el ascensor.',
    armenian: 'Այն երկրորդ հարկում է։ Կարող ենք բարձրանալ վերելակով։'
  },
  {
    id: 6,
    speaker: 'Carlos',
    spanish: 'Muy bien. La cama está cerca de la ventana.',
    armenian: 'Շատ լավ։ Մահճակալը պատուհանի մոտ է։'
  },
  {
    id: 7,
    speaker: 'Lucía',
    spanish: 'Y el baño está a la derecha. También hay una ducha y una toalla.',
    armenian: 'Իսկ լոգարանը աջ կողմում է։ Կա նաև ցնցուղ և սրբիչ։'
  },
  {
    id: 8,
    speaker: 'Carlos',
    spanish: 'Tengo hambre. ¿Hay desayuno en el hotel?',
    armenian: 'Ես սոված եմ։ Հյուրանոցում նախաճաշ կա՞։'
  },
  {
    id: 9,
    speaker: 'Lucía',
    spanish: 'Sí, el desayuno está en la cocina del hotel.',
    armenian: 'Այո, նախաճաշը հյուրանոցի խոհանոցում է։'
  },
  {
    id: 10,
    speaker: 'Carlos',
    spanish: 'Después del desayuno, ¿qué hacemos?',
    armenian: 'Նախաճաշից հետո ի՞նչ ենք անում։'
  },
  {
    id: 11,
    speaker: 'Lucía',
    spanish: 'Caminamos por el jardín y después vamos al mercado.',
    armenian: 'Քայլում ենք այգում, հետո գնում ենք շուկա։'
  },
  {
    id: 12,
    speaker: 'Carlos',
    spanish: 'En el mercado quiero comprar una chaqueta, un sombrero y unos zapatos.',
    armenian: 'Շուկայում ուզում եմ գնել բաճկոն, գլխարկ և կոշիկներ։'
  },
  {
    id: 13,
    speaker: 'Lucía',
    spanish: 'Yo quiero comprar una bufanda, una falda y unas gafas.',
    armenian: 'Ես ուզում եմ գնել շարֆ, կիսաշրջազգեստ և ակնոց։'
  },
  {
    id: 14,
    speaker: 'Carlos',
    spanish: 'También necesito un cuaderno, un lápiz y un bolígrafo.',
    armenian: 'Նաև ինձ պետք է տետր, մատիտ և գրիչ։'
  },
  {
    id: 15,
    speaker: 'Lucía',
    spanish: 'Yo tengo el teléfono y el ordenador en la mochila.',
    armenian: 'Ես պայուսակում ունեմ հեռախոսը և համակարգիչը։'
  },
  {
    id: 16,
    speaker: 'Carlos',
    spanish: '¡Muy bien! Después vemos una película en la habitación.',
    armenian: 'Շատ լավ։ Հետո սենյակում ֆիլմ ենք նայում։'
  },
  {
    id: 17,
    speaker: 'Lucía',
    spanish: 'Sí, y antes de dormir repetimos las palabras en español.',
    armenian: 'Այո, և քնելուց առաջ կրկնում ենք իսպաներեն բառերը։'
  },
  {
    id: 18,
    speaker: 'Carlos',
    spanish: 'Me gusta aprender español contigo.',
    armenian: 'Ինձ դուր է գալիս քեզ հետ իսպաներեն սովորել։'
  },
  {
    id: 19,
    speaker: 'Lucía',
    spanish: 'A mí también. Tú entiendes muy bien y yo te ayudo.',
    armenian: 'Ինձ էլ։ Դու շատ լավ ես հասկանում, իսկ ես քեզ օգնում եմ։'
  }
];

export const readingSentences: ReadingSentence[] = [
  // Paragraph 1
  {
    id: 1,
    paragraphIndex: 1,
    spanish: 'Lucía y Carlos están en un hotel bonito.',
    armenian: 'Լուսիան և Կառլոսը գտնվում են գեղեցիկ հյուրանոցում։'
  },
  {
    id: 2,
    paragraphIndex: 1,
    spanish: 'El hotel tiene una recepción grande, un ascensor, escaleras y muchas habitaciones.',
    armenian: 'Հյուրանոցն ունի մեծ ընդունարան, վերելակ, աստիճաններ և շատ սենյակներ։'
  },
  {
    id: 3,
    paragraphIndex: 1,
    spanish: 'Su habitación tiene una cama, una almohada, un armario, una ventana y una puerta.',
    armenian: 'Նրանց սենյակն ունի մահճակալ, բարձ, պահարան, պատուհան և դուռ։'
  },
  {
    id: 4,
    paragraphIndex: 1,
    spanish: 'En el baño hay una ducha, una toalla y un espejo.',
    armenian: 'Լոգարանում կա ցնցուղ, սրբիչ և հայելի։'
  },
  // Paragraph 2
  {
    id: 5,
    paragraphIndex: 2,
    spanish: 'Por la mañana, Lucía se despierta temprano.',
    armenian: 'Առավոտյան Լուսիան շուտ է արթնանում։'
  },
  {
    id: 6,
    paragraphIndex: 2,
    spanish: 'Carlos también se despierta y abre la ventana.',
    armenian: 'Կառլոսն էլ է արթնանում և բացում է պատուհանը։'
  },
  {
    id: 7,
    paragraphIndex: 2,
    spanish: 'El cielo está azul y hay un pájaro cerca del jardín.',
    armenian: 'Երկինքը կապույտ է, և այգու մոտ կա թռչուն։'
  },
  {
    id: 8,
    paragraphIndex: 2,
    spanish: 'En la cocina del hotel, ellos toman el desayuno.',
    armenian: 'Հյուրանոցի խոհանոցում նրանք նախաճաշում են։'
  },
  {
    id: 9,
    paragraphIndex: 2,
    spanish: 'En la mesa hay un plato, un vaso, una botella, una cuchara, un tenedor, un cuchillo, una servilleta, té y azúcar.',
    armenian: 'Սեղանի վրա կա ափսե, բաժակ, շիշ, գդալ, պատառաքաղ, դանակ, անձեռոցիկ, թեյ և շաքար։'
  },
  // Paragraph 3
  {
    id: 10,
    paragraphIndex: 3,
    spanish: 'Después del desayuno, Lucía y Carlos salen del hotel.',
    armenian: 'Նախաճաշից հետո Լուսիան և Կառլոսը դուրս են գալիս հյուրանոցից։'
  },
  {
    id: 11,
    paragraphIndex: 3,
    spanish: 'Ellos caminan por el camino y ven una montaña, un río, un lago y un bosque.',
    armenian: 'Նրանք քայլում են ճանապարհով և տեսնում են սար, գետ, լիճ և անտառ։'
  },
  {
    id: 12,
    paragraphIndex: 3,
    spanish: 'Carlos tiene el teléfono en la mano y hace fotos.',
    armenian: 'Կառլոսի ձեռքում հեռախոս կա, և նա նկարներ է անում։'
  },
  {
    id: 13,
    paragraphIndex: 3,
    spanish: 'Lucía tiene una mochila con un cuaderno, un lápiz, un bolígrafo y dinero.',
    armenian: 'Լուսիայի պայուսակում կա տետր, մատիտ, գրիչ և փող։'
  },
  // Paragraph 4
  {
    id: 14,
    paragraphIndex: 4,
    spanish: 'Luego ellos entran en una tienda.',
    armenian: 'Հետո նրանք մտնում են խանութ։'
  },
  {
    id: 15,
    paragraphIndex: 4,
    spanish: 'En la tienda se vende ropa.',
    armenian: 'Խանութում հագուստ է վաճառվում։'
  },
  {
    id: 16,
    paragraphIndex: 4,
    spanish: 'Carlos compra un abrigo, un pantalón, un sombrero y unos zapatos.',
    armenian: 'Կառլոսը գնում է վերարկու, տաբատ, գլխարկ և կոշիկներ։'
  },
  {
    id: 17,
    paragraphIndex: 4,
    spanish: 'Lucía compra un vestido, una falda, unos calcetines, un guante y una bufanda.',
    armenian: 'Լուսիան գնում է զգեստ, կիսաշրջազգեստ, գուլպաներ, ձեռնոց և շարֆ։'
  },
  // Paragraph 5
  {
    id: 18,
    paragraphIndex: 5,
    spanish: 'Por la tarde, ellos descansan en la habitación.',
    armenian: 'Երեկոյան նրանք հանգստանում են սենյակում։'
  },
  {
    id: 19,
    paragraphIndex: 5,
    spanish: 'Carlos escribe palabras nuevas en el cuaderno.',
    armenian: 'Կառլոսը նոր բառեր է գրում տետրում։'
  },
  {
    id: 20,
    paragraphIndex: 5,
    spanish: 'Lucía explica las palabras y Carlos repite.',
    armenian: 'Լուսիան բացատրում է բառերը, իսկ Կառլոսը կրկնում է։'
  },
  {
    id: 21,
    paragraphIndex: 5,
    spanish: 'Después ellos ven una película y hablan sobre el viaje.',
    armenian: 'Հետո նրանք ֆիլմ են նայում և խոսում ճանապարհորդության մասին։'
  },
  {
    id: 22,
    paragraphIndex: 5,
    spanish: 'Lucía quiere aprender más español, y Carlos también quiere saber muchas palabras nuevas.',
    armenian: 'Լուսիան ուզում է ավելի շատ իսպաներեն սովորել, և Կառլոսն էլ է ուզում իմանալ շատ նոր բառեր։'
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: '¿Dónde están Lucía y Carlos?',
    options: [
      { key: 'A', text: 'En la playa bonita' },
      { key: 'B', text: 'En un hotel bonito' },
      { key: 'C', text: 'En un bosque grande' },
      { key: 'D', text: 'En la estación de tren' }
    ],
    correctAnswer: 'B',
    explanation: 'El texto empieza diciendo: "Lucía y Carlos están en un hotel bonito."'
  },
  {
    id: 2,
    question: '¿Qué hay en la habitación?',
    options: [
      { key: 'A', text: 'Un teléfono, un ordenador y muchos libros' },
      { key: 'B', text: 'Una piscina y una cocina grande' },
      { key: 'C', text: 'Una cama, una almohada, un armario, una ventana y una puerta' },
      { key: 'D', text: 'Solo una mesa y una silla' }
    ],
    correctAnswer: 'C',
    explanation: 'El texto indica: "Su habitación tiene una cama, una almohada, un armario, una ventana y una puerta."'
  },
  {
    id: 3,
    question: '¿Qué hay en la mesa durante el desayuno?',
    options: [
      { key: 'A', text: 'Café, leche, frutas y pan dulce' },
      { key: 'B', text: 'Un plato, un vaso, una botella, una cuchara, un tenedor, un cuchillo, una servilleta, té y azúcar' },
      { key: 'C', text: 'Pizza, ensalada y agua mineral' },
      { key: 'D', text: 'Nada, la mesa está vacía' }
    ],
    correctAnswer: 'B',
    explanation: 'En el desayuno: "En la mesa hay un plato, un vaso, una botella, una cuchara, un tenedor, un cuchillo, una servilleta, té y azúcar."'
  },
  {
    id: 4,
    question: '¿Qué compra Carlos en la tienda?',
    options: [
      { key: 'A', text: 'Un abrigo, un pantalón, un sombrero y unos zapatos' },
      { key: 'B', text: 'Un teléfono nuevo y un lápiz' },
      { key: 'C', text: 'Un cuaderno, un bolígrafo y unas gafas' },
      { key: 'D', text: 'Una bicicleta roja' }
    ],
    correctAnswer: 'A',
    explanation: 'El texto dice: "Carlos compra un abrigo, un pantalón, un sombrero y unos zapatos."'
  },
  {
    id: 5,
    question: '¿Qué compra Lucía?',
    options: [
      { key: 'A', text: 'Un vestido, una falda, unos calcetines, un guante y una bufanda' },
      { key: 'B', text: 'Un ordenador y un cuaderno de español' },
      { key: 'C', text: 'Una chaqueta y unas botas de cuero' },
      { key: 'D', text: 'Un espejo y una toalla para el baño' }
    ],
    correctAnswer: 'A',
    explanation: 'El texto dice: "Lucía compra un vestido, una falda, unos calcetines, un guante y una bufanda."'
  },
  {
    id: 6,
    question: '¿Qué tiene Lucía en la mochila?',
    options: [
      { key: 'A', text: 'Una botella de agua y comida rápida' },
      { key: 'B', text: 'La llave de la habitación y el pasaporte' },
      { key: 'C', text: 'Un cuaderno, un lápiz, un bolígrafo y dinero' },
      { key: 'D', text: 'Una bufanda, una falda y unas gafas de sol' }
    ],
    correctAnswer: 'C',
    explanation: 'El texto dice: "Lucía tiene una mochila con un cuaderno, un lápiz, un bolígrafo y dinero."'
  },
  {
    id: 7,
    question: '¿Qué ven Lucía y Carlos por el camino?',
    options: [
      { key: 'A', text: 'Una playa, un barco y muchos peces' },
      { key: 'B', text: 'Una montaña, un río, un lago y un bosque' },
      { key: 'C', text: 'Un coche azul y un autobús amarillo' },
      { key: 'D', text: 'Muchas tiendas de ropa y un mercado de frutas' }
    ],
    correctAnswer: 'B',
    explanation: 'El texto menciona: "Ellos caminan por el camino y ven una montaña, un río, un lago y un bosque."'
  },
  {
    id: 8,
    question: '¿Qué hacen por la tarde?',
    options: [
      { key: 'A', text: 'Van a nadar al lago' },
      { key: 'B', text: 'Compran un sombrero y zapatos nuevos' },
      { key: 'C', text: 'Cenan en un restaurante cerca del hotel' },
      { key: 'D', text: 'Descansan, practican palabras nuevas, ven una película y hablan sobre el viaje' }
    ],
    correctAnswer: 'D',
    explanation: 'Por la tarde: "Ellos descansan en la habitación. Carlos escribe palabras nuevas... Después ellos ven una película y hablan sobre el viaje."'
  }
];

export const vocabularyWords: VocabularyWord[] = [
  // Category 1: Objects & School (Առարկաներ և Դպրոց)
  { spanish: 'el teléfono', armenian: 'հեռախոս', category: 'Objetos y Escuela' },
  { spanish: 'el ordenador', armenian: 'համակարգիչ', category: 'Objetos y Escuela' },
  { spanish: 'la llave', armenian: 'բանալի', category: 'Objetos y Escuela' },
  { spanish: 'el cuaderno', armenian: 'տետր', category: 'Objetos y Escuela' },
  { spanish: 'el lápiz', armenian: 'մատիտ', category: 'Objetos y Escuela' },
  { spanish: 'el bolígrafo', armenian: 'գրիչ', category: 'Objetos y Escuela' },
  { spanish: 'la montaña', armenian: 'սար', category: 'Objetos y Escuela' },
  { spanish: 'el río', armenian: 'գետ', category: 'Objetos y Escuela' },
  { spanish: 'el cielo', armenian: 'երկինք', category: 'Objetos y Escuela' },
  { spanish: 'la estrella', armenian: 'աստղ', category: 'Objetos y Escuela' },
  { spanish: 'la película', armenian: 'ֆիլմ', category: 'Objetos y Escuela' },
  { spanish: 'el espejo', armenian: 'հայելի', category: 'Objetos y Escuela' },
  { spanish: 'el peine', armenian: 'սանր', category: 'Objetos y Escuela' },
  { spanish: 'la cuchara', armenian: 'գդալ', category: 'Objetos y Escuela' },
  { spanish: 'el tenedor', armenian: 'պատառաքաղ', category: 'Objetos y Escuela' },
  { spanish: 'el cuchillo', armenian: 'դանակ', category: 'Objetos y Escuela' },
  { spanish: 'el abrigo', armenian: 'վերարկու', category: 'Objetos y Escuela' },
  { spanish: 'la chaqueta', armenian: 'բաճկոն', category: 'Objetos y Escuela' },
  { spanish: 'el pantalón', armenian: 'տաբատ', category: 'Objetos y Escuela' },
  { spanish: 'el sombrero', armenian: 'գլխարկ', category: 'Objetos y Escuela' },

  // Category 2: Hotel & Room (Հյուրանոց և Սենյակ)
  { spanish: 'la habitación', armenian: 'սենյակ', category: 'Hotel y Habitación' },
  { spanish: 'la cocina', armenian: 'խոհանոց', category: 'Hotel y Habitación' },
  { spanish: 'el baño', armenian: 'լոգարան', category: 'Hotel y Habitación' },
  { spanish: 'la cama', armenian: 'մահճակալ', category: 'Hotel y Habitación' },
  { spanish: 'la almohada', armenian: 'բարձ', category: 'Hotel y Habitación' },
  { spanish: 'el armario', armenian: 'պահարան', category: 'Hotel y Habitación' },
  { spanish: 'el suelo', armenian: 'հատակ', category: 'Hotel y Habitación' },
  { spanish: 'la pared', armenian: 'պատ', category: 'Hotel y Habitación' },
  { spanish: 'el techo', armenian: 'առաստաղ', category: 'Hotel y Habitación' },
  { spanish: 'el plato', armenian: 'ափսե', category: 'Hotel y Habitación' },
  { spanish: 'el vaso', armenian: 'բաժակ', category: 'Hotel y Habitación' },
  { spanish: 'la botella', armenian: 'շիշ', category: 'Hotel y Habitación' },
  { spanish: 'la servilleta', armenian: 'անձեռոցիկ', category: 'Hotel y Habitación' },
  { spanish: 'el té', armenian: 'թեյ', category: 'Hotel y Habitación' },
  { spanish: 'el azúcar', armenian: 'շաքար', category: 'Hotel y Habitación' },
  { spanish: 'la abuela', armenian: 'տատիկ', category: 'Hotel y Habitación' },
  { spanish: 'el abuelo', armenian: 'պապիկ', category: 'Hotel y Habitación' },
  { spanish: 'el bosque', armenian: 'անտառ', category: 'Hotel y Habitación' },
  { spanish: 'el camino', armenian: 'ճանապարհ', category: 'Hotel y Habitación' },
  { spanish: 'el lago', armenian: 'լիճ', category: 'Hotel y Habitación' },

  // Category 3: Travel & Nature (Ճանապարհորդություն և Բնություն)
  { spanish: 'el jardín', armenian: 'այգի', category: 'Viajes y Naturaleza' },
  { spanish: 'la playa', armenian: 'լողափ', category: 'Viajes y Naturaleza' },
  { spanish: 'la arena', armenian: 'ավազ', category: 'Viajes y Naturaleza' },
  { spanish: 'el avión', armenian: 'ինքնաթիռ', category: 'Viajes y Naturaleza' },
  { spanish: 'el billete', armenian: 'տոմս', category: 'Viajes y Naturaleza' },
  { spanish: 'el viaje', armenian: 'ճանապարհորդություն', category: 'Viajes y Naturaleza' },
  { spanish: 'el pájaro', armenian: 'թռչուն', category: 'Viajes y Naturaleza' },
  { spanish: 'la vaca', armenian: 'կով', category: 'Viajes y Naturaleza' },
  { spanish: 'el león', armenian: 'առյուծ', category: 'Viajes y Naturaleza' },
  { spanish: 'el tigre', armenian: 'վագր', category: 'Viajes y Naturaleza' },
  { spanish: 'el oso', armenian: 'արջ', category: 'Viajes y Naturaleza' },
  { spanish: 'el elefante', armenian: 'փիղ', category: 'Viajes y Naturaleza' },

  // Category 4: Clothes & Shopping (Հագուստ և Գնումներ)
  { spanish: 'la ropa', armenian: 'հագուստ', category: 'Ropa y Tienda' },
  { spanish: 'el vestido', armenian: 'զգեստ', category: 'Ropa y Tienda' },
  { spanish: 'la falda', armenian: 'կիսաշրջազգեստ', category: 'Ropa y Tienda' },
  { spanish: 'los zapatos', armenian: 'կոշիկներ', category: 'Ropa y Tienda' },
  { spanish: 'los calcetines', armenian: 'գուլպաներ', category: 'Ropa y Tienda' },
  { spanish: 'el guante', armenian: 'ձեռնոց', category: 'Ropa y Tienda' },
  { spanish: 'la bufanda', armenian: 'շարֆ', category: 'Ropa y Tienda' },
  { spanish: 'las gafas', armenian: 'ակնոց', category: 'Ropa y Tienda' },
  { spanish: 'el reloj', armenian: 'ժամացույց', category: 'Ropa y Tienda' },
  { spanish: 'la mochila', armenian: 'պայուսակ', category: 'Ropa y Tienda' },
  { spanish: 'el dinero', armenian: 'փող', category: 'Ropa y Tienda' },
  { spanish: 'la tienda', armenian: 'խանութ', category: 'Ropa y Tienda' },
  { spanish: 'el mercado', armenian: 'շուկա', category: 'Ropa y Tienda' },

  // Category 5: Verbs (Բայեր)
  { spanish: 'comprar', armenian: 'գնել', category: 'Verbos' },
  { spanish: 'vender', armenian: 'վաճառել', category: 'Verbos' },
  { spanish: 'abrir', armenian: 'բացել', category: 'Verbos' },
  { spanish: 'cerrar', armenian: 'փակել', category: 'Verbos' },
  { spanish: 'entrar', armenian: 'մտնել', category: 'Verbos' },
  { spanish: 'salir', armenian: 'դուրս գալ', category: 'Verbos' },
  { spanish: 'esperar', armenian: 'սպասել', category: 'Verbos' },
  { spanish: 'aprender', armenian: 'սովորել', category: 'Verbos' },
  { spanish: 'escribir', armenian: 'գրել', category: 'Verbos' },
  { spanish: 'descansar', armenian: 'հանգստանալ', category: 'Verbos' },
  { spanish: 'dormir', armenian: 'քնել', category: 'Verbos' },
  { spanish: 'despertarse', armenian: 'արթնանալ', category: 'Verbos' },
  { spanish: 'lavar', armenian: 'լվանալ', category: 'Verbos' },
  { spanish: 'preparar / cocinar', armenian: 'պատրաստել', category: 'Verbos' },
  { spanish: 'amar / querer', armenian: 'սիրել', category: 'Verbos' },
  { spanish: 'querer', armenian: 'ուզել', category: 'Verbos' },
  { spanish: 'poder', armenian: 'կարողանալ', category: 'Verbos' },
  { spanish: 'saber', armenian: 'իմանալ', category: 'Verbos' },
  { spanish: 'entender', armenian: 'հասկանալ', category: 'Verbos' },
  { spanish: 'ayudar', armenian: 'օգնել', category: 'Verbos' },
  { spanish: 'empezar', armenian: 'սկսել', category: 'Verbos' },
  { spanish: 'terminar', armenian: 'ավարտել', category: 'Verbos' },
  { spanish: 'encontrar', armenian: 'գտնել', category: 'Verbos' },
  { spanish: 'caminar', armenian: 'քայլել', category: 'Verbos' },
  { spanish: 'volar', armenian: 'թռչել', category: 'Verbos' },
  { spanish: 'explicar', armenian: 'բացատրել', category: 'Verbos' },
  { spanish: 'repetir', armenian: 'կրկնել', category: 'Verbos' },

  // Category 6: Hotel Terms (Հյուրանոցային եզրույթներ)
  { spanish: 'el hotel', armenian: 'հյուրանոց', category: 'Hotel y Servicios' },
  { spanish: 'la recepción', armenian: 'ընդունարան', category: 'Hotel y Servicios' },
  { spanish: 'la tarjeta', armenian: 'քարտ', category: 'Hotel y Servicios' },
  { spanish: 'el pasaporte', armenian: 'անձնագիր', category: 'Hotel y Servicios' },
  { spanish: 'la maleta', armenian: 'ճամպրուկ', category: 'Hotel y Servicios' },
  { spanish: 'el ascensor', armenian: 'վերելակ', category: 'Hotel y Servicios' },
  { spanish: 'las escaleras', armenian: 'աստիճաններ', category: 'Hotel y Servicios' },
  { spanish: 'la ducha', armenian: 'ցնցուղ', category: 'Hotel y Servicios' },
  { spanish: 'la toalla', armenian: 'սրբիչ', category: 'Hotel y Servicios' },
  { spanish: 'la ventana', armenian: 'պատուհան', category: 'Hotel y Servicios' },
  { spanish: 'la puerta', armenian: 'դուռ', category: 'Hotel y Servicios' },
  { spanish: 'el desayuno', armenian: 'նախաճաշ', category: 'Hotel y Servicios' },
  { spanish: 'la reserva', armenian: 'ամրագրում', category: 'Hotel y Servicios' },
  { spanish: 'el check-in', armenian: 'մուտք / գրանցում', category: 'Hotel y Servicios' },
  { spanish: 'el check-out', armenian: 'դուրսգրում', category: 'Hotel y Servicios' },
  { spanish: 'el pago', armenian: 'վճարում', category: 'Hotel y Servicios' }
];
