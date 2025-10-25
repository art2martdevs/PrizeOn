import { Question } from '../types';

export interface QuestionSet {
  contestId: string;
  category: string;
  filterQuestion: Question;
  questions: Question[];
}

// Pregunta filtro para Cultura General
const filterQuestionGeneral: Question = {
  id: 'filter-general',
  question: '¿En qué continente se encuentra Egipto?',
  options: ['Asia', 'África', 'Europa', 'América'],
  correctAnswer: 'África',
  explanation: 'Egipto está ubicado en el noreste de África, aunque una pequeña parte (la Península del Sinaí) se encuentra en Asia.'
};

// Preguntas para Cultura General
const questionsGeneral: Question[] = [
  {
    id: 'gen-1',
    question: '¿Cuál es el océano más grande del mundo?',
    options: ['Océano Atlántico', 'Océano Índico', 'Océano Pacífico', 'Océano Ártico'],
    correctAnswer: 'Océano Pacífico',
    explanation: 'El Océano Pacífico es el más grande, cubriendo más de 165 millones de km² y representa aproximadamente el 46% de la superficie total de los océanos.'
  },
  {
    id: 'gen-2',
    question: '¿Cuántos continentes hay en la Tierra?',
    options: ['5', '6', '7', '8'],
    correctAnswer: '7',
    explanation: 'Los 7 continentes son: Asia, África, América del Norte, América del Sur, Antártida, Europa y Oceanía.'
  },
  {
    id: 'gen-3',
    question: '¿Cuál es el idioma más hablado del mundo por número de hablantes nativos?',
    options: ['Inglés', 'Español', 'Chino Mandarín', 'Hindi'],
    correctAnswer: 'Chino Mandarín',
    explanation: 'El chino mandarín tiene aproximadamente 918 millones de hablantes nativos, siendo el idioma más hablado del mundo.'
  },
  {
    id: 'gen-4',
    question: '¿En qué año cayó el Muro de Berlín?',
    options: ['1987', '1989', '1991', '1993'],
    correctAnswer: '1989',
    explanation: 'El Muro de Berlín cayó el 9 de noviembre de 1989, marcando el inicio del fin de la Guerra Fría.'
  },
  {
    id: 'gen-5',
    question: '¿Quién pintó la Mona Lisa?',
    options: ['Miguel Ángel', 'Leonardo da Vinci', 'Rafael', 'Donatello'],
    correctAnswer: 'Leonardo da Vinci',
    explanation: 'Leonardo da Vinci pintó la Mona Lisa entre 1503 y 1519. Es una de las pinturas más famosas del mundo y se encuentra en el Museo del Louvre.'
  },
  {
    id: 'gen-6',
    question: '¿Cuál es el planeta más cercano al Sol?',
    options: ['Venus', 'Mercurio', 'Tierra', 'Marte'],
    correctAnswer: 'Mercurio',
    explanation: 'Mercurio es el planeta más cercano al Sol, con una distancia promedio de 57.9 millones de kilómetros.'
  },
  {
    id: 'gen-7',
    question: '¿En qué país se encuentra la Torre Eiffel?',
    options: ['Italia', 'España', 'Francia', 'Alemania'],
    correctAnswer: 'Francia',
    explanation: 'La Torre Eiffel se encuentra en París, Francia. Fue construida entre 1887 y 1889 por Gustave Eiffel.'
  },
  {
    id: 'gen-8',
    question: '¿Cuál es el río más largo del mundo?',
    options: ['Nilo', 'Amazonas', 'Yangtsé', 'Misisipi'],
    correctAnswer: 'Amazonas',
    explanation: 'Estudios recientes confirman que el Amazonas es el río más largo del mundo con aproximadamente 6,992 km, superando al Nilo.'
  },
  {
    id: 'gen-9',
    question: '¿Cuántos huesos tiene el cuerpo humano adulto?',
    options: ['186', '206', '226', '246'],
    correctAnswer: '206',
    explanation: 'Un adulto humano tiene 206 huesos. Los bebés nacen con aproximadamente 270 huesos, pero algunos se fusionan durante el crecimiento.'
  },
  {
    id: 'gen-10',
    question: '¿Quién escribió "Don Quijote de la Mancha"?',
    options: ['Miguel de Cervantes', 'Lope de Vega', 'Francisco de Quevedo', 'Calderón de la Barca'],
    correctAnswer: 'Miguel de Cervantes',
    explanation: 'Miguel de Cervantes escribió "Don Quijote de la Mancha", publicada en dos partes (1605 y 1615). Es considerada la primera novela moderna.'
  }
];

