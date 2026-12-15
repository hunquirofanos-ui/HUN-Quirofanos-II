export type M4TransferStatus =
  | 'Sí'
  | 'No'
  | 'A criterio del cirujano'
  | 'Sí, cuando esté previsto'
  | 'Sí, en esas cirugías'
  | 'Sí, en estapedectomía'
  | 'Según cirugía'
  | 'Los lleva Enfermería'
  | '-';

export interface OrlEquipmentItem {
  id: string;
  itemNumber: number;
  name: string;
  nameEu?: string;
  originalPhoto: string;
  secondaryPhoto?: string;
  secondaryPhotoLabel?: string;
  secondaryPhotoCaption?: string;
  secondaryPhotoCaptionEu?: string;
  badge: string;
  location: string;
  transferM4: M4TransferStatus;
  transferM4Detail?: string;
  isPending?: boolean;
  mainFunction: string;
  mainFunctionEu?: string;
  orlApplications: string[];
  orlApplicationsEu?: string[];
  celadorDuties: string[];
  celadorDutiesEu?: string[];
  precautionsAndWarnings: string[];
  precautionsAndWarningsEu?: string[];
}

export interface OrlSummaryTableRow {
  id: string;
  equipmentName: string;
  functionDesc: string;
  transferAndFoldingProtocol: string;
  handlingPrecautions: string;
  associatedAccessories: string;
  transferM4: string;
  transferM4Tone: 'yes' | 'no' | 'conditional' | 'nursing' | 'pending';
}

export interface OrlPositionGuide {
  id: string;
  title: string;
  titleEu?: string;
  subtitle?: string;
  points: string[];
  criticalAlert?: string;
}

export interface OrlPositionImage {
  src: string;
  secondarySrc?: string;
  badgeLabel?: string;
  title: string;
  caption: string;
}

export const ORL_PANORAMIC_PHOTO = 'assets/q2_orl_v3/obj_15.jpg';
export const ORL_CLEAN_PANORAMIC_PHOTO = 'assets/q2_orl_v3/obj_110.jpg';
export const ORL_GUIDE_PDF = 'assets/aistudio/Guia_aparataje_ORL_HUN_actualizada_traslado_M4_13ceeb6c.pdf';

export const ORL_DOC_META = {
  titleEs: 'Guía Resumida de Aparataje y Protocolos de ORL',
  titleEu: 'ORLeko Tresneriaren eta Protokoloen Gida Laburtua',
  versionEs: 'Versión reorganizada · 5 de noviembre de 2026',
  versionEu: 'Bertsio berrantolatua · 2026ko azaroaren 5a',
  objectiveEs:
    'Documento práctico de identificación y apoyo logístico del aparataje utilizado en el entorno de Otorrinolaringología (ORL). Describe las tareas del celador relacionadas con el traslado, ubicación, disposición espacial y comprobación externa de los equipos. No sustituye las instrucciones de uso del fabricante ni las indicaciones de Enfermería, Anestesia o Electromedicina.',
  objectiveEu:
    'Otorrinolaringologia (ORL) ingurunean erabiltzen den tresneria identifikatzeko eta laguntza logistikoa emateko dokumentu praktikoa. Zeladorearen zereginak deskribatzen ditu: lekualdatzea, kokapena, espazio-antolaketa eta kanpo-egiaztapena. Ez ditu fabrikatzailearen jarraibideak edo Erizaintza, Anestesia zein Elektromedizinako aginduak ordezkatzen.',
  schedulingTitleEs: '1. Organización y Preparación según la Programación Quirúrgica',
  schedulingTitleEu: '1. Antolaketa eta Prestaketa Programazio Kirurgikoaren Arabera',
  schedulingIntroEs:
    'La programación quirúrgica debe estar disponible para celadores y TCAEs con antelación. Su revisión permite anticipar el tipo de intervención, preparar el quirófano y determinar qué equipos, sillones y accesorios será necesario disponer o trasladar. Las indicaciones concretas se confirmarán con Enfermería de ORL cuando haya cambios o excepciones.',
  schedulingIntroEu:
    'Programazio kirurgikoa aldez aurretik eskuragarri egon behar da zeladore eta EOTentzat, ebakuntza mota aurreikusteko eta behar diren ekipoak, besaulkiak eta osagarriak prestatzeko.',
  schedulingPointsEs: [
    'La programación quirúrgica debe facilitarse con antelación a celadores y TCAEs para organizar la preparación del quirófano y del material específico.',
    'Antes de cada jornada, revisar el cirujano y la intervención previstos, el tipo de sillón, los accesorios de mesa necesarios y el tipo de láser indicado.'
  ],
  schedulingPointsEu: [
    'Programazio kirurgikoa aldez aurretik eman behar zaie zeladore eta EOTei ebakigela eta material espezifikoa antolatzeko.',
    'Jardunaldi bakoitzaren aurretik, aurreikusitako zirujaua eta ebakuntza, besaulki mota, mahaiko osagarriak eta adierazitako laser mota berrikusi.'
  ]
};

