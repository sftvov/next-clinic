export const services = [
  {
    id: 1,
    slug: 'priem-endokrinologa-pervichnyj',
    name: 'Прием (осмотр, консультация) врача-эндокринолога первичный',
    enName: 'Primary endocrinologist consultation',
    description: 'Первичная консультация эндокринолога: сбор анамнеза, осмотр, назначение обследований при нарушениях гормонального фона, сахарном диабете, заболеваниях щитовидной железы.',
    imagePrompt: 'thyroid gland, hormones, endocrine system, doctor and patient consultation'
  },
  {
    id: 2,
    slug: 'uzi-shhitovidnoj-zhelezy',
    name: 'УЗИ щитовидной железы и паращитовидных желез',
    enName: 'Thyroid and parathyroid ultrasound',
    description: 'Ультразвуковое исследование щитовидной и паращитовидных желез для диагностики узловых образований, тиреоидита, диффузных изменений.',
    imagePrompt: 'ultrasound neck, thyroid gland, sonography, medical diagnostic equipment'
  },
  {
    id: 3,
    slug: 'priem-oftalmologa',
    name: 'Прием (осмотр, консультация) врача-офтальмолога первичный',
    enName: 'Primary ophthalmologist consultation',
    description: 'Комплексная диагностика зрения: проверка остроты, подбор очков, измерение внутриглазного давления, осмотр глазного дна.',
    imagePrompt: 'eye examination, ophthalmologist, vision test, Snellen chart, eye care'
  },
  {
    id: 4,
    slug: 'detskij-oftalmolog',
    name: 'Детский прием офтальмолога (осмотр, консультация)',
    enName: 'Pediatric ophthalmologist consultation',
    description: 'Осмотр детского офтальмолога: проверка зрения у детей, диагностика косоглазия, амблиопии, спазма аккомодации, подбор очков.',
    imagePrompt: 'child eye exam, pediatric ophthalmology, kids vision test, strabismus'
  },
  {
    id: 5,
    slug: 'lechenie-blizorukosti',
    name: 'Диагностика и лечение близорукости (миопии)',
    enName: 'Myopia diagnosis and treatment',
    description: 'Комплексная программа диагностики и лечения близорукости у детей и взрослых (аппаратное лечение, подбор линз).',
    imagePrompt: 'myopia, nearsightedness, eye focus, glasses, vision correction'
  },
  {
    id: 6,
    slug: 'priem-hirurga',
    name: 'Прием (осмотр, консультация) врача-хирурга первичный',
    enName: 'Primary surgeon consultation',
    description: 'Консультация хирурга: осмотр, диагностика хирургических патологий, решение вопроса об операции, подготовка к вмешательству.',
    imagePrompt: 'surgery consultation, surgical instruments, scalpel, doctor and patient'
  },
  {
    id: 7,
    slug: 'udalenie-novoobrazovanij-kozhi',
    name: 'Удаление доброкачественных новообразований кожи',
    enName: 'Benign skin lesion removal',
    description: 'Хирургическое удаление папиллом, родинок, липом, атером, фибром с гистологическим исследованием.',
    imagePrompt: 'skin lesion removal, dermatology surgery, mole removal, skin care'
  },
  {
    id: 8,
    slug: 'priem-travmatologa-ortopeda',
    name: 'Первичный прием травматолога-ортопеда',
    enName: 'Primary traumatologist-orthopedist consultation',
    description: 'Осмотр, диагностика заболеваний опорно-двигательного аппарата, плоскостопия, сколиоза, артроза, последствий травм.',
    imagePrompt: 'orthopedics, bones, joints, trauma, musculoskeletal system'
  },
  {
    id: 9,
    slug: 'plazmaferez',
    name: 'Плазмаферез (терапевтический)',
    enName: 'Therapeutic plasmapheresis',
    description: 'Аппаратное очищение крови от токсинов, аутоиммунных комплексов. Применяется в неврологии, дерматологии, гинекологии, терапии.',
    imagePrompt: 'plasmapheresis, blood purification, plasma exchange, medical device'
  },
  {
    id: 10,
    slug: 'priem-pediatra',
    name: 'Педиатр (осмотр, консультация) первичный',
    enName: 'Primary pediatrician consultation',
    description: 'Профилактический и лечебный осмотр ребенка педиатром, оценка физического развития, назначение лечения.',
    imagePrompt: 'pediatrician, child health check, stethoscope, kids doctor'
  },
  {
    id: 11,
    slug: 'priem-neonatologa',
    name: 'Осмотр неонатолога (прием новорожденного)',
    enName: 'Neonatologist consultation for newborns',
    description: 'Осмотр новорожденного ребенка неонатологом на дому или в клинике. Оценка рефлексов, состояния пупочной ранки, кожи.',
    imagePrompt: 'newborn baby, neonatologist, infant health check, baby examination'
  },
  {
    id: 12,
    slug: 'priem-kardiologa',
    name: 'Прием (осмотр, консультация) врача-кардиолога',
    enName: 'Cardiologist consultation',
    description: 'Консультация кардиолога: диагностика и лечение заболеваний сердечно-сосудистой системы (гипертония, ИБС, аритмии).',
    imagePrompt: 'heart, cardiologist, stethoscope, ECG, cardiovascular health'
  },
  {
    id: 13,
    slug: 'ekg',
    name: 'Электрокардиография (ЭКГ) с расшифровкой',
    enName: 'Electrocardiography (ECG) with interpretation',
    description: 'Запись ЭКГ в 12 отведениях с расшифровкой и заключением врача-кардиолога или терапевта.',
    imagePrompt: 'electrocardiogram, ECG, heart rhythm, cardiac monitor, heart waves'
  },
  {
    id: 14,
    slug: 'holter-ekg',
    name: 'Холтеровское мониторирование ЭКГ',
    enName: 'Holter ECG monitoring',
    description: 'Суточное мониторирование ЭКГ для выявления скрытых нарушений ритма и ишемии миокарда.',
    imagePrompt: 'Holter monitor, 24-hour ECG, portable cardiac monitor, heart monitoring'
  },
  {
    id: 15,
    slug: 'priem-terapevta',
    name: 'Прием терапевта (осмотр, консультация) первичный',
    enName: 'Primary physician consultation',
    description: 'Первичная консультация терапевта: диагностика заболеваний внутренних органов, назначение обследований, выдача справок.',
    imagePrompt: 'general physician, medical consultation, stethoscope, doctor visit'
  },
  {
    id: 16,
    slug: 'priem-ginekologa',
    name: 'Прием (осмотр, консультация) врача-гинеколога',
    enName: 'Gynecologist consultation',
    description: 'Гинекологический осмотр, кольпоскопия, взятие мазков, диагностика и лечение заболеваний женской половой сферы.',
    imagePrompt: 'gynecology, women\'s health, pelvic exam, reproductive health'
  },
  {
    id: 17,
    slug: 'kolposkopiya',
    name: 'Кольпоскопия',
    enName: 'Colposcopy',
    description: 'Осмотр шейки матки под микроскопом для диагностики эрозии, дисплазии, предраковых состояний.',
    imagePrompt: 'colposcopy, cervix examination, gynecological procedure, colposcope'
  },
  {
    id: 18,
    slug: 'uzi-malogo-taza-ginekologiya',
    name: 'УЗИ органов малого таза (гинекологическое)',
    enName: 'Pelvic ultrasound (gynecological)',
    description: 'УЗИ матки, яичников, маточных труб для диагностики миомы, эндометриоза, кист, воспалительных процессов.',
    imagePrompt: 'pelvic ultrasound, gynecology, uterus, ovaries, diagnostic ultrasound'
  },
  {
    id: 19,
    slug: 'priem-akushera',
    name: 'Прием акушера (наблюдение беременности)',
    enName: 'Obstetrician consultation (pregnancy care)',
    description: 'Консультация акушера-гинеколога по ведению беременности, расчет срока, назначение скринингов.',
    imagePrompt: 'pregnancy care, obstetrician, prenatal checkup, ultrasound, maternity'
  },
  {
    id: 20,
    slug: 'priem-nevrologa',
    name: 'Прием (осмотр, консультация) врача-невролога',
    enName: 'Neurologist consultation',
    description: 'Консультация невролога: диагностика головных болей, головокружений, остеохондроза, невритов, нарушений памяти.',
    imagePrompt: 'neurology, brain, nervous system, headache, neurological exam'
  },
  {
    id: 21,
    slug: 'eeg',
    name: 'Электроэнцефалография (ЭЭГ)',
    enName: 'Electroencephalography (EEG)',
    description: 'Исследование биоэлектрической активности головного мозга, используется при эпилепсии, нарушениях сна, задержках развития.',
    imagePrompt: 'EEG, brain waves, electroencephalogram, neurology, brain activity'
  },
  {
    id: 22,
    slug: 'uzdg-bca',
    name: 'Дуплексное сканирование брахиоцефальных артерий (УЗДГ БЦА)',
    enName: 'Brachiocephalic artery duplex scan',
    description: 'Ультразвуковая диагностика сосудов шеи и головы для оценки кровотока, выявления стенозов, атеросклероза.',
    imagePrompt: 'doppler ultrasound, neck vessels, brachiocephalic arteries, blood flow'
  },
  {
    id: 23,
    slug: 'priem-dermatologa',
    name: 'Прием (осмотр, консультация) врача-дерматолога',
    enName: 'Dermatologist consultation',
    description: 'Диагностика и лечение кожных заболеваний: дерматиты, псориаз, экзема, грибковые инфекции, акне.',
    imagePrompt: 'dermatology, skin examination, dermatologist, skin health'
  },
  {
    id: 24,
    slug: 'dermatoskopiya',
    name: 'Дерматоскопия новообразований кожи',
    enName: 'Dermatoscopy of skin lesions',
    description: 'Исследование родинок и пигментных образований с помощью дерматоскопа для ранней диагностики меланомы.',
    imagePrompt: 'dermatoscopy, mole examination, melanoma screening, skin cancer detection'
  },
  {
    id: 25,
    slug: 'priem-kosmetologa',
    name: 'Прием врача-косметолога (консультация)',
    enName: 'Cosmetologist consultation',
    description: 'Консультация косметолога: оценка состояния кожи, разработка программы ухода, рекомендации по инъекционным методикам.',
    imagePrompt: 'cosmetology, skincare, facial treatment, beauty care, skin analysis'
  },
  {
    id: 26,
    slug: 'chistka-lica',
    name: 'Чистка лица (комбинированная)',
    enName: 'Facial cleansing (combined)',
    description: 'Комбинированная чистка лица (ручная + аппаратная) для глубокого очищения пор, удаления комедонов.',
    imagePrompt: 'facial cleansing, skin cleaning, comedone removal, dermatology treatment'
  },
  {
    id: 27,
    slug: 'biorevitalizaciya',
    name: 'Биоревитализация кожи лица',
    enName: 'Facial biorevitalization',
    description: 'Инъекционная процедура введения гиалуроновой кислоты для увлажнения, омоложения и улучшения тонуса кожи.',
    imagePrompt: 'biorevitalization, hyaluronic acid, injection therapy, skin rejuvenation'
  },
  {
    id: 28,
    slug: 'priem-urologa',
    name: 'Прием (осмотр, консультация) врача-уролога',
    enName: 'Urologist consultation',
    description: 'Консультация уролога: диагностика и лечение заболеваний мочеполовой системы у мужчин и женщин (цистит, простатит, МКБ).',
    imagePrompt: 'urology, urinary tract, kidney, bladder, prostate, men\'s health'
  },
  {
    id: 29,
    slug: 'uzi-mochevogo-puzyrya',
    name: 'УЗИ мочевого пузыря с определением остаточной мочи',
    enName: 'Bladder ultrasound with residual urine measurement',
    description: 'Ультразвуковая диагностика мочевого пузыря, оценка объема, выявление камней, опухолей, патологий стенок.',
    imagePrompt: 'bladder ultrasound, urinary system, urology, diagnostic ultrasound'
  },
  {
    id: 30,
    slug: 'priem-androloga',
    name: 'Прием (осмотр, консультация) врача-андролога',
    enName: 'Andrologist consultation',
    description: 'Консультация андролога: диагностика мужского бесплодия, эректильной дисфункции, гипогонадизма, возрастной андрогенодефицит.',
    imagePrompt: 'andrology, men\'s health, male infertility, reproductive health'
  },
  {
    id: 31,
    slug: 'priem-psihiatra',
    name: 'Прием (осмотр, консультация) врача-психиатра',
    enName: 'Psychiatrist consultation',
    description: 'Консультация психиатра: диагностика депрессий, тревожных расстройств, панических атак, нарушений сна, психозов.',
    imagePrompt: 'psychiatry, mental health, brain, psychotherapy, psychological care'
  },
  {
    id: 32,
    slug: 'priem-psihoterapevta',
    name: 'Прием (осмотр, консультация) врача-психотерапевта',
    enName: 'Psychotherapist consultation',
    description: 'Консультация психотерапевта: терапия неврозов, фобий, зависимостей, психосоматических расстройств, семейная терапия.',
    imagePrompt: 'psychotherapy, counseling, mental health, talk therapy, healing'
  },
  {
    id: 33,
    slug: 'test-smol',
    name: 'Тест СМОЛ (стандартизированный многофакторный опросник личности)',
    enName: 'SMOL personality test',
    description: 'Психологическое тестирование личности для диагностики акцентуаций, депрессии, тревожности.',
    imagePrompt: 'psychological testing, personality assessment, mental health evaluation, questionnaire'
  },
  {
    id: 34,
    slug: 'priem-gastroenterologa',
    name: 'Прием (осмотр, консультация) врача-гастроэнтеролога',
    enName: 'Gastroenterologist consultation',
    description: 'Консультация гастроэнтеролога: диагностика и лечение гастрита, язвы, панкреатита, холецистита, СРК.',
    imagePrompt: 'gastroenterology, stomach, digestion, intestine, gastrointestinal health'
  },
  {
    id: 35,
    slug: 'fgds',
    name: 'Эзофагогастродуоденоскопия (ЭГДС/ФГДС)',
    enName: 'Esophagogastroduodenoscopy (EGD)',
    description: 'Осмотр пищевода, желудка, 12-перстной кишки эндоскопом для диагностики гастрита, язвы, рефлюкса, полипов.',
    imagePrompt: 'endoscopy, EGD, stomach examination, gastroenterology, esophagoscopy'
  },
  {
    id: 36,
    slug: 'priem-revmatologa',
    name: 'Прием (осмотр, консультация) врача-ревматолога',
    enName: 'Rheumatologist consultation',
    description: 'Консультация ревматолога: диагностика аутоиммунных заболеваний, артритов, артрозов, системной красной волчанки.',
    imagePrompt: 'rheumatology, arthritis, autoimmune disease, joints, inflammation'
  },
  {
    id: 37,
    slug: 'priem-pulmonologa',
    name: 'Прием (осмотр, консультация) врача-пульмонолога',
    enName: 'Pulmonologist consultation',
    description: 'Консультация пульмонолога: диагностика заболеваний дыхательной системы (бронхит, пневмония, астма, ХОБЛ).',
    imagePrompt: 'pulmonology, lungs, respiratory system, breathing, asthma treatment'
  },
  {
    id: 38,
    slug: 'spirografiya',
    name: 'Спирография (исследование функции внешнего дыхания)',
    enName: 'Spirometry (lung function test)',
    description: 'Оценка функции дыхания для диагностики бронхиальной астмы, ХОБЛ, контроля лечения.',
    imagePrompt: 'spirometry, lung function test, breathing test, respiratory diagnosis'
  },
  {
    id: 39,
    slug: 'priem-allergologa-immunologa',
    name: 'Прием (осмотр, консультация) аллерголога-иммунолога',
    enName: 'Allergologist-immunologist consultation',
    description: 'Консультация аллерголога: диагностика аллергий, подбор лечения, иммунокоррекция, проведение аллергопроб.',
    imagePrompt: 'allergology, immunology, allergy testing, immune system, treatment'
  },
  {
    id: 40,
    slug: 'allergoproby',
    name: 'Проведение кожных аллергопроб (скарификационных)',
    enName: 'Skin allergy testing',
    description: 'Кожные пробы для выявления аллергенов (бытовые, эпидермальные, пыльцевые, пищевые).',
    imagePrompt: 'allergy skin test, allergen testing, skin prick test, immunology'
  },
  {
    id: 41,
    slug: 'priem-onkologa',
    name: 'Прием (осмотр, консультация) врача-онколога',
    enName: 'Oncologist consultation',
    description: 'Консультация онколога: диагностика онкологических заболеваний, подбор лечения, наблюдение после терапии.',
    imagePrompt: 'oncology, cancer care, tumor, diagnosis, medical treatment'
  },
  {
    id: 42,
    slug: 'biopsiya-pod-uzi',
    name: 'Пункционная биопсия под контролем УЗИ',
    enName: 'Ultrasound-guided biopsy',
    description: 'Забор биологического материала (щитовидная железа, молочная железа, печень, лимфоузлы) для гистологии.',
    imagePrompt: 'ultrasound biopsy, needle biopsy, tissue sampling, histology'
  },
  {
    id: 43,
    slug: 'konsultaciya-dietologa',
    name: 'Консультация диетолога (индивидуальный план питания)',
    enName: 'Dietitian consultation (individual nutrition plan)',
    description: 'Составление индивидуального плана питания на основе анализов и целей: снижение веса, набор массы, коррекция состояний.',
    imagePrompt: 'dietitian, nutrition plan, healthy eating, vegetables, balanced diet'
  },
  {
    id: 44,
    slug: 'priem-dermatovenerologa',
    name: 'Прием (осмотр, консультация) дерматовенеролога',
    enName: 'Dermatovenerologist consultation',
    description: 'Консультация дерматовенеролога: диагностика и лечение кожных заболеваний, ИППП, сифилиса, гонореи.',
    imagePrompt: 'dermatovenerology, skin diseases, venereology, sexual health'
  },
  {
    id: 45,
    slug: 'proverka-zreniya',
    name: 'Проверка остроты зрения (скиаскопия, авторефрактометрия)',
    enName: 'Vision acuity test (skiascopy, autorefractometry)',
    description: 'Диагностика остроты зрения для подбора очков и контактных линз для взрослых и детей.',
    imagePrompt: 'vision test, eye exam, autorefractometer, glasses prescription'
  },
  {
    id: 46,
    slug: 'vakcinaciya',
    name: 'Вакцинация (проведение прививок) взрослым и детям',
    enName: 'Vaccination for adults and children',
    description: 'Консультация и проведение вакцинации против гриппа, пневмококка, гепатита, клещевого энцефалита и др. под контролем врача.',
    imagePrompt: 'vaccination, vaccine, immunization, syringe, preventive care'
  },
];