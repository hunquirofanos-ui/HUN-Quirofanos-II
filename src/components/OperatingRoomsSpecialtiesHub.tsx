import React, { useState } from 'react';
import { 
  Building2, 
  ArrowLeft, 
  ShieldCheck, 
  Sliders, 
  Video, 
  FileText, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  Stethoscope, 
  Sparkles, 
  ChevronRight, 
  Search,
  ExternalLink,
  Users,
  Clock,
  Flame,
  Activity,
  Play,
  Maximize2,
  X,
  Image as ImageIcon,
  Compass
} from 'lucide-react';
import { SPECIALTIES, SURGERY_PROTOCOLS } from '../data/operatingRoomData';
import { OPERATING_TABLE_VIDEOS } from '../data/operatingTableVideos';
import { HUN_OR_DISTRIBUTION } from '../data/hunOfficialProtocols';
import { Language, SurgeryProtocol } from '../types/operatingRoom';
import { TRANSLATIONS } from '../i18n/translations';
import { OrlEquipmentSection } from './OrlEquipmentSection';
import { Q1CirugiaNavegadaSection } from './Q1CirugiaNavegadaSection';
import { Q1_CABEZAL_VIDEO_URL, Q1_NAVEGADA_PDF_URL, Q1_NAVEGADA_PHOTOS } from '../data/q1CirugiaNavegadaData';
import { ORL_GUIDE_PDF, ORL_PANORAMIC_PHOTO, ORL_POSITION_VIDEOS } from '../data/orlEquipmentData';
import { UROLOGY_POSITIONS_VIDEO_URL, UROLOGY_POSITIONS_VIDEO_DATA } from '../data/urologyHunOfficialDoc';

interface OperatingRoomsSpecialtiesHubProps {
  nightMode: boolean;
  language: Language;
  initialRoomId?: string | null;
  onNavigateToUrologyDoc: () => void;
  onNavigateToPreEntry: () => void;
  onNavigateToVideo: (videoId?: string) => void;
  onAddToPortfolio?: (surgery: SurgeryProtocol) => void;
}