export const ORL_EQUIPMENT_LIST: OrlEquipmentItem[] = [
  {
    id: 'zeiss-microscope',
    itemNumber: 1,
    name: 'Microscopio Quirúrgico ZEISS',
    nameEu: 'ZEISS Mikroskopio Kirurgikoa',
    originalPhoto: 'assets/q2_orl_v3/obj_25.jpg',
    badge: 'Microcirugía Otológica & Laringe',
    location: 'Quirófano 2 (ORL · BQG 2)',
    transferM4: 'Sí',
    transferM4Detail: 'Sí (Foto 2.1)',
    mainFunction:
      'Equipo óptico montado sobre soporte móvil, utilizado para proporcionar magnificación e iluminación del campo quirúrgico en procedimientos que requieren visión ampliada.',
    mainFunctionEu:
      'Euskarri mugikor baten gaineko ekipo optikoa, handipen optikoa eta argiztapena emateko ikuspen handitua behar duten prozeduretan.',
    orlApplications: [
      'Microcirugía otológica: timpanoplastias, mastoidectomías, estapedectomías y osiculoplastias.',
      'Microcirugía laríngea con laringoscopio de suspensión (cuerdas vocales, pólipos, nódulos).',
      'Cirugía del nervio facial e implantes cocleares.'
    ],
    orlApplicationsEu: [
      'Belarriko mikrokirurgia: timpanoplastiak, mastoidektomiak, estapedektomiak.',
      'Laringeko mikrokirurgia esekiduran (ahots-kordak, polipoak).',
      'Aurpegiko nerbioaren kirurgia eta inplante koklearrak.'
    ],
    celadorDuties: [
      '1. Traslado siempre entre DOS PERSONAS. Coordinar los movimientos antes de iniciar el desplazamiento.',
      '2. Antes de atravesar puertas, el brazo superior debe quedar completamente plegado en la posición de transporte para reducir la altura y evitar golpes.',
      '3. Para realizar el plegado, el equipo debe estar conectado a la corriente y la maniobra se realiza mediante el panel de control del microscopio.',
      '4. Una vez plegado, comprobar visualmente que el brazo queda recogido y estable; recoger los cables para evitar enganches.',
      '5. Durante el traslado, avanzar despacio, vigilar el paso por puertas y esquinas y evitar golpes, tirones o movimientos bruscos.',
      '6. No forzar manualmente articulaciones ni accionar controles cuya función no se conozca. Si el panel no responde o el brazo no se pliega, detener la maniobra y avisar a Enfermería / Electromedicina.'
    ],
    celadorDutiesEu: [
      '1. Garraioa beti BI PERTSONEN ARTEAN. Mugimenduak koordinatu abiatu aurretik.',
      '2. Ateak zeharkatu aurretik, goiko besoak erabat tolestuta egon behar du garraio-posizioan.',
      '3. Tolesteko, ekipoak korrontera konektatuta egon behar du eta mikroskopioaren aginte-panelaren bidez egiten da.',
      '4. Behin tolestuta, besoa jasota eta egonkor dagoela egiaztatu eta kableak bildu.',
      '5. Garraioan astiro joan, ateak eta kantoiak zaindu, kolpeak eta tirakadak saihestuz.',
      '6. Ez behartu artikulazioak; panelak erantzuten ez badu, Erizaintza / Elektromedizinari abisatu.'
    ],
    precautionsAndWarnings: [
      'No forzar manualmente articulaciones ni accionar controles cuya función no se conozca.',
      'Si el panel no responde o el brazo no se pliega, detener la maniobra y avisar a Enfermería / Electromedicina.',
      'No tocar bajo ningún concepto las lentes ópticas y bloquear frenos tras su ubicación.'
    ],
    precautionsAndWarningsEu: [
      'Ez behartu eskuz artikulazioak eta ez erabili ezagutzen ez diren aginteak.',
      'Panelak erantzuten ez badu edo besoa tolesten ez bada, gelditu eta abisatu Erizaintza / Elektromedizinari.',
      'Inoiz ez ukitu leiar optikoak.'
    ]
  },
  {
    id: 'karl-storz-tower',
    itemNumber: 2,
    name: 'Torre de Vídeo-Endoscopia KARL STORZ',
    nameEu: 'KARL STORZ Bideo-Endoskopia Dorrea',
    originalPhoto: 'assets/q2_orl_v3/obj_28.jpg',
    secondaryPhoto: 'assets/q2_orl_v3/obj_35.jpg',
    secondaryPhotoLabel: 'Mesa soporte / Peso',
    secondaryPhotoCaption:
      'Mesa soporte o peso metálico en la zona superior de la torre KARL STORZ (Foto 2.5). Hace de contrapeso cuando se despliega el brazo articulado que sujeta el abrebocas.',
    secondaryPhotoCaptionEu:
      'KARL STORZ dorrearen goialdean dagoen laguntza-pieza / pisu metalikoa: aho-irekigailuaren besoa zabaltzean kontrapisua egiten du.',
    badge: 'CENS & Rinología Endoscópica',
    location: 'Quirófano 2 (ORL · Zona Podal)',
    transferM4: 'No',
    transferM4Detail: 'No se traslada a M4',
    mainFunction:
      'Carro con monitor y módulos de vídeo-endoscopia para visualización de imágenes durante exploraciones y procedimientos de ORL. Incluye una pieza metálica / bandeja superior de apoyo (contrapeso del brazo articulado del abrebocas).',
    mainFunctionEu:
      'ORLko miaketa eta prozeduretan irudiak ikusteko monitorea eta bideo-endoskopia moduluak dituen orga. Goialdean laguntza-pieza metalikoa darama.',
    orlApplications: [
      'Cirugía Endoscópica Nasosinusal (CENS): sinusitis crónica, poliposis nasosinusal.',
      'Dacricistorrinostomías endoscópicas y abordajes de base de cráneo.',
      'Procedimientos de laringe/faringe que requieren brazo articulado de abrebocas con contrapeso.'
    ],
    orlApplicationsEu: [
      'Sudur-sinusetako kirurgia endoskopikoa (CENS): sinusitisa, poliposia.',
      'Dakriozistorrinostomia endoskopikoak eta garezurreko oinarria.',
      'Aho-irekigailuaren beso artikulatua behar duten prozedurak.'
    ],
    celadorDuties: [
      'Trasladar con cuidado, comprobando que los elementos estén colocados de forma estable.',
      'Posicionar la torre de endoscopia en la zona podal (pies del paciente) o contralateral al cirujano según indicación.',
      'Evitar tirones, atrapamientos o tensiones en cables y conexiones.',
      'Devolver el conjunto a su ubicación habitual manteniendo la pieza metálica / peso asociada al conjunto de la torre de ORL.'
    ],
    celadorDutiesEu: [
      'Kontuz eraman, elementu guztiak egonkor daudela egiaztatuz.',
      'Endoskopia-dorrea zona podalean (oinetan) edo zirujauaren aurkako aldean kokatu.',
      'Kableetan eta konexioetan tirakadak eta harrapaketak saihestu.',
      'Ohiko tokira itzultzean, pieza metalikoa beti dorreari lotuta mantendu.'
    ],
    precautionsAndWarnings: [
      'No desconectar, reconectar ni modificar configuraciones técnicas por iniciativa propia.',
      'No modificar el montaje ni utilizar la pieza metálica/bandeja superior de forma distinta a la indicada por el personal responsable.',
      'No colocar la pieza metálica directamente sobre el paciente (se coloca encima de una mesa metálica situada encima del pecho con un almohadillado).'
    ],
    precautionsAndWarningsEu: [
      'Ez deskonektatu, birkonektatu edo konfigurazio teknikoak aldatu zure kabuz.',
      'Ez erabili goiko pieza metalikoa adierazitakoaz bestelako moduan.',
      'Ez jarri pieza metalikoa zuzenean pazientearen gainean.'
    ]
  },
  {
    id: 'medtronic-ipc',
    itemNumber: 3,
    name: 'Consola MEDTRONIC IPC',
    nameEu: 'MEDTRONIC IPC Kontsola',
    originalPhoto: 'assets/q2_orl_v3/obj_31.jpg',
    badge: 'Instrumental Motorizado · Revisar M4',
    location: 'Quirófano 2 (Soporte vertical rodable)',
    transferM4: 'Sí',
    transferM4Detail: 'Tabla: Sí (Foto 2.3) · Nota M4: M4 dispone de otra consola',
    mainFunction:
      'Consola de control para instrumental motorizado compatible (fresas de alta velocidad y microdebrider). Puede emplearse con distintos accesorios según la configuración clínica.',
    mainFunctionEu:
      'Tresneria motordun bateragarrirako kontrol-kontsola. Konfigurazio klinikoaren arabera hainbat osagarrirekin erabil daiteke.',
    orlApplications: [
      'Mastoidectomía con fresado óseo en cirugía otológica.',
      'Microdebrider en Cirugía Endoscópica Nasosinusal (CENS).',
      'Nota Quirófano Maternal (M4): confirmar con Enfermería si existe excepción, ya que en M4 se dispone de otra consola.'
    ],
    orlApplicationsEu: [
      'Mastoidektomia hezur-fresaketarekin belarri-kirurgian.',
      'Mikrodebriderra CENS kirurgian.',
      'Maternal Ebakigela (M4) oharra: Erizaintzarekin baieztatu salbuespenik dagoen (M4an beste kontsola bat dago).'
    ],
    celadorDuties: [
      'Antes de solicitar un traslado, consultar la programación quirúrgica y confirmar con Enfermería si existe alguna excepción que requiera otra consola.',
      'Trasladar sujetando con firmeza el mástil vertical rodable a velocidad controlada.',
      'Acercar y situar el pedal de control conforme a la indicación del equipo quirúrgico.',
      'Tener presente la nota del protocolo sobre Maternal (M4): confirmar siempre con Enfermería antes de moverla.'
    ],
    celadorDutiesEu: [
      'Lekualdaketa eskatu aurretik, programazio kirurgikoa kontsultatu eta Erizaintzarekin baieztatu beste kontsola bat behar den.',
      'Zutoina tinko helduta eraman abiadura kontrolatuan.',
      'Maternalera (M4) eraman aurretik Erizaintzarekin egiaztatu.'
    ],
    precautionsAndWarnings: [
      'No manipular parámetros, conexiones clínicas ni configuraciones. Comunicar cualquier anomalía al personal responsable.',
      'Nota de la Tabla Resumen: no se traslada al Quirófano Maternal por disponer de otra en el M4 (confirmar excepciones con Enfermería).',
      'Centro de gravedad elevado en el pie rodable: evitar movimientos bruscos.'
    ],
    precautionsAndWarningsEu: [
      'Ez manipulatu parametroak, konexio klinikoak edo konfigurazioak.',
      'Edozein anomalia arduradunari jakinarazi.',
      'Grabitate-zentro altua: saihestu mugimendu zakarrak.'
    ]
  },
  {
    id: 'sillon-clinico',
    itemNumber: 4,
    name: 'Sillón Clínico Regulable (dentro del Q2)',
    nameEu: 'Besaulki Kliniko Erregulagarria (Q2 barruan)',
    originalPhoto: 'assets/q2_orl_v3/obj_32.jpg',
    badge: 'Dentro del Q2 · Uso Clínico',
    location: 'Dentro del Quirófano 2 (ORL)',
    transferM4: 'A criterio del cirujano',
    transferM4Detail: 'A criterio del cirujano (Foto 2.4)',
    mainFunction:
      'Sillón con apoyos y elementos de regulación para uso clínico ubicado dentro del Quirófano 2.',
    mainFunctionEu:
      'Q2 barruan dagoen erabilera klinikorako euskarri eta erregulazio-elementuak dituen besaulkia.',
    orlApplications: [
      'Exploración y procedimientos de ORL realizados en sedestación o posición clínica regulada.',
      'Traslado al M4 únicamente a criterio del cirujano (Foto 2.4).'
    ],
    orlApplicationsEu: [
      'Eserita edo posizio kliniko erregulatuan egiten diren ORL prozedurak.',
      'M4ra lekualdatzea zirujauaren irizpidearen arabera.'
    ],
    celadorDuties: [
      'Colaborar en su traslado y colocación evitando golpes contra marcos de puertas o paredes.',
      'Comprobar que queda estable y correctamente ubicado antes de su uso.',
      'Trasladar a M4 solo si lo indica el cirujano conforme a la programación.'
    ],
    celadorDutiesEu: [
      'Lekualdatzean eta kokatzean lagundu kolpeak saihestuz.',
      'Egonkor eta behar bezala kokatuta geratzen dela egiaztatu.'
    ],
    precautionsAndWarnings: [
      'No modificar ajustes o posiciones clínicas sin indicación del personal sanitario.',
      'Comprobar que queda estable y correctamente ubicado.'
    ],
    precautionsAndWarningsEu: [
      'Ez aldatu doikuntzarik edo posizio klinikorik osasun-langileen agindurik gabe.',
      'Egonkor eta behar bezala kokatuta dagoela egiaztatu.'
    ]
  },
  {
    id: 'peso-metalico',
    itemNumber: 5,
    name: 'Mesa Soporte o Peso para Laringoscopio Rígido y FK (Abrebocas) + Llave',
    nameEu: 'Laringoskopio Zurrun eta FK-rako (Aho-irekigailua) Euskarri Mahaia / Pisua + Giltza',
    originalPhoto: 'assets/q2_orl_v3/obj_35.jpg',
    badge: 'Laringoscopio Rígido & FK + Llave',
    location: 'Zona superior de la Torre KARL STORZ (Q2)',
    transferM4: 'No',
    transferM4Detail: 'Asociado a la Torre KARL STORZ (Q2)',
    mainFunction:
      'Elemento metálico fotografiado en la zona superior de la torre KARL STORZ. Su función es hacer de contrapeso cuando se despliega el brazo articulado que sujeta el abrebocas (laringoscopio rígido y FK + llave).',
    mainFunctionEu:
      'KARL STORZ dorrearen goialdean kokatutako elementu metalikoa. Aho-irekigailua (laringoskopio zurruna eta FK + giltza) eusten duen beso artikulatua zabaltzean kontrapisua egitea da bere funtzioa.',
    orlApplications: [
      'Microcirugía laríngea y procedimientos con laringoscopio rígido o abrebocas FK + llave.',
      'Soporte estable del brazo articulado sin transmitir presión al tórax del paciente.'
    ],
    orlApplicationsEu: [
      'Laringeko mikrokirurgia eta laringoskopio zurruna edo FK aho-irekigailua behar duten prozedurak.',
      'Beso artikulatuaren euskarri egonkorra pazientearen bularrean presiorik eragin gabe.'
    ],
    celadorDuties: [
      'Localizarlo siempre en la zona superior de la torre KARL STORZ y mantenerlo asociado al conjunto.',
      'Colocarlo encima de una mesa metálica situada encima del pecho del paciente CON UN ALMOHADILLADO (bajo indicación del personal responsable).',
      'Al finalizar, limpiar y devolver el peso junto con su llave a su ubicación habitual en la parte superior de la torre.'
    ],
    celadorDutiesEu: [
      'Beti KARL STORZ dorrearen goialdean kokatua egon behar du.',
      'Pazientearen bularraren gainean kokatutako mahai metalikoaren gainean jarri BIGUNGARRI BATEKIN.',
      'Amaitzean garbitu eta ohiko tokira itzuli giltzarekin batera.'
    ],
    precautionsAndWarnings: [
      'SE COLOCA ENCIMA DE UNA MESA METÁLICA SITUADA ENCIMA DEL PECHO DEL PACIENTE CON UN ALMOHADILLADO. NO COLOCARLO DIRECTAMENTE SOBRE EL PACIENTE.',
      'No modificar el montaje ni utilizar la pieza metálica / bandeja superior de forma distinta a la indicada por el personal responsable.',
      'Elemento pesado: sujetar firmemente junto con su llave para evitar caídas.'
    ],
    precautionsAndWarningsEu: [
      'PAZIENTEAREN BULARRAREN GAINEKO MAHAI METALIKOAREN GAINEAN JARTZEN DA BIGUNGARRI BATEKIN. INOIZ EZ JARRI ZUZENEAN PAZIENTEAREN GAINEAN.',
      'Ez aldatu muntaia eta ez erabili adierazitakoaz bestelako moduan.'
    ]
  },
  {
    id: 'neurosign-v4',
    itemNumber: 6,
    name: 'Monitor de Nervio Facial Intraoperatorio NEUROSIGN V4',
    nameEu: 'NEUROSIGN V4 Barne-Ebakuntzako Aurpegiko Nerbio Monitorea',
    originalPhoto: 'assets/q2_orl_v3/obj_36.jpg',
    badge: 'Estimulador Facial · M4 Otología',
    location: 'Quirófano 2 (ORL)',
    transferM4: 'Sí, en esas cirugías',
    transferM4Detail: 'Sí en implante coclear, mastoidectomía y timpanoplastia (Foto 2.6)',
    mainFunction:
      'Sistema de monitorización utilizado en determinados procedimientos para registrar respuestas neuromusculares (estimulador facial en cirugía otológica y cervical).',
    mainFunctionEu:
      'Prozedura jakin batzuetan erantzun neuromuskularrak erregistratzeko monitorizazio-sistema (aurpegiko estimulatzailea).',
    orlApplications: [
      'Implante coclear, mastoidectomía y timpanoplastia (incluyendo traslados al Quirófano Maternal M4).',
      'Parotidectomías y cirugía cervical con preservación del nervio facial (VII).'
    ],
    orlApplicationsEu: [
      'Inplante koklearra, mastoidektomia eta timpanoplastia (M4ra lekualdatzeak barne).',
      'Parotidektomiak eta aurpegiko nerbioaren kirurgia.'
    ],
    celadorDuties: [
      'Conocer su ubicación y colaborar en el traslado al quirófano o a Maternal (M4) en cirugías de implante coclear, mastoidectomía y timpanoplastia.',
      'Situar el monitor en zona visible para el equipo quirúrgico sin invadir el corredor estéril.',
      'Evitar tensiones o atrapamientos con los cables de los electrodos durante los movimientos de la mesa.'
    ],
    celadorDutiesEu: [
      'Bere kokapena ezagutu eta ebakigelara edo M4ra garraiatzen lagundu inplante koklear, mastoidektomia eta timpanoplastietan.',
      'Elektrodoen kableetan tirakadak saihestu.'
    ],
    precautionsAndWarnings: [
      'No manipular electrodos, parámetros ni conexiones clínicas.',
      'Comunicar cualquier incidente o desconexión accidental de inmediato al personal responsable.'
    ],
    precautionsAndWarningsEu: [
      'Ez manipulatu elektrodoak, parametroak edo konexio klinikoak.',
      'Edozein deskonexio berehala jakinarazi.'
    ]
  },
  {
    id: 'silla-trabajo-pedales',
    itemNumber: 7,
    name: 'Silla de Trabajo Regulable con Ruedas y Pedales Enchufable (Almacén 3)',
    nameEu: 'Gurpildun eta Pedaldun Lan Eserleku Erregulagarri Entxufagarria (3. Biltegia)',
    originalPhoto: 'assets/q2_orl_v3/obj_49.jpg',
    badge: 'Almacén 3 · Enchufar / Desenchufar',
    location: 'Almacén 3 / Quirófano 2',
    transferM4: 'A criterio del cirujano',
    transferM4Detail: 'A criterio del cirujano (Foto 2.7)',
    mainFunction:
      'Silla regulable utilizada por el personal durante determinados procedimientos (microcirugía y cirugías de la Drª Uzcanga). Ubicada habitualmente en Almacén 3.',
    mainFunctionEu:
      'Prozedura jakinetan langileek erabiltzen duten lan-aulki erregulagarria (3. biltegian gordeta).',
    orlApplications: [
      'Microcirugía otológica y laríngea prolongada.',
      'Requerida junto con «Cuernos» en intervenciones de la Drª Uzcanga.',
      'Traslado al M4 a criterio del cirujano (Foto 2.7).'
    ],
    orlApplicationsEu: [
      'Belarriko eta laringeko mikrokirurgia luzea.',
      'Uzcanga doktorearen ebakuntzetan beharrezkoa.'
    ],
    celadorDuties: [
      'INSTRUCCIÓN DE CARGA OBLIGATORIA: Al sacarla del almacén (Almacén 3) para utilizarla, DESENCHUFARLA.',
      'Acercarla al puesto quirúrgico indicado y verificar la estabilidad.',
      'Dejar el cable recogido y situado de forma que no genere tropiezos.',
      'Al devolverla al almacén tras su uso, VOLVER A ENCHUFARLA.'
    ],
    celadorDutiesEu: [
      'KARGA JARRAIBIDEA: Biltegitik (3. biltegia) ateratzean erabiltzeko, DESENTXUFATU.',
      'Lanpostura hurbildu eta kablea bildu behaztoparik ez sortzeko.',
      'Biltegira itzultzean, BERRIRO ENTXUFATU.'
    ],
    precautionsAndWarnings: [
      '¡REGLA ESENCIAL!: Al sacarla del almacén -> DESENCHUFARLA. Al devolverla al almacén -> VOLVER A ENCHUFARLA.',
      'Dejar el cable recogido y situado de forma que no genere tropiezos.'
    ],
    precautionsAndWarningsEu: [
      'FUNTSEZKO ARAUA!: Biltegitik ateratzean -> DESENTXUFATU. Biltegira itzultzean -> BERRIRO ENTXUFATU.',
      'Kablea bilduta utzi behaztoparik ez sortzeko.'
    ]
  },
  {
    id: 'laser-deka-smartxide',
    itemNumber: 8,
    name: 'Láser CO₂ DEKA SmartXide² y Maletín «LÁSER»',
    nameEu: 'DEKA SmartXide² CO₂ Laserra eta «LÁSER» Maletatxoa',
    originalPhoto: 'assets/q2_orl_v3/obj_50.jpg',
    badge: 'Láser CO₂ vs Láser BLUE (Consulta)',
    location: 'Quirófano 2 / Almacén técnico',
    transferM4: 'No',
    transferM4Detail: 'No se traslada a M4',
    mainFunction:
      'Plataforma láser CO₂ DEKA SmartXide² para determinados procedimientos quirúrgicos de ORL. Debe distinguirse del láser BLUE, un equipo pequeño que llevan los propios otorrinolaringólogos desde la consulta de procedimientos de ORL.',
    mainFunctionEu:
      'ORLko prozedura kirurgikoetarako DEKA SmartXide² CO₂ laser plataforma. Kontsultatik otorrinoek ekartzen duten LÁSER BLUE txikitik bereizi behar da.',
    orlApplications: [
      'Microcirugía laríngea con láser CO₂ (cordectomías, lesiones glóticas, estenosis).',
      'Diferenciación clave: si en la programación figura «LÁSER BLUE», NO acercar el láser CO₂ del quirófano (se encuentra en la consulta de procedimientos de ORL).'
    ],
    orlApplicationsEu: [
      'CO₂ laserrarekin egindako laringeko mikrokirurgia.',
      'Programazioan «LÁSER BLUE» agertzen bada, EZ hurbildu CO₂ laserra (ORL kontsultan dago).'
    ],
    celadorDuties: [
      'Verificar la programación quirúrgica: si figura «LÁSER BLUE», NO acercar el láser CO₂ del quirófano (está en la consulta de procedimientos de ORL).',
      'Trasladar el láser CO₂ DEKA SIEMPRE junto con el maletín metálico identificado con la inscripción «LÁSER».',
      'Comprobar que torre y maletín permanecen juntos tanto en el traslado como en el almacenamiento.',
      'Avanzar despacio protegiendo el brazo articulado y respetar las normas de seguridad láser.'
    ],
    celadorDutiesEu: [
      'Programazioa egiaztatu: «LÁSER BLUE» bada, EZ hurbildu CO₂ laserra.',
      'DEKA CO₂ laserra BETI «LÁSER» inskripzioa duen maletatxo metalikoarekin eraman.',
      'Dorrea eta maleta elkarrekin mantentzen direla ziurtatu bai garraioan bai biltegian.'
    ],
    precautionsAndWarnings: [
      'Si en la programación figura «LÁSER BLUE», no acercar el láser CO₂ del quirófano, ya que se encuentra en la consulta de procedimientos de ORL.',
      'Respetar las normas de seguridad específicas del láser. No activar ni manipular el equipo.',
      'Nunca separar la torre del maletín metálico «LÁSER».'
    ],
    precautionsAndWarningsEu: [
      'Programazioan «LÁSER BLUE» agertzen bada, EZ hurbildu CO₂ laserra.',
      'Laserraren segurtasun-arauak errespetatu. Ez aktibatu eta ez manipulatu ekipoa.',
      'Inoiz ez bereizi dorrea eta «LÁSER» maleta metalikoa.'
    ]
  },
  {
    id: 'exoscopio-orbeye',
    itemNumber: 9,
    name: 'Exoscopio con Pantallas',
    nameEu: 'Pantailetako Exoskopioa',
    originalPhoto: 'assets/q2_orl_v3/obj_53.jpg',
    secondaryPhoto: 'assets/q2_orl_v3/obj_54.jpg',
    secondaryPhotoLabel: 'Monitor Exoscopio SONY',
    secondaryPhotoCaption:
      'Segunda unidad móvil del sistema de Exoscopio: carro con pantalla SONY de gran formato y cableado de conexión.',
    secondaryPhotoCaptionEu:
      'Exoskopio sistemaren bigarren unitate mugikorra: SONY pantaila handiko orga eta kableatua.',
    badge: '2 Unidades Móviles · Pantallas',
    location: 'Pendiente de protocolo definitivo en HUN',
    transferM4: 'A criterio del cirujano',
    transferM4Detail: 'A criterio del cirujano (Foto 2.9)',
    isPending: true,
    mainFunction:
      'Equipo de grandes dimensiones con dos pantallas (cuerpo principal con brazo articulado óptico + carro móvil con pantalla de alta definición).',
    mainFunctionEu:
      'Bi pantailako tamaina handiko ekipoa (beso artikulatu optikoko gorputz nagusia + bereizmen handiko pantailako orga).',
    orlApplications: [
      'Visualización exoscópica de alta definición en procedimientos microquirúrgicos de ORL.',
      'Traslado al Quirófano Maternal (M4) a criterio del cirujano (Foto 2.9).'
    ],
    orlApplicationsEu: [
      'Bereizmen handiko bistaratze exoskopikoa ORL mikrokirurgian.',
      'Maternalera (M4) lekualdatzea zirujauaren irizpidearen arabera.'
    ],
    celadorDuties: [
      'Una vez recibido completamente en el HUN, se acordará su ubicación definitiva y protocolo logístico.',
      'Movilizar tanto el brazo óptico principal como el carro monitor manteniendo el cableado recogido y asegurado.'
    ],
    celadorDutiesEu: [
      'NUOn erabat jaso ondoren, bere kokapena eta protokolo logistikoa adostuko dira.',
      'Beso optiko nagusia zein monitore-orga kableak bilduta mugitu.'
    ],
    precautionsAndWarnings: [
      'Equipo de grandes dimensiones con dos pantallas: pendiente de definir protocolo logístico definitivo tras recepción en el HUN.',
      'Vigilar puertas, pasos estrechos y pantallas de gran formato durante su desplazamiento.'
    ],
    precautionsAndWarningsEu: [
      'Bi pantailako tamaina handiko ekipoa: protokolo logistiko behin betikoa definitzeke NUOn.'
    ]
  },
  {
    id: 'carro-suturas-q2',
    itemNumber: 10,
    name: 'Carro de Suturas del Q2',
    nameEu: 'Q2ko Suturen Orga',
    originalPhoto: 'assets/q2_orl_v3/obj_55.jpg',
    badge: 'Situado dentro del Q2 · Traslado M4',
    location: 'Situado dentro del Quirófano 2 (ORL)',
    transferM4: 'Sí, cuando esté previsto',
    transferM4Detail: 'Sí, cuando esté previsto (Foto 2.10)',
    mainFunction:
      'Carro metálico de rejilla con suturas específicas de Otorrinolaringología y material de consumo asociado (identificado con cartel «Q2 - CENTRAL - ORL»).',
    mainFunctionEu:
      'ORLko sutura espezifikoak dituen metalezko sare-orga («Q2 - CENTRAL - ORL» kartelarekin identifikatua).',
    orlApplications: [
      'Suministro directo de suturas de ORL (incluyendo suturas de implante coclear y cabeza/cuello) durante la cirugía en Q2.',
      'Traslado al Quirófano Maternal (M4) cuando esté previsto en la programación quirúrgica (Foto 2.10).'
    ],
    orlApplicationsEu: [
      'ORLko suturen hornidura zuzena Q2ko ebakuntzetan.',
      'Maternal Ebakigelara (M4) lekualdatzea programazioan aurreikusita dagoenean.'
    ],
    celadorDuties: [
      'Localizarlo en su emplazamiento habitual dentro del Quirófano 2.',
      'Cuando esté previsto para una intervención de ORL en Maternal (M4), trasladar el carro completo según programación.',
      'Al finalizar, confirmar con Enfermería y devolverlo a su ubicación dentro del Q2 evitando la caída de cajas o cestas.'
    ],
    celadorDutiesEu: [
      '2. Ebakigelaren barruan ohiko kokapenean aurkitu.',
      'M4rako aurreikusita dagoenean, orga osoa programazioaren arabera garraiatu.',
      'Amaitzean Q2 barruko ohiko lekura itzuli kaxak eror ez daitezen.'
    ],
    precautionsAndWarnings: [
      'Trasladar a velocidad moderada asegurando que las cajas de suturas y cestas superiores no sobresalgan ni se caigan.',
      'No retirar ni reorganizar material estéril o suturas sin indicación de Enfermería.'
    ],
    precautionsAndWarningsEu: [
      'Abiadura neurritsuan mugitu sutura-kaxak ez erortzeko.',
      'Ez kendu material esterilik Erizaintzaren agindurik gabe.'
    ]
  },
  {
    id: 'laser-diodo-deka',
    itemNumber: 11,
    name: 'Láser Quirúrgico de Diodo + Pedal',
    nameEu: 'Diodo Laser Kirurgikoa + Pedala',
    originalPhoto: 'assets/q2_orl_v3/obj_63.jpg',
    badge: 'Estapedectomía · M4',
    location: 'Quirófano 2 (ORL · Mesa auxiliar DEKA)',
    transferM4: 'Sí, en estapedectomía',
    transferM4Detail: 'Sí, en estapedectomía (Foto 2.11)',
    mainFunction:
      'Equipo portátil de láser de diodo (DEKA) con su pedal destinado a procedimientos quirúrgicos que requieren una actuación muy precisa sobre los tejidos.',
    mainFunctionEu:
      'Ehunetan jarduketa oso zehatza behar duten prozeduretarako DEKA diodo laser eramangarria eta bere pedala.',
    orlApplications: [
      'Cortar tejidos con precisión.',
      'Coagular pequeños vasos sanguíneos, ayudando a controlar el sangrado.',
      'Vaporizar o tratar determinados tejidos.',
      'Realizar intervenciones en zonas donde interesa limitar el daño térmico a los tejidos próximos (especialmente indicado para estapedectomía, incluyendo traslado a Maternal M4).'
    ],
    orlApplicationsEu: [
      'Ehunak zehaztasunez ebakitzea eta odol-hodi txikiak koagulatzea.',
      'Ehunak lurruntzea kalte termikoa mugatuz (bereziki estapedektomietan eta M4 lekualdatzeetan).'
    ],
    celadorDuties: [
      'Comprobar que el equipo y su pedal acompañan al conjunto en el traslado (tanto en Q2 como en estapedectomías programadas en Maternal M4).',
      'Situar la mesa auxiliar con el láser en la zona indicada por el equipo quirúrgico y acercar el pedal al cirujano sin cruzar cables por zonas de paso.',
      'Verificar el retorno completo del equipo y pedal al finalizar la intervención.'
    ],
    celadorDutiesEu: [
      'Ekipoa eta bere pedala batera mugitzen direla egiaztatu Q2n zein M4ko estapedektomietan.',
      'Pedala zirujauari hurbildu kableak pasabidetik kanpo utziz.'
    ],
    precautionsAndWarnings: [
      'No activar ni manipular controles, llave ni parámetros del láser.',
      'Respetar estrictamente las indicaciones y medidas de seguridad óptica/láser durante la cirugía.',
      'Comprobar que el pedal y los cables quedan protegidos frente a golpes o aplastamiento con ruedas.'
    ],
    precautionsAndWarningsEu: [
      'Ez aktibatu eta ez manipulatu laserraren aginteak edo giltza.',
      'Segurtasun-neurri guztiak errespetatu.'
    ]
  }
];