// Pregunta filtro para Historia
const filterQuestionHistory: Question = {
  id: 'filter-history',
  question: '¿En qué siglo ocurrió la Revolución Francesa?',
  options: ['Siglo XVI', 'Siglo XVII', 'Siglo XVIII', 'Siglo XIX'],
  correctAnswer: 'Siglo XVIII',
  explanation: 'La Revolución Francesa comenzó en 1789 (siglo XVIII) y fue un período de cambio social y político radical en Francia.'
};

// Preguntas para Historia
const questionsHistory: Question[] = [
  {
    id: 'hist-1',
    question: '¿En qué año comenzó la Segunda Guerra Mundial?',
    options: ['1937', '1939', '1941', '1945'],
    correctAnswer: '1939',
    explanation: 'La Segunda Guerra Mundial comenzó el 1 de septiembre de 1939 con la invasión alemana a Polonia.'
  },
  {
    id: 'hist-2',
    question: '¿Quién fue el primer presidente de los Estados Unidos?',
    options: ['Thomas Jefferson', 'George Washington', 'Abraham Lincoln', 'John Adams'],
    correctAnswer: 'George Washington',
    explanation: 'George Washington fue el primer presidente de Estados Unidos, sirviendo desde 1789 hasta 1797.'
  },
  {
    id: 'hist-3',
    question: '¿En qué año llegó Cristóbal Colón a América?',
    options: ['1482', '1492', '1502', '1512'],
    correctAnswer: '1492',
    explanation: 'Cristóbal Colón llegó a América el 12 de octubre de 1492, aunque él creía haber llegado a las Indias.'
  },
  {
    id: 'hist-4',
    question: '¿Qué imperio construyó Machu Picchu?',
    options: ['Imperio Azteca', 'Imperio Maya', 'Imperio Inca', 'Imperio Olmeca'],
    correctAnswer: 'Imperio Inca',
    explanation: 'Machu Picchu fue construida por el Imperio Inca alrededor del año 1450, durante el reinado del emperador Pachacútec.'
  },
  {
    id: 'hist-5',
    question: '¿Quién fue el líder de la independencia de India?',
    options: ['Jawaharlal Nehru', 'Mahatma Gandhi', 'Subhas Chandra Bose', 'Sardar Patel'],
    correctAnswer: 'Mahatma Gandhi',
    explanation: 'Mahatma Gandhi lideró el movimiento de independencia de India mediante la resistencia no violenta, logrando la independencia en 1947.'
  },
  {
    id: 'hist-6',
    question: '¿En qué batalla fue derrotado definitivamente Napoleón Bonaparte?',
    options: ['Batalla de Austerlitz', 'Batalla de Leipzig', 'Batalla de Waterloo', 'Batalla de Borodino'],
    correctAnswer: 'Batalla de Waterloo',
    explanation: 'Napoleón fue derrotado definitivamente en la Batalla de Waterloo el 18 de junio de 1815 por las fuerzas británicas y prusianas.'
  },
  {
    id: 'hist-7',
    question: '¿Qué civilización construyó las pirámides de Giza?',
    options: ['Antigua Grecia', 'Antiguo Egipto', 'Imperio Romano', 'Mesopotamia'],
    correctAnswer: 'Antiguo Egipto',
    explanation: 'Las pirámides de Giza fueron construidas por el Antiguo Egipto durante la Cuarta Dinastía, alrededor del 2580-2560 a.C.'
  },
  {
    id: 'hist-8',
    question: '¿En qué año cayó el Imperio Romano de Occidente?',
    options: ['376 d.C.', '410 d.C.', '476 d.C.', '535 d.C.'],
    correctAnswer: '476 d.C.',
    explanation: 'El Imperio Romano de Occidente cayó en el año 476 d.C. cuando Rómulo Augústulo fue depuesto por Odoacro.'
  },
  {
    id: 'hist-9',
    question: '¿Quién fue el primer emperador de Roma?',
    options: ['Julio César', 'Augusto', 'Nerón', 'Calígula'],
    correctAnswer: 'Augusto',
    explanation: 'Augusto (antes Octavio) fue el primer emperador de Roma, iniciando el Imperio Romano en el 27 a.C.'
  },
  {
    id: 'hist-10',
    question: '¿En qué siglo se inventó la imprenta?',
    options: ['Siglo XIII', 'Siglo XIV', 'Siglo XV', 'Siglo XVI'],
    correctAnswer: 'Siglo XV',
    explanation: 'Johannes Gutenberg inventó la imprenta de tipos móviles alrededor de 1440 en el siglo XV, revolucionando la difusión del conocimiento.'
  },
  {
    id: 'hist-11',
    question: '¿Qué tratado puso fin a la Primera Guerra Mundial?',
    options: ['Tratado de Viena', 'Tratado de Versalles', 'Tratado de París', 'Tratado de Utrecht'],
    correctAnswer: 'Tratado de Versalles',
    explanation: 'El Tratado de Versalles, firmado el 28 de junio de 1919, puso fin oficialmente a la Primera Guerra Mundial.'
  },
  {
    id: 'hist-12',
    question: '¿Quién descubrió la penicilina?',
    options: ['Louis Pasteur', 'Alexander Fleming', 'Marie Curie', 'Robert Koch'],
    correctAnswer: 'Alexander Fleming',
    explanation: 'Alexander Fleming descubrió la penicilina en 1928, revolucionando el tratamiento de infecciones bacterianas.'
  },
  {
    id: 'hist-13',
    question: '¿En qué año cayó la Unión Soviética?',
    options: ['1989', '1990', '1991', '1992'],
    correctAnswer: '1991',
    explanation: 'La Unión Soviética se disolvió oficialmente el 26 de diciembre de 1991, marcando el fin de la Guerra Fría.'
  },
  {
    id: 'hist-14',
    question: '¿Quién fue el faraón más famoso del Antiguo Egipto?',
    options: ['Ramsés II', 'Tutankamón', 'Cleopatra', 'Keops'],
    correctAnswer: 'Ramsés II',
    explanation: 'Ramsés II, conocido como Ramsés el Grande, es considerado el faraón más poderoso del Antiguo Egipto, reinando durante 66 años.'
  },
  {
    id: 'hist-15',
    question: '¿En qué año se firmó la Declaración de Independencia de Estados Unidos?',
    options: ['1774', '1775', '1776', '1777'],
    correctAnswer: '1776',
    explanation: 'La Declaración de Independencia de Estados Unidos fue firmada el 4 de julio de 1776 en Filadelfia.'
  }
];