export const OperatingRoomsSpecialtiesHub: React.FC<OperatingRoomsSpecialtiesHubProps> = ({
  nightMode,
  language,
  initialRoomId,
  onNavigateToUrologyDoc,
  onNavigateToPreEntry,
  onNavigateToVideo,
  onAddToPortfolio
}) => {
  const t = TRANSLATIONS[language];
  const [selectedHubId, setSelectedHubId] = useState<string | null>(() => {
    if (initialRoomId === 'orl_aparataje' || initialRoomId === 'Q2-EQUIPMENT') return 'Q2';
    if (initialRoomId === 'q1_navegada' || initialRoomId === 'Q1-NAVEGADA') return 'Q1';
    return initialRoomId || null;
  });
  const [showOrlEquipment, setShowOrlEquipment] = useState<boolean>(() => {
    return initialRoomId === 'orl_aparataje' || initialRoomId === 'Q2-EQUIPMENT';
  });
  const [showQ1Navegada, setShowQ1Navegada] = useState<boolean>(() => {
    return initialRoomId === 'q1_navegada' || initialRoomId === 'Q1-NAVEGADA';
  });
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedSurgeryId, setExpandedSurgeryId] = useState<string | null>(null);
  const [selectedPhotoModal, setSelectedPhotoModal] = useState<{ src: string; title: string; subtitle?: string } | null>(null);

  React.useEffect(() => {
    if (initialRoomId === 'orl_aparataje' || initialRoomId === 'Q2-EQUIPMENT') {
      setSelectedHubId('Q2');
      setShowOrlEquipment(true);
      setShowQ1Navegada(false);
    } else if (initialRoomId === 'q1_navegada' || initialRoomId === 'Q1-NAVEGADA') {
      setSelectedHubId('Q1');
      setShowQ1Navegada(true);
      setShowOrlEquipment(false);
    } else if (initialRoomId) {
      setSelectedHubId(initialRoomId);
      setShowOrlEquipment(false);
      setShowQ1Navegada(false);
    }
  }, [initialRoomId]);

  // Grouped Room-Specialty definitions for the unified 5 cards
  const OR_HUBS = [
    {
      id: 'Q1',
      roomLabel: 'Q1',
      specialtyLabel: language === 'es' ? 'Urgencias' : 'Larrialdiak',
      specialtyId: 'urgencias',
      color: 'from-red-600 to-rose-700',
      borderColor: 'border-red-300 dark:border-red-800',
      bgColor: 'bg-red-50/70 dark:bg-red-950/30',
      textColor: 'text-red-700 dark:text-red-400',
      badgeColor: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 border-red-300 dark:border-red-800',
      operatingRoomsText: 'Quirófano 1',
      tagline: language === 'es' ? '24 horas ininterrumpidas · Celador permanente de guardia' : '24 ordu jarraituak · Guardia iraunkorreko zeladorea',
      description: language === 'es' 
        ? 'Atención inmediata a patología quirúrgica urgente del Área General V: laparotomías urgentes, cesáreas de soporte, politrauma, toracotomías y peritonitis.'
        : 'V. Eremu Orokorreko urgentziazko patologia kirurgikoaren berehalako arreta: larrialdietako laparotomiak, laguntza-zesareak, politraumatismoak eta peritonitisa.',
      accessoriesRule: language === 'es' 
        ? 'Accesorios en lugar seguro dentro; tras limpieza -> Mueble habilitado en el ANTEQUIRÓFANO.'
        : 'Osagarriak barruan leku seguruan; garbitu ondoren -> AURRE-EBAKIGELAKO altzarian.',
      celadorDutySummary: language === 'es'
        ? 'Celador/a de Urgencias rotado está SIEMPRE DENTRO. Mesa radiotransparente, fluidos calientes, asistencia urgente en transfer y suministro rápido de hemoderivados.'
        : 'Larrialdietako zeladorea BETI BARRUAN dago. Mahai erradiogardena, fluido beroak, laguntza azkarra transferrean eta odol-produktuak ekartzea.',
      keyAccessories: ['Mesa Trumpf universal', 'Brazo radiotransparente', 'Transfer rápido', 'Soporte de tracción provisional']
    },
    {
      id: 'Q2',
      roomLabel: 'Q2',
      specialtyLabel: 'Otorrinolaringología (ORL)',
      specialtyId: 'otorrino',
      color: 'from-sky-600 to-cyan-700',
      borderColor: 'border-sky-300 dark:border-sky-800',
      bgColor: 'bg-sky-50/70 dark:bg-sky-950/30',
      textColor: 'text-sky-700 dark:text-sky-400',
      badgeColor: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300 border-sky-300 dark:border-sky-800',
      operatingRoomsText: 'Quirófano 2',
      tagline: language === 'es' ? 'Microcirugía Otológica, Laringe, CENS & Maternal (M4)' : 'Belarriko Mikrokirurgia, Faringea eta CENS',
      description: language === 'es'
        ? 'Cirugía endoscópica nasosinusal (CENS), timpanoplastias, amigdalotomías, microcirugía de laringe (Sniffing, TOUSS), BAHA/PONTO y traslado de material a Maternal (M4).'
        : 'Sudur-sinusetako kirurgia endoskopikoa (CENS), timpanoplastiak, amigdalotomiak eta laringeko mikrokirurgia (Sniffing, TOUSS).',
      accessoriesRule: language === 'es'
        ? 'Accesorios en lugar protegido; tras desinfección por limpieza -> Mueble del ANTEQUIRÓFANO. Peso metálico siempre asociado a la torre KARL STORZ.'
        : 'Osagarriak babestutako lekuan; desinfektatu ondoren -> AURRE-EBAKIGELAKO altzarian.',
      celadorDutySummary: language === 'es'
        ? 'Circuito Zona Cefálica/Podal, Criterio Drª Uzcanga («Cuernos» + silla regulable desenchufada), posición Roser/Proetz y Sniffing, microscopio ZEISS entre 2 personas y traslado a Maternal (M4).'
        : 'Zonalde zefaliko/podala, Uzcanga doktorearen irizpidea («Cuernos» + aulkia), Roser/Proetz posizioa, ZEISS mikroskopioa eta M4 garraioa.',
      keyAccessories: ['Prolongador dorsal y «Cuernos»', 'Peso metálico Torre STORZ', 'Microscopio ZEISS & Láser DEKA', 'TOUSS / BAHA-PONTO / Sniffing']
    },
    {
      id: 'Q3-Q4',
      roomLabel: 'Q3–Q4',
      specialtyLabel: language === 'es' ? 'Oftalmología' : 'Oftalmologia',
      specialtyId: 'oftalmologia',
      color: 'from-blue-600 to-indigo-700',
      borderColor: 'border-blue-300 dark:border-blue-800',
      bgColor: 'bg-blue-50/70 dark:bg-blue-950/30',
      textColor: 'text-blue-700 dark:text-blue-400',
      badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border-blue-300 dark:border-blue-800',
      operatingRoomsText: 'Quirófanos 3 y 4',
      tagline: language === 'es' ? 'Alta Resolución · Cataratas & Polo Posterior' : 'Ebazpen Handia · Kataratak eta Atzeko Poloa',
      description: language === 'es'
        ? 'Facoemulsificación de cataratas con implante de LIO, vitrectomías posteriores, trabeculectomías, trasplantes corneales y cirugía de párpados/vía lagrimal.'
        : 'Kataraten fakoemulsifikazioa LIO inplantearekin, bitrektomiak, trabekulektomiak, korneako transplanteak eta betazaleko kirurgia.',
      accessoriesRule: language === 'es'
        ? 'Cabeceros anatómicos y aros de silicona limpios se guardan en el área asignada del ANTEQUIRÓFANO.'
        : 'Buru-euskarri anatomikoak eta silikonazko eraztunak garbituta AURRE-EBAKIGELAN gordetzen dira.',
      celadorDutySummary: language === 'es'
        ? 'Camilla sillón oftalmológica especializada. Ajuste del cabezal articulado con aro de silicona para inmovilización cefálica total sin oclusión ocular.'
        : 'Oftalmologiako besaulki-ohe espezializatua. Buru-euskarri artikulatuaren doikuntza silikonazko eraztunarekin burua finkatzeko.',
      keyAccessories: ['Camilla sillón oftalmológica', 'Aro de silicona cefálico', 'Microscopio oftalmológico suspendido', 'Pedal de facoemulsificador']
    },
    {
      id: 'Q5-Q6',
      roomLabel: 'Q5–Q6',
      specialtyLabel: language === 'es' ? 'Urología' : 'Urologia',
      specialtyId: 'urologia',
      color: 'from-indigo-600 to-purple-700',
      borderColor: 'border-indigo-300 dark:border-indigo-800',
      bgColor: 'bg-indigo-50/70 dark:bg-indigo-950/30',
      textColor: 'text-indigo-700 dark:text-indigo-400',
      badgeColor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800',
      operatingRoomsText: 'Quirófanos 5 y 6',
      tagline: language === 'es' ? 'Cirugía Laparoscópica, Pilé y Endourología' : 'Kirurgia Laparoskopikoa, Pilé eta Endourologia',
      description: language === 'es'
        ? 'Nefrectomías laparoscópicas con Pilé, RTU vesical/prostática en litotomía con perneras Allen, URS flexible, nefrolitotomías percutáneas y prostatectomías.'
        : 'Nefrektomia laparoskopikoak Pilé-rekin, RTU litotomian Allen hanka-euskarriekin, URS malgua eta prostatektomiak.',
      accessoriesRule: language === 'es'
        ? '¡REGLA ESPECÍFICA HUN Q5-6! Los accesorios se dejan SIEMPRE en el MUEBLE INTERIOR dentro del quirófano. Limpieza desinfecta TODO allí.'
        : 'NUO Q5-6 ARAU BEREZIA! Osagarriak BETI ebakigela BARRUKO ALTZARIAN uzten dira. Garbiketa-zerbitzuak bertan desinfektatzen du dena.',
      celadorDutySummary: language === 'es'
        ? 'Dominio de las 20 Figuras Oficiales del HUN: alineación de ombligo en círculo, volteo con tripa al borde, botón Flex en mando TruSystem, topes articulados con hueveras, perneras Allen.'
        : 'NUOko 20 Irudi Ofizialak menderatzea: zilborra biribilean lerrokatzea, biratzea sabela ertzean utziz, aginteko Flex botoia, arrautzontzidun topak eta Allenak.',
      keyAccessories: ['Topes articulados escapulares y lumbares', 'Hueveras protectoras', 'Chocolatina de gel', 'Perneras Allen con acople', 'Teja para brazo']
    },
    {
      id: 'Q7-Q8',
      roomLabel: 'Q7–Q8',
      specialtyLabel: language === 'es' ? 'Traumatología' : 'Traumatologia',
      specialtyId: 'traumatologia',
      color: 'from-amber-600 to-orange-700',
      borderColor: 'border-amber-300 dark:border-amber-800',
      bgColor: 'bg-amber-50/70 dark:bg-amber-950/30',
      textColor: 'text-amber-700 dark:text-amber-400',
      badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-300 dark:border-amber-800',
      operatingRoomsText: 'Quirófanos 7 y 8',
      tagline: language === 'es' ? 'Tracción Esquelética, Prótesis y Artroscopia' : 'Hezurdura-trakzioa, Protesiak eta Artroskopia',
      description: language === 'es'
        ? 'Enclavados intramedulares de fémur/tibia en mesa de tracción ortopédica, artroscopia de hombro en silla de playa (beach chair), prótesis totales de cadera y rodilla, e intensificador de rayos X (Arco en C).'
        : 'Femur/tibiako iltzeak trakzio-mahaian, sorbaldako artroskopia hondartza-aulkian, aldaka eta belauneko protesi osoak eta RX arkua.',
      accessoriesRule: language === 'es'
        ? 'Accesorios en lugar seguro dentro; tras limpieza -> Mueble habilitado en el ANTEQUIRÓFANO.'
        : 'Osagarriak barruan leku seguruan; garbitu ondoren -> AURRE-EBAKIGELAKO altzarian.',
      celadorDutySummary: language === 'es'
        ? 'Conexión y desconexión del carro de tracción esquelética con pelvistato, montaje de silla de playa para hombro, trineo de prono y manejo de arco de Rayos X.'
        : 'Trakzio-orgaren konexioa eta deskonexioa, sorbaldako hondartza-aulkiaren muntaia, pronoko lera eta RX arkuaren maneiua.',
      keyAccessories: ['Carro de tracción ortopédica', 'Módulo silla de playa (Beach Chair)', 'Pelvistato y contratiro', 'Arco de Rayos X en C', 'Perneras de 4 piezas']
    }
  ];

  // Active Hub
  const activeHub = OR_HUBS.find(h => h.id === selectedHubId);

  // Protocols for the active specialty
  const activeSpecialtyProtocols = activeHub 
    ? SURGERY_PROTOCOLS.filter(p => p.specialtyId === activeHub.specialtyId)
    : [];

  // Videos related to this room
  const activeHubVideos = activeHub
    ? OPERATING_TABLE_VIDEOS.filter(v => {
        if (activeHub.id === 'Q7-Q8') return v.category === 'trauma' || v.operatingRooms.includes('7');
        if (activeHub.id === 'Q5-Q6') return v.category === 'urologia' || v.operatingRooms.includes('5');
        if (activeHub.id === 'Q2') return v.category === 'orl' || v.operatingRooms.includes('Quirófano 2');
        if (activeHub.id === 'Q1') return v.category === 'q1_navegada' || v.category === 'transfer' || v.category === 'trauma';
        return false;
      })
    : [];

  return (
    <div className="space-y-6 pb-10">
      {/* ========================================================================= */}
      {/* 1. GRID OF THE 5 UNIFIED ROOM & SPECIALTY CARDS */}
      {/* ========================================================================= */}
      {!activeHub && (
        <div className="space-y-6">
          {/* Header */}
          <div className={`p-6 sm:p-8 rounded-3xl border transition-colors ${
            nightMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100/90 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  <Building2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>{language === 'es' ? 'Quirófano Central II & Quirófano de Urgencias II' : 'Erdiko II Ebakigela & Larrialdietako II Ebakigela'}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  {language === 'es' ? 'Quirófanos y Especialidades Quirúrgicas' : 'Ebakigela eta Espezialitate Kirurgikoak'}
                </h1>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                  {language === 'es'
                    ? 'Catálogo unificado por número de quirófano y especialidad. Selecciona una tarjeta para consultar tareas del celador, cirugías protocolizadas, preparación de mesa, normativa de accesorios y vídeos técnicos.'
                    : 'Ebakigela-zenbaki eta espezialitatearen araberako katalogo bateratua. Hautatu txartel bat zeladorearen lanak, ebakuntzak, mahaia, osagarriak eta bideoak ikusteko.'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={onNavigateToPreEntry}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white transition-colors flex items-center gap-1.5 shadow-2xs"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>{language === 'es' ? 'Transfer · Mesas' : 'Transferra'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* The 5 Main Visual Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {OR_HUBS.map((hub) => (
              <div
                key={hub.id}
                onClick={() => setSelectedHubId(hub.id)}
                className={`group cursor-pointer rounded-3xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between overflow-hidden ${
                  nightMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-blue-300 shadow-sm'
                }`}
              >
                <div>
                  {/* Card Header Strip */}
                  <div className={`p-5 bg-gradient-to-r ${hub.color} text-white flex items-center justify-between`}>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl sm:text-3xl font-black tracking-tight font-mono bg-white/20 backdrop-blur-xs px-3 py-1 rounded-2xl border border-white/20 shadow-xs">
                        {hub.roomLabel}
                      </span>
                      <div>
                        <h2 className="text-base sm:text-lg font-extrabold leading-tight">
                          {hub.specialtyLabel}
                        </h2>
                        <span className="text-[11px] text-white/80 font-medium block">
                          {hub.operatingRoomsText}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-white/80 group-hover:translate-x-1 group-hover:text-white transition-all shrink-0" />
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-4">
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                      {hub.description}
                    </p>

                    {/* Accessories rule badge */}
                    <div className="p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-[11px] space-y-1">
                      <span className="font-extrabold text-slate-800 dark:text-slate-200 block uppercase tracking-wider text-[10px]">
                        {language === 'es' ? 'Destino de Accesorios:' : 'Osagarrien Kokapena:'}
                      </span>
                      <p className="text-slate-600 dark:text-slate-400 font-medium leading-snug">
                        {hub.accessoriesRule}
                      </p>
                    </div>

                    {/* Key accessories pills */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
                        {language === 'es' ? 'Accesorios y Técnicas Principales:' : 'Osagarri Nagusiak:'}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {hub.keyAccessories.slice(0, 3).map((acc, aIdx) => (
                          <span
                            key={aIdx}
                            className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                          >
                            {acc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
                  <span>{language === 'es' ? 'Ver cirugías y ficha técnica' : 'Ikusi ebakuntzak eta fitxa'}</span>
                  <ArrowLeft className="w-3.5 h-3.5 rotate-180 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. DETAILED VIEW OF THE SELECTED OPERATING ROOM / SPECIALTY */}
      {/* ========================================================================= */}
      {activeHub && (
        <div className="space-y-6 animate-fadeIn">
          {/* Back Navigation Bar */}
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => setSelectedHubId(null)}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center gap-2 shadow-2xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{language === 'es' ? 'Volver a Quirófanos y Especialidades' : 'Itzuli Ebakigela eta Espezialitateetara'}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {activeHub.id === 'Q1' && (
                <button
                  onClick={() => setShowQ1Navegada(!showQ1Navegada)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-2xs ${
                    showQ1Navegada
                      ? 'bg-rose-800 text-white'
                      : 'bg-rose-600 hover:bg-rose-700 text-white'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>
                    {showQ1Navegada
                      ? (language === 'es' ? '← Volver a Q1 General' : '← Itzuli Q1 Orokorrera')
                      : (language === 'es' ? 'Cirugía Navegada · Q1' : 'Kirurgia Nabigatua · Q1')}
                  </span>
                </button>
              )}
              {activeHub.id === 'Q2' && (
                <button
                  onClick={() => setShowOrlEquipment(!showOrlEquipment)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-2xs ${
                    showOrlEquipment
                      ? 'bg-sky-800 text-white'
                      : 'bg-sky-600 hover:bg-sky-700 text-white'
                  }`}
                >
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>{showOrlEquipment ? (language === 'es' ? '← Volver a Q2 General' : '← Itzuli Q2 Orokorrera') : (language === 'es' ? 'Guía y Aparataje ORL (11 Equipos)' : 'ORL Gida eta Tresneria (11 Ekipo)')}</span>
                </button>
              )}
              {activeHub.id === 'Q5-Q6' && (
                <button
                  onClick={onNavigateToUrologyDoc}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors flex items-center gap-1.5 shadow-2xs"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{language === 'es' ? 'Guía Figuras 1-20 HUN' : 'NUO 1-20 Irudien Gida'}</span>
                </button>
              )}
              {activeHubVideos.length > 0 && (
                <button
                  onClick={() => onNavigateToVideo()}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white transition-colors flex items-center gap-1.5 shadow-2xs"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>{language === 'es' ? `Vídeos de esta área (${activeHubVideos.length})` : `Bideoak (${activeHubVideos.length})`}</span>
                </button>
              )}
            </div>
          </div>

          {/* Render dedicated sub-sections for Q1 Cirugía Navegada or Q2 ORL Equipment */}
          {activeHub.id === 'Q1' && showQ1Navegada ? (
            <Q1CirugiaNavegadaSection
              nightMode={nightMode}
              language={language}
              onBackToQ1={() => setShowQ1Navegada(false)}
            />
          ) : activeHub.id === 'Q2' && showOrlEquipment ? (
            <OrlEquipmentSection
              nightMode={nightMode}
              language={language}
              onBackToOrl={() => setShowOrlEquipment(false)}
            />
          ) : (
            <>
              {/* Banner of Selected Hub */}
              <div className={`p-6 sm:p-8 rounded-3xl border transition-colors ${
                nightMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className={`text-2xl sm:text-3xl font-black font-mono px-3.5 py-1.5 rounded-2xl text-white bg-gradient-to-r ${activeHub.color} shadow-sm`}>
                        {activeHub.roomLabel}
                      </span>
                      <div>
                        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                          {activeHub.specialtyLabel}
                        </h1>
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {activeHub.operatingRoomsText} · Hospital Universitario de Navarra
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                      {activeHub.description}
                    </p>
                  </div>

                  {/* Destination badge */}
                  <div className={`p-4 rounded-2xl border max-w-sm shrink-0 ${
                    activeHub.id === 'Q5-Q6'
                      ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-300 dark:border-purple-800'
                      : 'bg-blue-50 dark:bg-blue-950/40 border-blue-300 dark:border-blue-800'
                  }`}>
                    <span className="text-[10px] font-black uppercase tracking-wider block text-slate-700 dark:text-slate-300">
                      {language === 'es' ? 'Norma de Destino de Accesorios' : 'Osagarrien Kokapen Araua'}
                    </span>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white mt-1 leading-snug">
                      {activeHub.accessoriesRule}
                    </p>
                  </div>
                </div>

                {/* Quick Summary of celador duty in this OR */}
                <div className={`mt-6 p-4 rounded-2xl border text-xs leading-relaxed flex items-start gap-3 ${
                  nightMode ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}>
                  <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block mb-0.5">
                      {language === 'es' ? 'Cometido Específico del Celador en este Bloque:' : 'Zeladorearen Eginkizun Zehatza Eremu Honetan:'}
                    </span>
                    {activeHub.celadorDutySummary}
                  </div>
                </div>
              </div>

              {/* PRESENTATION CARD: QUIRÓFANO 1 · CIRUGÍA NAVEGADA (MESA DE CARBONO, LOOP-X & BRAINLAB) */}
              {activeHub.id === 'Q1' && (
                <div className="space-y-6">
                  <div className={`p-5 sm:p-7 rounded-3xl border transition-all ${
                    nightMode
                      ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950/30 border-rose-800/80'
                      : 'bg-gradient-to-br from-rose-50/70 via-white to-slate-50 border-rose-200 shadow-sm'
                  }`}>
                    <div className="flex flex-col lg:flex-row items-stretch gap-6">
                      {/* Left: Authentic Photo of Q1 Navigated Surgery Setup */}
                      <div
                        onClick={() => setSelectedPhotoModal({
                          src: `${import.meta.env.BASE_URL}${Q1_NAVEGADA_PHOTOS.portada.src}`,
                          title: language === 'es' ? 'Cirugía Navegada · Quirófano 1 · Hospital Universitario de Navarra' : 'Kirurgia Nabigatua · 1. Ebakigela · NUO',
                          subtitle: language === 'es' ? 'Mesa de carbono, transformador, sistema Loop-X y microscopio quirúrgico preparados en Q1.' : 'Karbonozko mahaia, transformadorea, Loop-X sistema eta mikroskopioa Q1ean prestatuta.'
                        })}
                        className="lg:w-5/12 relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 group cursor-pointer shadow-md shrink-0"
                      >
                        <img
                          src={`${import.meta.env.BASE_URL}${Q1_NAVEGADA_PHOTOS.portada.src}`}
                          alt="Cirugía Navegada Quirófano 1 HUN"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-4">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold text-white bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-white/20 flex items-center gap-1.5">
                              <Maximize2 className="w-3.5 h-3.5 text-rose-400" />
                              <span>{language === 'es' ? 'Tocar para ampliar foto' : 'Ukitu argazkia handitzeko'}</span>
                            </span>
                            <span className="text-[10px] font-bold text-rose-300 bg-rose-950/80 px-2 py-0.5 rounded-md border border-rose-800">
                              HUN Q1 · 21 Fotos
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Technical Summary & Direct Actions */}
                      <div className="lg:w-7/12 flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                              <Compass className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                              <span>{language === 'es' ? 'Protocolo de Actuación del Celador' : 'Zeladorearen Jarduketa Protokoloa'}</span>
                            </div>
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                              {language === 'es' ? 'Borrador · Pendiente de validación' : 'Zirriborroa · Balioztatzeke'}
                            </span>
                          </div>

                          <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
                            {language === 'es' ? 'Cirugía Navegada · Quirófano 1' : 'Kirurgia Nabigatua · 1. Ebakigela'}
                          </h3>

                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {language === 'es'
                              ? 'Guía práctica completa (12 apartados y 21 fotografías reales): preparación y traslado de la mesa de carbono desde maternal, transformador y mandos (MAQUET / GETINGE), accesorios (tríneo, alargaderas de Q2 y bracero), orientación para el Loop-X, neuronavegador Brainlab Curve, transferencias cama-mesa a prono, microscopio, tabla de límites y checklist previo interactivo.'
                              : 'Gida praktiko osoa (12 atal eta 21 benetako argazki): karbonozko mahaiaren lekualdatzea, transformadorea eta aginteak, osagarriak (lerak, Q2ko luzagarriak, bracero), Loop-X orientazioa, Brainlab Curve, zirkuitua eta checklist interaktiboa.'}
                          </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                          <button
                            onClick={() => setShowQ1Navegada(true)}
                            className="flex-1 py-3 px-4 rounded-xl text-xs font-extrabold bg-rose-600 hover:bg-rose-700 text-white transition-all shadow-sm flex items-center justify-center gap-2 group"
                          >
                            <Compass className="w-4 h-4" />
                            <span>{language === 'es' ? 'Abrir Protocolo Completo e Interactivo (12 Apartados)' : 'Protokolo Osoa Ireki (12 Atal)'}</span>
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </button>
                          <a
                            href={`${import.meta.env.BASE_URL}${Q1_NAVEGADA_PDF_URL}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-3 px-4 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5 shrink-0"
                          >
                            <FileText className="w-4 h-4 text-rose-600" />
                            <span>{language === 'es' ? 'Ver PDF' : 'Ikusi PDFa'}</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Vídeo práctico Q1: Desbloqueo, retirada y colocación de la pieza del cabecero de la mesa de carbono */}
                  <div className={`p-5 sm:p-7 rounded-3xl border transition-all ${
                    nightMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-rose-200 shadow-sm'
                  }`}>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      <div className="lg:col-span-5 space-y-2">
                        <div className="relative rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-md aspect-[9/16] max-h-[380px] mx-auto w-full flex items-center justify-center">
                          <video
                            src={`${import.meta.env.BASE_URL}${Q1_CABEZAL_VIDEO_URL}`}
                            controls
                            playsInline
                            preload="metadata"
                            className="w-full h-full object-contain bg-black"
                          />
                        </div>
                      </div>
                      <div className="lg:col-span-7 space-y-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                          <Video className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                          <span>{language === 'es' ? 'Vídeo Práctico · Q1 Cirugía Navegada' : 'Bideo Praktikoa · Q1 Kirurgia Nabigatua'}</span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-snug">
                          {language === 'es'
                            ? 'Retirada y Colocación de la Pieza del Cabecero en la Mesa de Carbono'
                            : 'Karbonozko Mahaiaren Burukoaren Pieza Kendu eta Jartzea'}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {language === 'es'
                            ? 'Demostración práctica en Quirófano 1 del sistema de desbloqueo lateral de la mesa de carbono para retirar la pieza desmontable por sus guías metálicas y volver a encajarla a ras y bloquearla sin holguras durante la preparación para cirugía navegada.'
                            : '1. Ebakigelako benetako erakustaldia: karbonozko mahaiaren alboko desblokeo-sistema pieza gida metalikoetatik ateratzeko eta berriro segurtasunez blokeatzeko.'}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                          {[
                            { es: 'Tirar del pomo lateral de desbloqueo y deslizar por los raíles con suavidad.', eu: 'Tiratu alboko desblokeo-eskutokitik eta irristatu astiro errailetatik.' },
                            { es: 'Confirmar el encaje a ras y bloqueo firme en ambos raíles sin holguras.', eu: 'Egiaztatu bi errailetan blokeo irmoa geratzen dela.' }
                          ].map((tip, tIdx) => (
                            <div
                              key={tIdx}
                              className={`p-3 rounded-xl border flex items-start gap-2 ${
                                nightMode ? 'bg-slate-950/70 border-slate-800 text-slate-200' : 'bg-rose-50/50 border-rose-200 text-slate-800'
                              }`}
                            >
                              <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                              <span>{language === 'es' ? tip.es : tip.eu}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* PRESENTATION CARD: QUIRÓFANO 2 (ORL) CON FOTOGRAFÍA PANORÁMICA DE LA SALA */}
              {activeHub.id === 'Q2' && (
                <>
                <div className={`p-5 sm:p-7 rounded-3xl border transition-all ${
                  nightMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <div className="flex flex-col lg:flex-row items-stretch gap-6">
                    {/* Left: Panoramic Photo of Q2 */}
                    <div 
                      onClick={() => setSelectedPhotoModal({
                        src: `${import.meta.env.BASE_URL}${ORL_PANORAMIC_PHOTO}`,
                        title: language === 'es' ? 'Presentación de Quirófano 2 (ORL) · Hospital Universitario de Navarra' : '2. Ebakigelaren Aurkezpena (ORL) · Nafarroako Unibertsitate Ospitalea',
                        subtitle: language === 'es' ? 'Identificación visual orientativa del Quirófano 2 de ORL: Carro de Suturas, Exoscopio, Microscopio Zeiss, Torre ORL, Consola Medtronic, Silla ORL y Láser Diodo DEKA.' : '2. Ebakigelaren identifikazio bisuala: Sutura-orga, Exoskopioa, Zeiss mikroskopioa, ORL dorrea, Medtronic kontsola eta DEKA laserra.'
                      })}
                      className="lg:w-7/12 relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 group cursor-pointer shadow-md shrink-0"
                    >
                      <img 
                        src={`${import.meta.env.BASE_URL}${ORL_PANORAMIC_PHOTO}`}
                        alt="Presentación Quirófano 2 ORL HUN"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-white bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-white/20 flex items-center gap-1.5">
                            <Maximize2 className="w-3.5 h-3.5 text-sky-400" />
                            <span>{language === 'es' ? 'Tocar para ampliar foto' : 'Ukitu argazkia handitzeko'}</span>
                          </span>
                          <span className="text-[10px] font-bold text-sky-300 bg-sky-950/80 px-2 py-0.5 rounded-md border border-sky-800">
                            HUN Q2 ORL
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Technical Description & Direct Access */}
                    <div className="lg:w-5/12 flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                          <Stethoscope className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                          <span>{language === 'es' ? 'Presentación Oficial de Quirófano 2' : '2. Ebakigelaren Aurkezpen Ofiziala'}</span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
                          {language === 'es' ? 'Sala Quirúrgica y Disposición de ORL' : 'ORL Ebakuntza Gela eta Antolaketa'}
                        </h3>

                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {language === 'es'
                            ? 'Guía reorganizada (5 nov 2026): los 11 equipos de ORL (incl. Carro de Suturas Q2, Láser de Diodo + pedal, Exoscopio con pantallas y Mesa soporte / Peso con almohadillado), distinción Láser DEKA vs Láser BLUE, circuito del celador de dentro, criterio Drª Uzcanga («Cuernos» y silla en Almacén 3), Microcirugía laríngea y Cirugía abierta de laringe (rodillo bajo omóplatos), traslado a Maternal (M4) y tabla resumen.'
                            : 'Gida berrantolatua: ORLeko 11 ekipoak, sutura-orga, diodo laserra, DEKA vs BLUE laserra, zeladorearen zirkuitua, posizioak eta Maternalera (M4) garraioa.'}
                        </p>
                      </div>

                      <div className="space-y-2 pt-2">
                        <div className="flex flex-col sm:flex-row gap-2">
                          <button
                            onClick={() => setShowOrlEquipment(true)}
                            className="flex-1 py-3 px-4 rounded-xl text-xs font-extrabold bg-sky-600 hover:bg-sky-700 text-white transition-all shadow-sm flex items-center justify-center gap-2 group"
                          >
                            <Stethoscope className="w-4 h-4" />
                            <span>{language === 'es' ? 'Abrir Guía y Aparataje Q2 (11 Equipos)' : 'ORLeko 11 Ekipoen Gida Ireki'}</span>
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </button>
                          <a
                            href={`${import.meta.env.BASE_URL}${ORL_GUIDE_PDF}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-3 px-4 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5 shrink-0"
                          >
                            <FileText className="w-4 h-4 text-sky-600" />
                            <span>{language === 'es' ? 'Ver PDF' : 'Ikusi PDFa'}</span>
                          </a>
                        </div>
                        <p className="text-[11px] text-center text-slate-500">
                          {language === 'es' ? 'Incluye 11 equipos, posiciones ORL, montaje «Cuernos», traslado M4 y tabla resumen' : '11 ekipo, posizioak, «Cuernos» muntaia, M4 garraioa eta laburpen taula barne'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3 Vídeos Prácticos de Posiciones en Q2 (ORL) */}
                <div className={`mt-6 p-5 sm:p-7 rounded-3xl border space-y-5 transition-all ${
                  nightMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-sky-200 shadow-sm'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                        <Video className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                        <span>{language === 'es' ? 'Vídeos Prácticos · Quirófano 2 (ORL)' : 'Bideo Praktikoak · 2. Ebakigela (ORL)'}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-snug">
                        {language === 'es'
                          ? 'Posicionamiento en Laringe Abierta, Microcirugía Laríngea y Cirugía TOUSS'
                          : 'Laringe Irekia, Mikrokirurgia eta TOUSS Posizioak'}
                      </h3>
                    </div>
                    <span className="text-xs font-bold px-3 py-1.5 rounded-xl bg-sky-50 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800 self-start sm:self-auto shrink-0">
                      3 Vídeos · HUN Q2
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {ORL_POSITION_VIDEOS.map((vid) => (
                      <div
                        key={vid.id}
                        className={`rounded-2xl border overflow-hidden flex flex-col justify-between ${
                          nightMode ? 'bg-slate-950/70 border-slate-800' : 'bg-sky-50/40 border-sky-200'
                        }`}
                      >
                        <div>
                          <div className="aspect-[4/3] bg-black border-b border-slate-800 overflow-hidden flex items-center justify-center">
                            <video
                              src={`${import.meta.env.BASE_URL}${vid.src}`}
                              controls
                              playsInline
                              preload="metadata"
                              className="w-full h-full object-contain bg-black"
                            />
                          </div>
                          <div className="p-4 space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                                {language === 'es' ? vid.badge : vid.badgeEu}
                              </span>
                              <span className="text-[10px] font-bold text-slate-500">{vid.duration}</span>
                            </div>
                            <h4 className="text-sm font-black text-slate-900 dark:text-white leading-snug">
                              {language === 'es' ? vid.title : vid.titleEu}
                            </h4>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                              {language === 'es' ? vid.description : vid.descriptionEu}
                            </p>
                          </div>
                        </div>
                        <div className="px-4 pb-4 space-y-1.5">
                          {vid.tips.map((tip, tIdx) => (
                            <div key={tIdx} className="flex items-start gap-1.5 text-[11px] text-slate-700 dark:text-slate-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                              <span>{language === 'es' ? tip.es : tip.eu}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                </>
              )}

          {/* VIDEO DESTACADO: QUIRÓFANOS 5 Y 6 · UROLOGÍA (POSICIONES QUIRÚRGICAS) */}
          {activeHub.id === 'Q5-Q6' && (
            <div className={`p-5 sm:p-7 rounded-3xl border transition-all ${
              nightMode
                ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 border-indigo-800/80'
                : 'bg-gradient-to-br from-indigo-50/70 via-white to-purple-50/50 border-indigo-200 shadow-sm'
            }`}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-6 space-y-2">
                  <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-black shadow-md border border-slate-800">
                    <video
                      src={UROLOGY_POSITIONS_VIDEO_URL}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain bg-black"
                    />
                  </div>
                </div>
                <div className="lg:col-span-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-100 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-800">
                      <Video className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      <span>{language === 'es' ? 'Vídeo Guía · Quirófanos 5 y 6 (Urología)' : 'Bideo Gida · 5 eta 6 Ebakigelak'}</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                      {UROLOGY_POSITIONS_VIDEO_DATA.duration}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-snug">
                    {language === 'es' ? UROLOGY_POSITIONS_VIDEO_DATA.title : UROLOGY_POSITIONS_VIDEO_DATA.titleEu}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {language === 'es' ? UROLOGY_POSITIONS_VIDEO_DATA.description : UROLOGY_POSITIONS_VIDEO_DATA.descriptionEu}
                  </p>
                  <div className="space-y-2 pt-1">
                    {UROLOGY_POSITIONS_VIDEO_DATA.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className={`p-2.5 rounded-xl border text-xs flex items-start gap-2 ${
                          nightMode ? 'bg-slate-950/70 border-slate-800 text-slate-200' : 'bg-white border-indigo-200/80 text-slate-800'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                        <span>{language === 'es' ? item.es : item.eu}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SPECIAL BANNER: PROTOCOLO CIRUGÍA DE HOMBRO EN SILLA DE PLAYA (Q7–Q8 TRAUMA) */}
          {activeHub.id === 'Q7-Q8' && (
            <div className={`p-5 sm:p-7 rounded-3xl border transition-all ${
              nightMode 
                ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/40 border-amber-800/80' 
                : 'bg-gradient-to-br from-amber-50/70 via-white to-orange-50/60 border-amber-300 shadow-sm'
            }`}>
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-amber-200/80 dark:border-amber-900/60">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                    <Sliders className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                    <span>{language === 'es' ? 'Protocolo Destacado · Quirófanos 7 y 8' : 'Protokolo Nabarmena · 7 eta 8 Ebakigelak'}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                    {language === 'es' 
                      ? 'Cirugía de Hombro · Preparación de Mesa de Playa (Silla de Playa - TruSystem 7500)' 
                      : 'Sorbalda Kirurgia · Hondartza Aulkiaren Prestaketa (TruSystem 7500)'}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                    {language === 'es'
                      ? 'Procedimiento oficial del bloque quirúrgico HUN para intervenciones de artroscopia de hombro y manguito rotador. Montaje del módulo de hombro, desacople del casco, anclaje de espalda y fijación cefálica.'
                      : 'NUO ebakuntza-blokeko protokolo ofiziala sorbalda-artroskopia eta mahuka-konponketarako. Sorbalda-moduluaren muntaia, kaskoa askatzea eta buru-finkapena.'}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-3 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 font-bold text-xs border border-amber-300 dark:border-amber-800">
                    06:48 · Vídeo Oficial
                  </span>
                </div>
              </div>

              {/* CRITICAL SAFETY WARNING (MANDATORY HUN RULE) - Muted, professional tone */}
              <div className="mt-4 p-4 rounded-2xl bg-slate-800/90 dark:bg-slate-900 border border-slate-700/80 text-slate-200 shadow-sm flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold tracking-wider uppercase text-amber-300">
                    {language === 'es' ? '¡PASO CRÍTICO MANDATORIO DE SEGURIDAD!' : 'URRATS KRITIKO DERRIGORREZKOA!'}
                  </h4>
                  <p className="text-xs leading-relaxed font-normal text-slate-300">
                    {language === 'es'
                      ? 'Al finalizar la cirugía y ANTES de pulsar el cero en el mando de la mesa para bajar al paciente a plano, es OBLIGATORIO aflojar el casco y retirar el soporte de mentón. Al hacer el cero, la cabeza desciende directamente a la colchoneta; no soltarlo lesionaría las vértebras cervicales.'
                      : 'Kirurgia amaitzean eta agintean zeroa sakatu AURRETIK pazientea posizio horizontalera jaisteko, DERRIGORREZKOA da kaskoa askatzea eta kokotseko euskarria kentzea. Zeroa egitean burua koltxonetara jaisten da; askatu ezean zerbikalak kalte ditzake.'}
                  </p>
                </div>
              </div>

              {/* Two Column Layout: Embedded Video Player + Step by Step Guide */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5 items-start">
                {/* Left: Video Player */}
                <div className="lg:col-span-7 space-y-2">
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-md border border-slate-800">
                    <video
                      src={`${import.meta.env.BASE_URL}assets/aistudio/Mesa_de_Playa_0672cadf.mp4`}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain bg-black"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 px-1 font-medium">
                    <span>{language === 'es' ? 'Vídeo oficial facilitado por Palex Medical' : 'Palex Medical-ek emandako bideo ofiziala'}</span>
                    <span>TruSystem 7500 · Quirófano 7 y 8</span>
                  </div>
                </div>

                {/* Right: Step by Step Practical Instructions */}
                <div className="lg:col-span-5 space-y-3 text-xs">
                  <h4 className="font-extrabold uppercase tracking-wide text-amber-900 dark:text-amber-300 text-[11px] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                    <span>{language === 'es' ? 'Pasos de Montaje de la Silla de Playa:' : 'Hondartza Aulkiaren Muntaketa Urratsak:'}</span>
                  </h4>

                  <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
                    {[
                      { es: 'Retirar la placa de cabeza estándar de la mesa quirúrgica.', eu: 'Kendu mahaiaren buru-plaka estandarra.' },
                      { es: 'Acercar el carrito de hombro. El sistema viene sujeto por gravedad en la pieza central.', eu: 'Hurbildu sorbalda-orga. Erdiko piezan grabitatez eusten da.' },
                      { es: 'Paso 1: Desconectar el casco aflojando la palomilla y deslizando hacia arriba.', eu: '1. urratsa: Aska kaskoa tximeleta-torlojua askatuz eta gorantz irristatuz.' },
                      { es: 'Paso 2: Encajar los ganchos de la sección de espalda desde la parte frontal de la mesa.', eu: '2. urratsa: Lotu bizkarraldeko kakoak aurrealdeko zatitik.' },
                      { es: 'Reconectar el casco deslizándolo hasta escuchar el clic sonoro y apretar palomilla.', eu: 'Berriz sartu kaskoa klika entzun arte eta estutu tximeleta-torlojua.' },
                      { es: 'Ajustar almohadillas acolchadas de frente y mentón según la estatura del paciente.', eu: 'Egokitu bekokiko eta kokotseko kuxin bigunak pazientearen arabera.' },
                      { es: 'Colocar soporte de brazo (dispositivo Sure-Lok con una sola palanca o rótula 3D).', eu: 'Jarri beso-euskarria (Sure-Lok edo 3D errotula).' },
                      { es: 'Destino final: tras desinfección, los accesorios se guardan en el mueble del antequirófano Q7-8.', eu: 'Osagarriak garbitu ondoren Q7-8ko aurre-ebakigelako altzarian gordetzen dira.' }
                    ].map((step, sIdx) => (
                      <div 
                        key={sIdx}
                        className={`p-2.5 rounded-xl border flex items-start gap-2.5 ${
                          nightMode ? 'bg-slate-950/70 border-slate-800 text-slate-200' : 'bg-white border-amber-200/70 text-slate-800 shadow-2xs'
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200 text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
                          {sIdx + 1}
                        </span>
                        <span className="leading-snug">{language === 'es' ? step.es : step.eu}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Related Video Tutorial Cards (if available for this room) */}
          {activeHubVideos.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Video className="w-4 h-4 text-red-600" />
                <span>{language === 'es' ? 'Tutoriales en Vídeo Disponibles para este Quirófano' : 'Eskuragarri dauden Bideo-Tutorialak'}</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {activeHubVideos.map((video) => (
                  <div
                    key={video.id}
                    onClick={() => onNavigateToVideo(video.id)}
                    className={`cursor-pointer p-3.5 rounded-2xl border transition-all hover:shadow-md flex items-center justify-between gap-3 ${
                      nightMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-red-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                        <Play className="w-4 h-4 fill-white ml-0.5" />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                          {language === 'es' ? video.title : video.titleEu}
                        </h3>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {video.duration} · {video.badge}
                        </span>
                      </div>
                    </div>
                    <ArrowLeft className="w-3.5 h-3.5 rotate-180 text-slate-400 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Protocols List for this Operating Room */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-blue-600" />
                  <span>{language === 'es' ? 'Cirugías y Protocolos de Mesa' : 'Ebakuntzak eta Mahaiko Protokoloak'}</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {language === 'es'
                    ? `${activeSpecialtyProtocols.length} intervenciones protocolizadas para ${activeHub.roomLabel}`
                    : `${activeSpecialtyProtocols.length} ebakuntza erregistratuta ${activeHub.roomLabel} eremuan`}
                </p>
              </div>
            </div>

            {/* List of Protocols */}
            <div className="space-y-3">
              {activeSpecialtyProtocols.map((protocol) => {
                const isExpanded = expandedSurgeryId === protocol.id;
                return (
                  <div
                    key={protocol.id}
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      nightMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-2xs'
                    }`}
                  >
                    <div
                      onClick={() => setExpandedSurgeryId(isExpanded ? null : protocol.id)}
                      className="p-4 sm:p-5 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${activeHub.badgeColor}`}>
                            {protocol.operatingRoom}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{protocol.estimatedDuration}</span>
                          </span>
                        </div>

                        <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                          {language === 'es' ? protocol.name : (protocol.nameEu || protocol.name)}
                        </h3>

                        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                          {language === 'es' ? protocol.summary : (protocol.summaryEu || protocol.summary)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-center">
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 hidden sm:inline">
                          {isExpanded ? (language === 'es' ? 'Ocultar' : 'Itxi') : (language === 'es' ? 'Ver detalles' : 'Ikusi')}
                        </span>
                        <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                      </div>
                    </div>

                    {/* Expanded Surgery Technical Details */}
                    {isExpanded && (
                      <div className="p-5 border-t border-slate-100 dark:border-slate-800 space-y-5 bg-slate-50/50 dark:bg-slate-950/30 text-xs">
                        {/* 1. Posición Anatómica */}
                        <div className="space-y-2">
                          <h4 className="font-extrabold text-blue-700 dark:text-blue-400 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                            <Layers className="w-3.5 h-3.5" />
                            <span>{t.positionSection}</span>
                          </h4>
                          <div className={`p-3.5 rounded-xl border ${
                            nightMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                          }`}>
                            <span className="font-bold text-slate-900 dark:text-white block mb-1">
                              {language === 'es' ? protocol.position.name : (protocol.position.nameEu || protocol.position.name)}
                            </span>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                              {language === 'es' ? protocol.position.description : (protocol.position.descriptionEu || protocol.position.description)}
                            </p>

                            {protocol.position.pointsOfAttention && protocol.position.pointsOfAttention.length > 0 && (
                              <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 space-y-1">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Puntos Clave:</span>
                                {protocol.position.pointsOfAttention.map((pt, pIdx) => (
                                  <div key={pIdx} className="flex items-start gap-1.5 text-slate-700 dark:text-slate-300">
                                    <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                                    <span>{pt}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* 2. Mesa y Accesorios */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Configuración de Mesa */}
                          <div className="space-y-2">
                            <h4 className="font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                              <Sliders className="w-3.5 h-3.5" />
                              <span>{t.preparationTableSection}</span>
                            </h4>
                            <div className={`p-3 rounded-xl border h-full ${
                              nightMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                            }`}>
                              <p className="text-slate-700 dark:text-slate-300">
                                {protocol.tableSetup.configuration}
                              </p>
                              {protocol.tableSetup.transferNotes && (
                                <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-1.5">
                                  <strong>Transfer:</strong> {protocol.tableSetup.transferNotes}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Accesorios Requeridos */}
                          <div className="space-y-2">
                            <h4 className="font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              <span>{t.accessoriesSection}</span>
                            </h4>
                            <div className={`p-3 rounded-xl border h-full space-y-1.5 ${
                              nightMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                            }`}>
                              {protocol.requiredAccessories.map((acc) => (
                                <div key={acc.id} className="text-[11px] text-slate-700 dark:text-slate-300">
                                  <span className="font-bold">• {language === 'es' ? acc.name : (acc.nameEu || acc.name)}</span>
                                  {acc.cleaningDestinationNote && (
                                    <span className="text-[10px] text-slate-500 block pl-2">{acc.cleaningDestinationNote}</span>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Action: Add to portfolio */}
                        {onAddToPortfolio && (
                          <div className="pt-2 flex justify-end">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onAddToPortfolio(protocol);
                              }}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white transition-colors flex items-center gap-1.5 shadow-2xs"
                            >
                              <ShieldCheck className="w-3.5 h-3.5" />
                              <span>{t.addToPortfolio}</span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
            </>
          )}
        </div>
      )}

      {/* Lightbox Modal for Photo View */}
      {selectedPhotoModal && (
        <div 
          onClick={() => setSelectedPhotoModal(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xs flex items-center justify-center p-2 sm:p-6 animate-in fade-in duration-200"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[94vh] flex flex-col rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl"
          >
            <div className="p-3.5 border-b border-slate-800 flex items-center justify-between text-white bg-slate-950">
              <div className="min-w-0 pr-3">
                <span className="text-xs sm:text-sm font-bold block truncate">
                  {selectedPhotoModal.title}
                </span>
                {selectedPhotoModal.subtitle && (
                  <span className="text-[11px] text-slate-400 block truncate">
                    {selectedPhotoModal.subtitle}
                  </span>
                )}
              </div>
              <button 
                onClick={() => setSelectedPhotoModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 shrink-0 min-h-[36px] min-w-[36px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-auto p-2 bg-black flex items-center justify-center min-h-[50vh]">
              <img 
                src={selectedPhotoModal.src} 
                alt={selectedPhotoModal.title} 
                className="max-h-[80vh] w-auto max-w-full object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