export const ORL_CIRCUIT_AND_LAYOUT = {
  introEs:
    'La elevada concentración de aparataje electromédico en el Quirófano 2 de ORL (torres de endoscopia, microscopios quirúrgicos, pedales de corte, motores y sistemas de aspiración) exige una distribución espacial rigurosa. El mantenimiento del espacio de trabajo despejado resulta imprescindible para preservar la esterilidad del campo y permitir el movimiento fluido del equipo quirúrgico.',
  particularities: [
    {
      num: 1,
      title: 'Zona Cefálica (Área Quirúrgica Principal)',
      desc: 'El cirujano, ayudantes y la mesa de instrumental se posicionan en la cabecera del paciente. Requiere el máximo nivel de preservación de la esterilidad y un espacio despejado.'
    },
    {
      num: 2,
      title: 'Zona Podal (Área de Accesos y Equipos)',
      desc: 'La torre de ORL, los pedales de control, monitores secundarios y conexiones a tomas de gases se instalan desde la zona de los pies del paciente.'
    },
    {
      num: 3,
      title: 'Corredor Logístico y de Cableado',
      desc: 'El celador de dentro coordina con Enfermería la orientación de la mesa quirúrgica, verificando que los cables de luz fría, líneas de aspiración, pedales y gases discurran por un pasillo técnico delimitado y libre de paso.'
    },
    {
      num: 4,
      title: 'Requerimiento Específico por Cirujano (a criterio de cada cirujano)',
      desc: 'Instalar y ajustar el accesorio denominado «Cuernos» en la mesa quirúrgica de ORL siempre que la intervención sea realizada por la Drª Uzcanga, con independencia de la técnica concreta. Acercar la silla de trabajo regulable (acordarse de desenchufarla del almacén y de volver a enchufarla al guardarla de nuevo).',
      highlight: true
    }
  ],
  intraoperativeSequence: [
    {
      title: 'Inspección matutina',
      desc: 'Comprobar operatividad de tomas de aspiración, aire/oxígeno, frenado de la mesa y disponibilidad de accesorios básicos en Quirófano 2.'
    },
    {
      title: 'Ingreso y transferencia',
      desc: 'Trasladar la mesa de transporte hasta el transfer para recibir al paciente con el celador de fuera e introducirlo en Quirófano 2 garantizando el frenado de ruedas.'
    },
    {
      title: 'Manejo del Rayos X (Arco en C)',
      desc: 'Introducir el equipo cuando se requiera bajo indicación directa del cirujano/técnico. Al finalizar, retirar y limpiar antes de devolver a su estacionamiento.'
    },
    {
      title: 'Disposición de aparataje',
      desc: 'Posicionar la torre de endoscopia en la zona podal, emplazar el microscopio en el lateral indicado y ajustar las sillas ergonómicas.'
    },
    {
      title: 'Traslados de alta complejidad (UCI B)',
      desc: 'Acudir a la UCI B para el traslado de pacientes críticos en su propia cama o camilla especial, asistiendo en la transferencia e instalación de soportes de perfusión.'
    },
    {
      title: 'Secuencia de evacuación',
      desc: 'Igualar la altura de superficies para la transferencia a la cama postoperatoria. Retirar carro de transporte y palo de gotero al antequirófano. Preguntar a Anestesia si se requiere mascarilla y bala de O₂.'
    }
  ],
  mandatorySafetyNote:
    'Es obligatoria la consulta previa con la Enfermería de Anestesia antes de realizar cualquier cambio posicional, modificación en los segmentos de la mesa o retirada de accesorios auxiliares (incluyendo el palo del gotero), garantizando la estabilidad de la vía aérea y de las vías venosas.'
};