// Pregunta filtro para Ciencia
const filterQuestionScience: Question = {
  id: 'filter-science',
  question: '¿Qué gas es esencial para la respiración humana?',
  options: ['Nitrógeno', 'Oxígeno', 'Dióxido de carbono', 'Hidrógeno'],
  correctAnswer: 'Oxígeno',
  explanation: 'El oxígeno (O₂) es el gas esencial para la respiración humana, siendo necesario para la producción de energía celular.'
};

// Preguntas para Ciencia
const questionsScience: Question[] = [
  {
    id: 'sci-1',
    question: '¿Cuál es la velocidad de la luz en el vacío?',
    options: ['299,792 km/s', '300,000 km/s', '250,000 km/s', '350,000 km/s'],
    correctAnswer: '299,792 km/s',
    explanation: 'La velocidad de la luz en el vacío es exactamente 299,792.458 km/s, siendo una constante fundamental en física.'
  },
  {
    id: 'sci-2',
    question: '¿Cuántos planetas hay en nuestro sistema solar?',
    options: ['7', '8', '9', '10'],
    correctAnswer: '8',
    explanation: 'Desde 2006, nuestro sistema solar tiene 8 planetas. Plutón fue reclasificado como planeta enano.'
  },
  {
    id: 'sci-3',
    question: '¿Qué es el ADN?',
    options: ['Un tipo de proteína', 'Ácido desoxirribonucleico', 'Una enzima', 'Un tipo de célula'],
    correctAnswer: 'Ácido desoxirribonucleico',
    explanation: 'El ADN (ácido desoxirribonucleico) es la molécula que contiene la información genética de todos los organismos vivos.'
  },
  {
    id: 'sci-4',
    question: '¿Cuál es el elemento químico más abundante en el universo?',
    options: ['Oxígeno', 'Carbono', 'Hidrógeno', 'Helio'],
    correctAnswer: 'Hidrógeno',
    explanation: 'El hidrógeno es el elemento más abundante en el universo, constituyendo aproximadamente el 75% de su masa.'
  },
  {
    id: 'sci-5',
    question: '¿A qué temperatura hierve el agua al nivel del mar?',
    options: ['90°C', '100°C', '110°C', '120°C'],
    correctAnswer: '100°C',
    explanation: 'Al nivel del mar (presión atmosférica estándar de 1 atm), el agua hierve a 100°C o 212°F.'
  },
  {
    id: 'sci-6',
    question: '¿Cuántos cromosomas tiene una célula humana normal?',
    options: ['23', '46', '48', '52'],
    correctAnswer: '46',
    explanation: 'Una célula humana normal tiene 46 cromosomas organizados en 23 pares (22 pares autosómicos + 1 par sexual).'
  },
  {
    id: 'sci-7',
    question: '¿Qué científico propuso la teoría de la relatividad?',
    options: ['Isaac Newton', 'Stephen Hawking', 'Albert Einstein', 'Niels Bohr'],
    correctAnswer: 'Albert Einstein',
    explanation: 'Albert Einstein propuso la teoría de la relatividad especial en 1905 y la teoría de la relatividad general en 1915.'
  },
  {
    id: 'sci-8',
    question: '¿Cuál es el órgano más grande del cuerpo humano?',
    options: ['Hígado', 'Pulmones', 'Piel', 'Intestino'],
    correctAnswer: 'Piel',
    explanation: 'La piel es el órgano más grande del cuerpo humano, cubriendo aproximadamente 2 metros cuadrados en un adulto promedio.'
  },
  {
    id: 'sci-9',
    question: '¿Qué partícula subatómica tiene carga negativa?',
    options: ['Protón', 'Neutrón', 'Electrón', 'Positrón'],
    correctAnswer: 'Electrón',
    explanation: 'Los electrones son partículas subatómicas con carga eléctrica negativa que orbitan alrededor del núcleo atómico.'
  },
  {
    id: 'sci-10',
    question: '¿Qué tipo de célula NO tiene núcleo?',
    options: ['Célula eucariota', 'Célula procariota', 'Célula animal', 'Célula vegetal'],
    correctAnswer: 'Célula procariota',
    explanation: 'Las células procariotas (como bacterias) no tienen núcleo definido, su material genético está disperso en el citoplasma.'
  },
  {
    id: 'sci-11',
    question: '¿Cuál es la fuerza que mantiene a los planetas en órbita alrededor del Sol?',
    options: ['Fuerza electromagnética', 'Fuerza nuclear fuerte', 'Gravedad', 'Fuerza centrífuga'],
    correctAnswer: 'Gravedad',
    explanation: 'La gravedad es la fuerza fundamental que mantiene a los planetas en órbita alrededor del Sol.'
  },
  {
    id: 'sci-12',
    question: '¿Qué gas produce la fotosíntesis?',
    options: ['Dióxido de carbono', 'Oxígeno', 'Nitrógeno', 'Metano'],
    correctAnswer: 'Oxígeno',
    explanation: 'Durante la fotosíntesis, las plantas absorben CO₂ y liberan oxígeno (O₂) como subproducto.'
  },
  {
    id: 'sci-13',
    question: '¿Cuánto dura un año luz?',
    options: ['Distancia que recorre la luz en un año', 'Tiempo de un año', 'Velocidad máxima', 'Una medida de tiempo'],
    correctAnswer: 'Distancia que recorre la luz en un año',
    explanation: 'Un año luz es una unidad de distancia, no de tiempo. Equivale a aproximadamente 9.46 billones de kilómetros.'
  },
  {
    id: 'sci-14',
    question: '¿Qué instrumento se usa para medir la presión atmosférica?',
    options: ['Termómetro', 'Barómetro', 'Higrómetro', 'Anemómetro'],
    correctAnswer: 'Barómetro',
    explanation: 'El barómetro es el instrumento utilizado para medir la presión atmosférica.'
  },
  {
    id: 'sci-15',
    question: '¿Qué científica ganó dos premios Nobel en diferentes disciplinas?',
    options: ['Rosalind Franklin', 'Marie Curie', 'Dorothy Hodgkin', 'Barbara McClintock'],
    correctAnswer: 'Marie Curie',
    explanation: 'Marie Curie ganó el Premio Nobel de Física en 1903 y el de Química en 1911, siendo la única persona en lograrlo en diferentes ciencias.'
  },
  {
    id: 'sci-16',
    question: '¿Cuál es la galaxia más cercana a la Vía Láctea?',
    options: ['Galaxia de Andrómeda', 'Galaxia del Triángulo', 'Gran Nube de Magallanes', 'Pequeña Nube de Magallanes'],
    correctAnswer: 'Galaxia de Andrómeda',
    explanation: 'La Galaxia de Andrómeda está a aproximadamente 2.5 millones de años luz de distancia y es la más cercana a la Vía Láctea.'
  },
  {
    id: 'sci-17',
    question: '¿Qué hormona regula el azúcar en sangre?',
    options: ['Adrenalina', 'Insulina', 'Testosterona', 'Melatonina'],
    correctAnswer: 'Insulina',
    explanation: 'La insulina es la hormona producida por el páncreas que regula los niveles de glucosa en la sangre.'
  },
  {
    id: 'sci-18',
    question: '¿Cuál es la unidad básica de la vida?',
    options: ['Átomo', 'Molécula', 'Célula', 'Tejido'],
    correctAnswer: 'Célula',
    explanation: 'La célula es la unidad estructural y funcional más pequeña de todos los organismos vivos.'
  },
  {
    id: 'sci-19',
    question: '¿Qué ley física establece que toda acción tiene una reacción igual y opuesta?',
    options: ['Primera Ley de Newton', 'Segunda Ley de Newton', 'Tercera Ley de Newton', 'Ley de la Gravedad'],
    correctAnswer: 'Tercera Ley de Newton',
    explanation: 'La Tercera Ley de Newton establece que por cada acción hay una reacción igual en magnitud pero opuesta en dirección.'
  },
  {
    id: 'sci-20',
    question: '¿Cuál es el PH del agua pura?',
    options: ['5', '7', '9', '11'],
    correctAnswer: '7',
    explanation: 'El pH del agua pura es 7, considerado neutro en la escala de pH que va de 0 (ácido) a 14 (básico).'
  }
];

