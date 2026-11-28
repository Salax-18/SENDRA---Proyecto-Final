import type { RouteData } from '../components/routes/RouteCard/RouteCard';

import lagunaNegra from '../assets/images/routes/laguna-negra.jpeg';
import nevadoSantaIsabel from '../assets/images/routes/nevado-santa-isabel.jpeg';
import cascada3H from '../assets/images/routes/cascada-3h.jpeg';
import cascadaAleman from '../assets/images/routes/cascada-el-aleman.jpeg';
import picoLoro from '../assets/images/routes/pico-de-loro.jpeg';

export const routes: (RouteData & {
  coordinates?: { latitude: number; longitude: number }[];
})[] = [
  {
      id: 1,
      name: 'Páramo de la Laguna Negra',
      location: 'Tenerife, Palmira, Colombia',
      difficulty: 'Intermedio-alto',
      distance: 13.5,
      elevation: 980,
      altitude: 3800,
      image: lagunaNegra,
      description: 'La Laguna Negra, ubicada en el páramo de Las Domínguez, Rodeada por frailejones, montañas y una naturaleza característica de los ecosistemas de alta montaña, esta ruta ofrece una experiencia ideal para los amantes de la naturaleza y la aventura.El recorrido inicia en el corregimiento de Tenerife, en el municipio de El Cerrito. Desde la ciudad de Cali, el trayecto por carretera toma cerca de dos horas hasta este punto, donde inicia la caminata hacia la laguna.',

coordinates: [
  { latitude: 3.72704689987467, longitude: -76.07756236417221 },
  { latitude: 3.72940034900559, longitude: -76.08599238138983 },
  { latitude: 3.72858118938851, longitude: -76.08946985129087 },
  { latitude: 3.72418641157287, longitude: -76.09307992521597 },
  { latitude: 3.72440265858629, longitude: -76.09642096873665 },
  { latitude: 3.72394889068672, longitude: -76.10027147490688 },
  { latitude: 3.72528922553797, longitude: -76.10318083234269 },
  { latitude: 3.72326862125708, longitude: -76.10509119327637 },
  { latitude: 3.72681655398624, longitude: -76.10674660089069 },
  { latitude: 3.72862230165014, longitude: -76.10782501324256 },
  { latitude: 3.72928756269734, longitude: -76.10972391793395 },
  { latitude: 3.72845728023016, longitude: -76.11086446604013 }
]

  },
  {
      id: 2,
      name: 'Nevado Santa Isabel',
      location: 'Parque Nacional Natural Los Nevados',
      difficulty: 'Alto',
      distance: 16,
      elevation: 4965,
      altitude: 4965,
      image: nevadoSantaIsabel,
      description: 'El Nevado de Santa Isabel (conocido en lengua indígena como Poleka Kasué, "Doncella de la Montaña") es un complejo volcánico y glaciar ubicado en la Cordillera Central de Colombia, dentro del Parque Nacional Natural Los Nevados',

coordinates: [
  { latitude: 4.83808066010166, longitude: -75.38270883510513 },
  { latitude: 4.83521582787434, longitude: -75.38262693880908 },
  { latitude: 4.83377784779137, longitude: -75.38287178161399 },
  { latitude: 4.83213511984227, longitude: -75.37774280075367 },
  { latitude: 4.82976261582368, longitude: -75.37418294744253 },
  { latitude: 4.82533015456426, longitude: -75.37045603272317 },
  { latitude: 4.82170097927544, longitude: -75.37247524710826 },
  { latitude: 4.81984367949967, longitude: -75.37244588781488 },
  { latitude: 4.81766745019253, longitude: -75.37037718685713 },
  { latitude: 4.81704853574535, longitude: -75.36724128775714 }
]

      
  },
  {
      id: 3,
      name: 'Cascada 3H',
      location: 'Villa Carmelo, Cali, Colombia',
      difficulty: 'Intermedio',
      distance: 13,
      elevation: 400,
      altitude: 2000,
      image: cascada3H,
      description: 'La Cascada 3H es un atractivo natural de senderismo ubicado en el corregimiento de Villacarmelo, en la zona rural de Cali, cerca del Parque Nacional Natural Los Farallones de Cali. e caracteriza por sus caídas de agua en medio del bosque andino y de niebla, asociadas a las fuentes hídricas del nacimiento del río Meléndez.',

coordinates: [
  { latitude: 3.37811214754681, longitude: -76.61681799718707 },
  { latitude: 3.37512624614752, longitude: -76.62094170206240 },
  { latitude: 3.36950360512275, longitude: -76.62364199662477 },
  { latitude: 3.36895476356010, longitude: -76.62982253297206 },
  { latitude: 3.36747095988621, longitude: -76.63387971835745 },
  { latitude: 3.36394051436278, longitude: -76.63582000919172 },
  { latitude: 3.35890731108331, longitude: -76.63701961086598 },
  { latitude: 3.35792459162101, longitude: -76.63986815202099 },
  { latitude: 3.35779390268678, longitude: -76.64282660479340 },
  { latitude: 3.35651864816007, longitude: -76.64597639706693 },
  { latitude: 3.35656481550358, longitude: -76.64674155639349 }
]

  },
  {
      id: 4,
      name: 'Cascada El Alemán',
      location: 'Villa Carmelo, Cali, Colombia',
      difficulty: 'Básico',
      distance: 5,
      elevation: 200,
      altitude: 1500,
      image: cascadaAleman,
      description: 'La Cascada El Alemán es una caída de agua ubicada en el corregimiento de Villacarmelo, en la zona rural de Cali. La dificultad va de básica a moderada, con tramos de ascenso, zonas húmedas o resbalosas y cruces o pasos cerca del agua.',

coordinates: [
  { latitude: 3.37791576659265, longitude: -76.61716273092343 },
  { latitude: 3.37605619360452, longitude: -76.61954031768195 },
  { latitude: 3.37514673259280, longitude: -76.62176440327585 },
  { latitude: 3.37412930478493, longitude: -76.62335077010594 },
  { latitude: 3.37174167976125, longitude: -76.62352171411841 },
  { latitude: 3.37065773923890, longitude: -76.62548757801449 },
  { latitude: 3.36879219841685, longitude: -76.62933457229015 },
  { latitude: 3.36814301217752, longitude: -76.63147682910524 },
  { latitude: 3.36813930229359, longitude: -76.63318417635180 },
  { latitude: 3.36968163555892, longitude: -76.63615941394931 }
]

  },
 {
  id: 5,
  name: 'Pico de Loro',
  location: 'Farallones de Cali, Colombia',
  difficulty: 'Medio-alto',
  distance: 9,
  elevation: 800,
  altitude: 2860,
  image: picoLoro,
  description: 'También conocido como Pico del Oro, es un cerro emblemático en el corregimiento de Pance, dentro del Parque Nacional Natural Farallones de Cali.',
  coordinates: [
    { latitude: 3.318063407820276, longitude: -76.63782444932683 },
    { latitude: 3.316522919408667, longitude: -76.64045055645477 },
    { latitude: 3.315110568407381, longitude: -76.64073752974626 },
    { latitude: 3.314601108285448, longitude: -76.64187858904053 },
    { latitude: 3.313952674232854, longitude: -76.64233327999179 },
    { latitude: 3.311464378599815, longitude: -76.63989084184705 },
    { latitude: 3.309521192133963, longitude: -76.64255809020145 },
    { latitude: 3.308941530168322, longitude: -76.64409169812791 },
    { latitude: 3.306195469036829, longitude: -76.64502747905101 },
    { latitude: 3.304668054989, longitude: -76.64602888250215 },
    { latitude: 3.304290211074365, longitude: -76.64780314053382 },
    { latitude: 3.301283621824835, longitude: -76.64867671735985 }
  ]
  },
];