export const ORL_POSITIONS_DATA = {
  introEs:
    'El posicionamiento anatómico busca maximizar la exposición del campo en cavidades anatómicas reducidas (oído, fosa nasal, laringe), previniendo lesiones neurológicas o úlceras por presión.',
  positions: [
    {
      id: 'microcirugia-laringea',
      title: '1. Microcirugía Laríngea',
      points: [
        'Decúbito supino horizontal.',
        'Extensión cervical pronunciada. Colocar un pile (rodete firme de sábanas debajo de la cabeza) para deflexión de la cabeza.',
        'Brazos metidos (cazados) sin braceros y sujeciones acolchadas.'
      ]
    },
    {
      id: 'cirugia-abierta-laringe',
      title: '2. Cirugía Abierta de Laringe (Laringectomía total, quiste tirogloso, adenectomía…)',
      points: [
        'Maniobra crítica de seguridad: Durante todo el deslizamiento, el equipo debe sostener y acunar manualmente el occipucio/cabeza del paciente, manteniendo el control cervical hasta la colocación de la posición específica o toma de control por Anestesiología/Cirugía.',
        'Brazos metidos dentro de la mesa quirúrgica (cazados y sin braceros).',
        'Hiperextensión cervical. Se debe colocar el rodillo debajo de los omóplatos.'
      ],
      criticalAlert:
        '* Es importante que el rodillo no se coloque encima del espacio que hay entre los dos acolchados negros de la mesa de cirugía, ya que eso provocaría la inestabilidad del rodillo.'
    }
  ] as OrlPositionGuide[],
  generalAccessoriesNote:
    'Fijadores radiales, sujeciones de muñeca, arco de anestesia (e incorporar «Cuernos» si el cirujano lo solicita).',
  specialAccessories: [
    {
      id: 'touss',
      title: 'TOUSS (Cirugía transoral ultrasónica)',
      desc: 'Colocar el prolongador en el lado izquierdo de la mesa para instalar el brazo del TOUSS.'
    },
    {
      id: 'baha-ponto',
      title: 'BAHA / PONTO (Implante osteointegrado)',
      desc: 'Colocar el arco siempre en el lado contrario al utilizado para el prolongador del TOUSS.'
    },
    {
      id: 'sniffing',
      title: 'Posición Sniffing (Olfateo)',
      desc: 'Indicada para microcirugía de laringe (elevación del occipucio para optimizar la alineación laríngea).'
    }
  ],
  images: [
    {
      src: 'assets/q2_orl_v3/obj_66.jpg',
      secondarySrc: 'assets/q2_orl_v3/obj_67.jpg',
      badgeLabel: 'POSICIÓN MICROCIRUGÍA LARÍNGEA Y LÁSER CO₂',
      title: 'Posición Microcirugía Laríngea y Láser CO₂',
      caption:
        'Decúbito supino horizontal con pile bajo la cabeza, mesa soporte para abrebocas sobre almohadillado y brazos metidos (cazados) sin braceros.'
    },
    {
      src: 'assets/q2_orl_v3/obj_89.jpg',
      badgeLabel: 'POSICIÓN CIRUGÍA ABIERTA DE LARINGE',
      title: 'Posición Cirugía Abierta de Laringe',
      caption:
        'Hiperextensión cervical con rodillo debajo de los omóplatos. NO colocar el rodillo encima del espacio entre los dos acolchados negros de la mesa.'
    },
    {
      src: 'assets/q2_orl_v3/obj_102.jpg',
      badgeLabel: 'TOUSS · BAHA/PONTO · SNIFFING',
      title: 'Infografía: TOUSS, BAHA / PONTO y Posición Sniffing',
      caption:
        'Alineación conducto auditivo–esternón en Sniffing, acceso transoral en TOUSS y apoyo sin compresión retroauricular en BAHA / PONTO.'
    }
  ] as OrlPositionImage[]
};