// Pregunta filtro para Deportes
const filterQuestionSports: Question = {
  id: 'filter-sports',
  question: '¿Cuántos jugadores hay en un equipo de fútbol?',
  options: ['9', '10', '11', '12'],
  correctAnswer: '11',
  explanation: 'Un equipo de fútbol tiene 11 jugadores en el campo: 10 jugadores de campo y 1 portero.'
};

// Preguntas para Deportes
const questionsSports: Question[] = [
  {
    id: 'sport-1',
    question: '¿En qué deporte se usa una raqueta y una pelota amarilla?',
    options: ['Squash', 'Tenis', 'Bádminton', 'Ping pong'],
    correctAnswer: 'Tenis',
    explanation: 'El tenis utiliza raquetas y pelotas amarillas, jugado en una cancha rectangular dividida por una red.'
  },
  {
    id: 'sport-2',
    question: '¿Cada cuántos años se celebran los Juegos Olímpicos de Verano?',
    options: ['2 años', '3 años', '4 años', '5 años'],
    correctAnswer: '4 años',
    explanation: 'Los Juegos Olímpicos de Verano se celebran cada 4 años, alternándose con los de Invierno cada 2 años.'
  },
  {
    id: 'sport-3',
    question: '¿Quién tiene el récord de más goles en una Copa Mundial de la FIFA?',
    options: ['Pelé', 'Diego Maradona', 'Miroslav Klose', 'Ronaldo Nazário'],
    correctAnswer: 'Miroslav Klose',
    explanation: 'Miroslav Klose tiene el récord con 16 goles en Copas Mundiales, logrados entre 2002 y 2014.'
  },
  {
    id: 'sport-4',
    question: '¿En qué deporte se utiliza un puck?',
    options: ['Hockey sobre hielo', 'Hockey sobre césped', 'Curling', 'Lacrosse'],
    correctAnswer: 'Hockey sobre hielo',
    explanation: 'El hockey sobre hielo utiliza un puck (disco de goma vulcanizada) en lugar de una pelota.'
  },
  {
    id: 'sport-5',
    question: '¿Cuántos sets se necesitan ganar para ganar un partido de tenis masculino en Grand Slam?',
    options: ['2', '3', '4', '5'],
    correctAnswer: '3',
    explanation: 'En los Grand Slam masculinos se juega al mejor de 5 sets, necesitando ganar 3 sets para ganar el partido.'
  },
  {
    id: 'sport-6',
    question: '¿Qué país ha ganado más Copas Mundiales de la FIFA?',
    options: ['Argentina', 'Alemania', 'Brasil', 'Italia'],
    correctAnswer: 'Brasil',
    explanation: 'Brasil ha ganado 5 Copas Mundiales (1958, 1962, 1970, 1994, 2002), más que cualquier otro país.'
  },
  {
    id: 'sport-7',
    question: '¿Cuántos jugadores hay en un equipo de baloncesto en la cancha?',
    options: ['4', '5', '6', '7'],
    correctAnswer: '5',
    explanation: 'Un equipo de baloncesto tiene 5 jugadores en la cancha al mismo tiempo durante el juego.'
  },
  {
    id: 'sport-8',
    question: '¿En qué ciudad se celebraron los primeros Juegos Olímpicos modernos?',
    options: ['París', 'Londres', 'Atenas', 'Roma'],
    correctAnswer: 'Atenas',
    explanation: 'Los primeros Juegos Olímpicos modernos se celebraron en Atenas, Grecia, en 1896.'
  }
];