export interface OrlPositionVideo {
  id: string;
  src: string;
  badge: string;
  badgeEu: string;
  title: string;
  titleEu: string;
  duration: string;
  description: string;
  descriptionEu: string;
  tips: { es: string; eu: string }[];
}

export const ORL_POSITION_VIDEOS: OrlPositionVideo[] = [
  {
    id: 'q2-orl-cirugia-abierta-laringe',
    src: 'assets/aistudio/V_deo_laringe_con_flechas_corregidas_13b0107f.mp4',
    badge: 'Cirugía Abierta de Laringe',
    badgeEu: 'Laringeko Kirurgia Irekia',
    title: 'Posición en Cirugía Abierta de Laringe',
    titleEu: 'Laringeko Kirurgia Irekiko Posizioa',
    duration: '00:17',
    description:
      'Hiperextensión cervical con rodillo de gomaespuma debajo de los omóplatos (nunca en el hueco entre los dos acolchados negros del cabezal), brazos cazados sin braceros y sujeción del occipucio durante el deslizamiento.',
    descriptionEu:
      'Zerbikal hiperestentsioa omoplatoen azpiko arrabolarekin (inoiz ez burukoaren bi kuxinen arteko hutsunean), besoak lotuta eta burua eutsita.',
    tips: [
      {
        es: 'Rodillo bajo omóplatos: NUNCA en el hueco del cabezal.',
        eu: 'Arrabola omoplatoen azpian: INOIZ EZ burukoaren hutsunean.'
      },
      {
        es: 'Sostener el occipucio durante el deslizamiento; brazos cazados sin braceros.',
        eu: 'Eutsi okzipuzioari irristatzean; besoak lotuta, beso-euskarririk gabe.'
      }
    ]
  },
  {
    id: 'q2-orl-microcirugia-laringea',
    src: 'assets/aistudio/V_deo_microcirug_a_sin_inicio_443b3e6c.mp4',
    badge: 'Microcirugía Laríngea y Láser',
    badgeEu: 'Laringeko Mikrokirurgia eta Laserra',
    title: 'Posición Sniffing en Microcirugía Laríngea y Láser',
    titleEu: 'Sniffing Posizioa Laringeko Mikrokirurgian',
    duration: '00:17',
    description:
      'Decúbito supino con extensión cervical pronunciada mediante tres sábanas bajo la cabeza (posición Sniffing, elevación del occipucio de 6–9 cm), mesa soporte y brazos cazados.',
    descriptionEu:
      'Ahoz gora, zerbikal estentsio nabarmena buruaren azpian hiru izara jarrita (Sniffing posizioa, 6–9 cm-ko altxatzea), euskarri-mahaia eta besoak lotuta.',
    tips: [
      {
        es: 'Posición Sniffing: elevación del occipucio de 6–9 cm (3 sábanas bajo la cabeza).',
        eu: 'Sniffing posizioa: okzipuzioa 6–9 cm altxatuta (3 izara).'
      },
      {
        es: 'Mesa soporte colocada sobre almohadillado y brazos cazados.',
        eu: 'Euskarri-mahaia babestuta eta besoak barruan lotuta.'
      }
    ]
  },
  {
    id: 'q2-orl-posicion-touss',
    src: 'assets/aistudio/V_deo_TOUSS_con_final_suave_fb95b123.mp4',
    badge: 'Cirugía TOUSS',
    badgeEu: 'TOUSS Kirurgia',
    title: 'Posición y Montaje en Cirugía TOUSS',
    titleEu: 'TOUSS Kirurgiako Posizioa eta Muntaia',
    duration: '00:17',
    description:
      'Disposición en Quirófano 2 de ORL (Quirófano Central II · HUN) para cirugía transoral ultrasónica (TOUSS), identificando la mesa soporte y el brazo articulado.',
    descriptionEu:
      '2. ORL ebakigelako (Erdiko II Ebakigela · NUO) antolaketa TOUSS kirurgiarako: euskarri-mahaia eta beso artikulatua.',
    tips: [
      {
        es: 'Identificación de la mesa soporte y del brazo articulado del sistema TOUSS.',
        eu: 'Euskarri-mahaiaren eta TOUSS sistemaren beso artikulatuaren kokapena.'
      },
      {
        es: 'Colocar el prolongador en el lado izquierdo de la mesa para instalar el brazo.',
        eu: 'Jarri luzagailua mahaiaren ezkerreko aldean besoa instalatzeko.'
      }
    ]
  }
];

export const ORL_CUERNOS_TRANSFER = {
  titleEs: '5. Transfer: Preparación de la Mesa Quirúrgica y Accesorios («Cuernos»)',
  titleEu: '5. Transferra: Mahai Kirurgikoaren Prestaketa eta Osagarriak («Cuernos»)',
  introEs:
    'En los procedimientos en los que esté indicado el accesorio «Cuernos» (obligatorio siempre que opere la Drª Uzcanga), la mesa quirúrgica se prepara sustituyendo la pieza del cabezal por el prolongador dorsal y montando sobre este el accesorio.',
  steps: [
    'Comprobar que la mesa está libre de paciente y que se encuentra estable antes de comenzar el montaje.',
    'Retirar la pieza o sección del cabezal de la mesa quirúrgica, siguiendo el sistema de desbloqueo previsto para ese modelo.',
    'Colocar el prolongador dorsal en el extremo correspondiente de la mesa y asegurarlo en sus anclajes.',
    'Montar los «Cuernos» sobre el prolongador dorsal, utilizando los puntos de fijación diseñados para ello.',
    'Comprobar visualmente que el prolongador y los «Cuernos» han quedado correctamente encajados y bloqueados, sin holguras ni piezas sueltas.',
    'Dejar la mesa preparada y comunicar a Enfermería que el montaje está realizado para que compruebe y valide la configuración antes de colocar al paciente.'
  ],
  photos: [
    {
      src: 'assets/q2_orl_v3/obj_105.jpg',
      title: 'Vista frontal de la mesa con el accesorio «Cuernos» montado',
      caption: 'Conjunto del prolongador dorsal con anclajes y cabezal de «Cuernos» bloqueado en la mesa.'
    },
    {
      src: 'assets/q2_orl_v3/obj_106.jpg',
      title: 'Vista superior/frontal del acoplamiento en cabecera',
      caption: 'Cabezal de «Cuernos» encajado en el extremo cefálico de la mesa quirúrgica sin holguras.'
    },
    {
      src: 'assets/q2_orl_v3/obj_107.jpg',
      title: 'Vista lateral del prolongador dorsal y puntos de unión a la mesa',
      caption: 'Detalle de los raíl-anclajes laterales, bloqueos azules y unión firme al tablero.'
    }
  ]
};