// Pregunta filtro para Arte
const filterQuestionArt: Question = {
  id: 'filter-art',
  question: '¿Qué colores primarios se usan en la pintura?',
  options: ['Rojo, verde, azul', 'Rojo, amarillo, azul', 'Amarillo, naranja, violeta', 'Negro, blanco, gris'],
  correctAnswer: 'Rojo, amarillo, azul',
  explanation: 'Los colores primarios en pintura tradicional son rojo, amarillo y azul. Estos no pueden crearse mezclando otros colores.'
};

// Preguntas para Arte
const questionsArt: Question[] = [
  {
    id: 'art-1',
    question: '¿Quién pintó "La noche estrellada"?',
    options: ['Pablo Picasso', 'Vincent van Gogh', 'Claude Monet', 'Salvador Dalí'],
    correctAnswer: 'Vincent van Gogh',
    explanation: 'Vincent van Gogh pintó "La noche estrellada" en 1889 durante su estancia en el asilo de Saint-Rémy-de-Provence.'
  },
  {
    id: 'art-2',
    question: '¿Qué movimiento artístico fundó Pablo Picasso?',
    options: ['Surrealismo', 'Impresionismo', 'Cubismo', 'Expresionismo'],
    correctAnswer: 'Cubismo',
    explanation: 'Pablo Picasso, junto con Georges Braque, fundó el cubismo a principios del siglo XX.'
  },
  {
    id: 'art-3',
    question: '¿Dónde se encuentra el cuadro de "La última cena"?',
    options: ['Museo del Louvre', 'Galería Uffizi', 'Convento de Santa Maria delle Grazie', 'Museo del Prado'],
    correctAnswer: 'Convento de Santa Maria delle Grazie',
    explanation: '"La última cena" de Leonardo da Vinci se encuentra en el refectorio del Convento de Santa Maria delle Grazie en Milán, Italia.'
  },
  {
    id: 'art-4',
    question: '¿Qué artista cortó parte de su oreja?',
    options: ['Paul Gauguin', 'Vincent van Gogh', 'Henri de Toulouse-Lautrec', 'Édouard Manet'],
    correctAnswer: 'Vincent van Gogh',
    explanation: 'Vincent van Gogh se cortó parte de su oreja izquierda en diciembre de 1888 durante una crisis psicótica.'
  },
  {
    id: 'art-5',
    question: '¿Quién esculpió "El David"?',
    options: ['Donatello', 'Miguel Ángel', 'Bernini', 'Rodin'],
    correctAnswer: 'Miguel Ángel',
    explanation: 'Miguel Ángel esculpió "El David" entre 1501 y 1504. Es una de las esculturas más famosas del Renacimiento.'
  },
  {
    id: 'art-6',
    question: '¿Qué técnica pictórica usa agua como diluyente?',
    options: ['Óleo', 'Acrílico', 'Acuarela', 'Temple'],
    correctAnswer: 'Acuarela',
    explanation: 'La acuarela utiliza agua como diluyente de los pigmentos, creando efectos transparentes y luminosos.'
  },
  {
    id: 'art-7',
    question: '¿Quién pintó "El Guernica"?',
    options: ['Salvador Dalí', 'Pablo Picasso', 'Joan Miró', 'Henri Matisse'],
    correctAnswer: 'Pablo Picasso',
    explanation: 'Pablo Picasso pintó "El Guernica" en 1937 como protesta contra el bombardeo de Guernica durante la Guerra Civil Española.'
  },
  {
    id: 'art-8',
    question: '¿En qué museo se encuentra "Las Meninas" de Velázquez?',
    options: ['Museo del Prado', 'Museo del Louvre', 'National Gallery', 'Museo Reina Sofía'],
    correctAnswer: 'Museo del Prado',
    explanation: '"Las Meninas" de Diego Velázquez se encuentra en el Museo del Prado en Madrid, España.'
  },
  {
    id: 'art-9',
    question: '¿Qué artista es famoso por sus relojes derretidos?',
    options: ['René Magritte', 'Salvador Dalí', 'Max Ernst', 'Joan Miró'],
    correctAnswer: 'Salvador Dalí',
    explanation: 'Salvador Dalí pintó "La persistencia de la memoria" en 1931, famosa por sus icónicos relojes derretidos.'
  },
  {
    id: 'art-10',
    question: '¿Qué periodo artístico precedió al Renacimiento?',
    options: ['Barroco', 'Gótico', 'Neoclásico', 'Románico'],
    correctAnswer: 'Gótico',
    explanation: 'El periodo gótico (siglos XII-XV) precedió al Renacimiento, caracterizado por su arquitectura vertical y vidrieras.'
  },
  {
    id: 'art-11',
    question: '¿Quién pintó "El nacimiento de Venus"?',
    options: ['Rafael', 'Botticelli', 'Tiziano', 'Caravaggio'],
    correctAnswer: 'Botticelli',
    explanation: 'Sandro Botticelli pintó "El nacimiento de Venus" alrededor de 1485, una de las obras maestras del Renacimiento italiano.'
  },
  {
    id: 'art-12',
    question: '¿Qué movimiento artístico busca representar el mundo de los sueños?',
    options: ['Cubismo', 'Impresionismo', 'Surrealismo', 'Expresionismo'],
    correctAnswer: 'Surrealismo',
    explanation: 'El surrealismo, fundado por André Breton en 1924, busca explorar el mundo del inconsciente y los sueños.'
  }
];