export const ORL_MATERNAL_TRANSFER = {
  titleEs: '6. Traslado de Material de ORL al Quirófano Maternal (M4)',
  titleEu: '6. ORL Materiala Maternal Ebakigelara (M4) Eramatea',
  introEs:
    'Revisar la programación quirúrgica antes de preparar el material. El listado siguiente es orientativo: no todo el material se traslada en todas las intervenciones. Confirmar con Enfermería de ORL las necesidades concretas de cada cirugía.',
  itemsToTransfer: [
    'Carro de suturas de Quirófano 2: trasladar cuando esté previsto para la intervención (Foto 2.10).',
    'Estimulador facial (Monitor NEUROSIGN V4): trasladar en cirugías de implante coclear, mastoidectomía y timpanoplastia (Foto 2.6).',
    'Láser díodo: trasladar para las intervenciones de estapedectomía (Foto 2.11).',
    'Cestillos específicos de ORL: revisar la programación quirúrgica para identificar cuáles se necesitan.'
  ],
  nursingNote:
    'Cajas de instrumental y material fungible necesario: los prepara y traslada Enfermería. Organización del traslado: el celador movilizará el aparataje y los elementos indicados en la programación; las cajas de instrumental y el material fungible necesario los lleva Enfermería.',
  verificationSteps: [
    'Confirmar con Enfermería de ORL el material exacto requerido.',
    'Verificar que los equipos se trasladan con todos sus accesorios.',
    'Coordinar la entrega y ubicación en la zona maternal.',
    'Al finalizar la intervención, verificar el retorno del material al Quirófano 2.'
  ]
};

export const ORL_SUMMARY_TABLE: OrlSummaryTableRow[] = [
  {
    id: 'sum-storz',
    equipmentName: 'Torre de vídeo-endoscopia KARL STORZ',
    functionDesc:
      'Carro con monitor y módulos de vídeo-endoscopia para visualización de imágenes durante exploraciones y procedimientos de ORL. Incluye una pieza metálica / bandeja superior de apoyo.',
    transferAndFoldingProtocol:
      'Trasladar con cuidado, comprobando que los elementos estén colocados de forma estable. Evitar tirones, atrapamientos o tensiones en cables y conexiones. Devolver el conjunto a su ubicación habitual, reconociendo su ubicación y manteniéndolo asociado al conjunto de la torre de ORL.',
    handlingPrecautions:
      'No desconectar, reconectar ni modificar configuraciones técnicas por iniciativa propia. No modificar el montaje ni utilizar la pieza metálica/bandeja superior de forma distinta a la indicada por el personal responsable. No colocar la pieza metálica directamente sobre el paciente.',
    associatedAccessories: 'Accesorios indicados por Enfermería y pieza metálica / bandeja superior de apoyo.',
    transferM4: 'No',
    transferM4Tone: 'no'
  },
  {
    id: 'sum-zeiss',
    equipmentName: 'Microscopio quirúrgico ZEISS',
    functionDesc:
      'Equipo óptico montado sobre soporte móvil, utilizado para proporcionar magnificación e iluminación del campo quirúrgico en procedimientos que requieren visión ampliada.',
    transferAndFoldingProtocol:
      'Traslado siempre entre dos personas. Coordinar los movimientos antes de iniciar. Antes de atravesar puertas, el brazo superior debe quedar completamente plegado en la posición de transporte (se realiza mediante el panel de control conectado a la corriente). Comprobar visualmente que el brazo queda recogido y estable; recoger los cables. Avanzar despacio, vigilar el paso por puertas y esquinas y evitar golpes, tirones o movimientos bruscos.',
    handlingPrecautions:
      'No forzar manualmente articulaciones ni accionar controles cuya función no se conozca. Si el panel no responde o el brazo no se pliega, detener la maniobra y avisar a Enfermería / Electromedicina.',
    associatedAccessories: 'No presente en la fuente',
    transferM4: 'Sí (Foto 2.1)',
    transferM4Tone: 'yes'
  },
  {
    id: 'sum-deka',
    equipmentName: 'Láser DEKA SmartXide²',
    functionDesc:
      'Plataforma láser CO₂ DEKA SmartXide² para determinados procedimientos quirúrgicos de ORL. Se distingue del láser BLUE.',
    transferAndFoldingProtocol:
      'Debe trasladarse junto con el maletín metálico identificado con la inscripción «LÁSER». Comprobar que torre y maletín permanecen juntos tanto en el traslado como en el almacenamiento.',
    handlingPrecautions:
      'Respetar las normas de seguridad específicas del láser. No activar ni manipular el equipo. Si en la programación figura «LÁSER BLUE», no acercar el láser CO₂ del quirófano.',
    associatedAccessories: 'Maletín metálico identificado con la inscripción «LÁSER».',
    transferM4: 'No',
    transferM4Tone: 'no'
  },
  {
    id: 'sum-medtronic',
    equipmentName: 'Consola MEDTRONIC IPC',
    functionDesc:
      'Consola de control para instrumental motorizado compatible. Puede emplearse con distintos accesorios según la configuración clínica.',
    transferAndFoldingProtocol:
      'Antes de solicitar un traslado, consultar la programación quirúrgica y confirmar con Enfermería si existe alguna excepción que requiera otra consola. Nota: no se traslada al Quirófano Maternal por disponer de otra en el M4.',
    handlingPrecautions:
      'No manipular parámetros, conexiones clínicas ni configuraciones. Comunicar cualquier anomalía al personal responsable.',
    associatedAccessories: 'Distintos accesorios según la configuración clínica.',
    transferM4: 'Sí (Foto 2.3)',
    transferM4Tone: 'yes'
  },
  {
    id: 'sum-neurosign',
    equipmentName: 'Monitor de nervio facial intraoperatorio NEUROSIGN V4',
    functionDesc:
      'Sistema de monitorización utilizado en determinados procedimientos para registrar respuestas neuromusculares.',
    transferAndFoldingProtocol: 'Conocer su ubicación y colaborar en el traslado.',
    handlingPrecautions: 'No manipular electrodos, parámetros ni conexiones clínicas.',
    associatedAccessories: 'Electrodos.',
    transferM4: 'Sí (Foto 2.6)',
    transferM4Tone: 'yes'
  },
  {
    id: 'sum-exoscopio',
    equipmentName: 'Exoscopio',
    functionDesc: 'Equipo de grandes dimensiones con dos pantallas (incorporación pendiente).',
    transferAndFoldingProtocol: 'Una vez recibido en el HUN, se acordará su ubicación y protocolo logístico.',
    handlingPrecautions: 'No presente en la fuente',
    associatedAccessories: 'Dos pantallas.',
    transferM4: 'A criterio del cirujano (Foto 2.9)',
    transferM4Tone: 'conditional'
  },
  {
    id: 'sum-sillon',
    equipmentName: 'Sillón clínico regulable',
    functionDesc: 'Sillón con apoyos y elementos de regulación para uso clínico.',
    transferAndFoldingProtocol: 'Colaborar en su traslado y colocación evitando golpes.',
    handlingPrecautions:
      'No modificar ajustes o posiciones clínicas sin indicación del personal sanitario. Comprobar que queda estable y correctamente ubicado.',
    associatedAccessories: 'Apoyos y elementos de regulación.',
    transferM4: 'A criterio del cirujano (Foto 2.4)',
    transferM4Tone: 'conditional'
  },
  {
    id: 'sum-silla-pedales',
    equipmentName: 'Silla de trabajo regulable con ruedas y pedales enchufable',
    functionDesc: 'Silla regulable utilizada por el personal durante determinados procedimientos.',
    transferAndFoldingProtocol:
      'Al sacarla del almacén para utilizarla, desenchufarla. Al devolverla al almacén, volver a enchufarla. Dejar el cable recogido y situado de forma que no genere tropiezos.',
    handlingPrecautions: 'No presente en la fuente',
    associatedAccessories: 'Ruedas, pedales y cable de enchufe.',
    transferM4: 'A criterio del cirujano (Foto 2.7)',
    transferM4Tone: 'conditional'
  },
  {
    id: 'sum-carro-suturas',
    equipmentName: 'Carro de suturas Q2',
    functionDesc: 'Carro con suturas de ORL.',
    transferAndFoldingProtocol: 'Trasladar según programación.',
    handlingPrecautions: 'Evitar golpes o caída de material; no reorganizar suturas sin Enfermería.',
    associatedAccessories: 'Material de suturas.',
    transferM4: 'Sí, cuando esté previsto (Foto 2.10)',
    transferM4Tone: 'yes'
  },
  {
    id: 'sum-estimulador-facial',
    equipmentName: 'Estimulador facial',
    functionDesc: 'Equipo utilizado en determinadas cirugías ORL.',
    transferAndFoldingProtocol: 'Implante coclear, mastoidectomía y timpanoplastia.',
    handlingPrecautions: 'No manipular ajustes ni conexiones clínicas.',
    associatedAccessories: 'Accesorios propios del equipo.',
    transferM4: 'Sí, en esas cirugías (Foto 2.6)',
    transferM4Tone: 'yes'
  },
  {
    id: 'sum-laser-diodo',
    equipmentName: 'Láser díodo',
    functionDesc: 'Equipo láser utilizado en estapedectomía.',
    transferAndFoldingProtocol: 'Trasladar para estapedectomía.',
    handlingPrecautions: 'No activar ni manipular; respetar indicaciones de seguridad.',
    associatedAccessories: 'El propio equipo y pedal.',
    transferM4: 'Sí, en estapedectomía (Foto 2.11)',
    transferM4Tone: 'yes'
  },
  {
    id: 'sum-cestillos-orl',
    equipmentName: 'Cestillos específicos ORL',
    functionDesc: 'Cestillos de instrumental específicos.',
    transferAndFoldingProtocol: 'Revisar programación para determinar cuáles se necesitan.',
    handlingPrecautions: 'Confirmar selección con Enfermería.',
    associatedAccessories: 'Fotografía pendiente.',
    transferM4: 'Según cirugía',
    transferM4Tone: 'conditional'
  },
  {
    id: 'sum-cajas-enfermeria',
    equipmentName: 'Cajas de instrumental y fungible',
    functionDesc: 'Cajas y fungible necesario para la intervención.',
    transferAndFoldingProtocol: 'Los prepara y traslada Enfermería.',
    handlingPrecautions: 'Coordinar con Enfermería.',
    associatedAccessories: 'Material de Enfermería.',
    transferM4: 'Los lleva Enfermería',
    transferM4Tone: 'nursing'
  }
];