// Exportar conjunto de preguntas por concurso
export const questionSets: QuestionSet[] = [
  {
    contestId: '1',
    category: 'General',
    filterQuestion: filterQuestionGeneral,
    questions: questionsGeneral
  },
  {
    contestId: '2',
    category: 'Historia',
    filterQuestion: filterQuestionHistory,
    questions: questionsHistory
  },
  {
    contestId: '3',
    category: 'Ciencia',
    filterQuestion: filterQuestionScience,
    questions: questionsScience
  },
  {
    contestId: '4',
    category: 'Deportes',
    filterQuestion: filterQuestionSports,
    questions: questionsSports
  },
  {
    contestId: '5',
    category: 'Arte',
    filterQuestion: filterQuestionArt,
    questions: questionsArt
  }
];

// Helper function para obtener preguntas por contestId
export const getQuestionsByContestId = (contestId: string): QuestionSet | undefined => {
  return questionSets.find(set => set.contestId === contestId);
};

// Helper function para obtener pregunta filtro por contestId
export const getFilterQuestion = (contestId: string): Question | undefined => {
  const set = getQuestionsByContestId(contestId);
  return set?.filterQuestion;
};

// Helper function para obtener preguntas del quiz
export const getQuizQuestions = (contestId: string, count?: number): Question[] => {
  const set = getQuestionsByContestId(contestId);
  if (!set) return [];
  
  const questions = set.questions;
  
  // Si se especifica un número, devolver ese número de preguntas aleatorias
  if (count && count < questions.length) {
    return shuffleArray([...questions]).slice(0, count);
  }
  
  // Devolver todas las preguntas mezcladas
  return shuffleArray([...questions]);
};

// Utility function para mezclar array (Fisher-Yates shuffle)
function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}