export const ORL_GENERAL_RULES = {
  titleEs: 'Normas Generales de Manejo y Seguridad del Aparataje en ORL (Quirófano 2)',
  titleEu: 'ORLeko Tresneriaren Maneiu eta Segurtasun Arau Orokorrak (2. Ebakigela)',
  rulesEs: [
    {
      title: 'Desplazamiento y frenos',
      desc: 'Mover todos los equipos a paso moderado, sujetando las estructuras principales y evitando tirones en cables. Al alcanzar la ubicación definitiva en quirófano, activar SIEMPRE los frenos de bloqueo en las ruedas antes de soltar el equipo.'
    },
    {
      title: 'Gestión de cables y corredor técnico',
      desc: 'Los cables de luz fría, líneas de aspiración, pedales y gases deben discurrir por un pasillo técnico delimitado y libre de paso. Las fibras ópticas de Karl Storz NO deben doblarse en ángulo agudo ni ser pisadas por ruedas.'
    },
    {
      title: 'Silla de trabajo y protocolo de recarga (Almacén 3)',
      desc: 'En la silla de trabajo regulable con ruedas y pedales: DESENCHUFAR al sacarla del almacén para utilizarla, recoger el cable para evitar tropiezos, y VOLVER A ENCHUFAR obligatoriamente al devolverla al almacén.'
    },
    {
      title: 'Láser DEKA vs Láser BLUE y maletín «LÁSER»',
      desc: 'El Láser CO₂ DEKA SmartXide² viaja y se guarda SIEMPRE junto con su maletín metálico rotulado «LÁSER». Si en la programación figura «LÁSER BLUE», no acercar el láser CO₂ del quirófano (está en la consulta de procedimientos de ORL).'
    },
    {
      title: 'Mesa soporte / peso para laringoscopio rígido y FK',
      desc: 'El peso metálico situado en la zona superior de la torre KARL STORZ sirve de contrapeso del brazo articulado del abrebocas. Se coloca encima de una mesa metálica situada encima del pecho del paciente CON UN ALMOHADILLADO: NUNCA directamente sobre el paciente.'
    },
    {
      title: 'NOTA DE SEGURIDAD OBLIGATORIA EN MESA QUIRÚRGICA',
      desc: 'Es obligatoria la consulta previa con la Enfermería de Anestesia antes de realizar cualquier cambio posicional, modificación en los segmentos de la mesa (cabeceros, «Cuernos», prolongador dorsal, rodillo) o retirada de accesorios auxiliares (incluido el palo del gotero).'
    }
  ],
  rulesEu: [
    {
      title: 'Mugimendua eta balaztak',
      desc: 'Ekipo guztiak erritmo pausatuan mugitu egitura nagusietatik helduta. Ebakigelan behin betiko lekuan uztean, gurpilen balaztak BETI aktibatu heldulekua askatu aurretik.'
    },
    {
      title: 'Kableen eta pasabide teknikoaren kudeaketa',
      desc: 'Argi hotzeko kableak, aspirazioa, pedalak eta gasak pasabide tekniko libre batetik bideratu. Zuntz optikoak ez tolestu eta ez zapaldu.'
    },
    {
      title: 'Lan-aulkia eta birkarga protokoloa',
      desc: 'Gurpildun eta pedaldun aulkia biltegitik ateratzean DESENTXUFATU, kablea bildu, eta biltegira itzultzean BERRIRO ENTXUFATU.'
    },
    {
      title: 'DEKA Laserra vs BLUE Laserra eta «LÁSER» maleta',
      desc: 'DEKA SmartXide² laserra BETI «LÁSER» maleta metalikoarekin elkarrekin eraman eta gorde. Programazioan «LÁSER BLUE» bada, ez hurbildu CO₂ laserra.'
    },
    {
      title: 'Pisu metalikoa mahai gainean',
      desc: 'KARL STORZ dorrearen goiko pisu metalikoa pazientearen bularraren gaineko mahai metalikoan jartzen da bigungarri batekin, INOIZ EZ zuzenean pazientearen gainean.'
    },
    {
      title: 'MAHAI KIRURGIKOAREN DERRIGORREZKO SEGURTASUN OHARRA',
      desc: 'Beti Anestesiako Erizaintzari galdetu aldez aurretik posizio-aldaketarik, mahai-atalen aldaketarik edo osagarririk kendu aurretik (serum-euskarria barne).'
    }
  ]
};
