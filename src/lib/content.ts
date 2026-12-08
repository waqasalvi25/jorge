/**
 * Narrative content. Kept qualitative on purpose: no statistics or results are stated
 * unless they are well-established historical facts (launch years, mission names).
 * Items marked `placeholder` are awaiting wording from the source document.
 */

export const HOME_TIMELINE = [
  {
    year: '1960s',
    title: 'Early ideas & astronaut photographs',
    body: 'Photographs taken by astronauts revealed Earth as a single, connected system and sparked the idea that space could be a vantage point for studying our planet.',
  },
  {
    year: '1960',
    title: 'TIROS takes flight',
    body: 'The first TIROS satellite was launched, returning television images of cloud cover from orbit and opening the era of observing Earth from space.',
  },
  {
    year: '1970s',
    title: 'Seasat & new observations',
    body: 'Seasat and other developments demonstrated that instruments in orbit could observe the ocean surface, its winds and its waves.',
  },
  {
    year: '1989',
    title: 'Mission to Planet Earth',
    body: 'Mission to Planet Earth was officially initiated, framing Earth as a planet to be studied as a whole, with a coordinated program of satellites.',
  },
  {
    year: '1990s →',
    title: 'A global perspective',
    body: 'Successive missions brought major advances in Earth observation, building long records of the oceans, atmosphere, ice and land.',
  },
]

export const UNDERSTANDING = [
  {
    id: 'oceans',
    eyebrow: 'Chapter I',
    title: 'Our Oceans',
    body: 'From orbit, satellites observe the height, temperature, color and salinity of the sea surface — revealing currents, eddies and life across entire ocean basins that ships alone could never cover.',
    image: '/images/oceans.png',
    alt: 'Swirling turquoise ocean currents seen from orbit',
    signals: ['Surface height', 'Temperature', 'Ocean color', 'Salinity'],
  },
  {
    id: 'atmosphere',
    eyebrow: 'Chapter II',
    title: 'Our Atmosphere',
    body: 'Instruments sounding the atmosphere layer by layer help us follow clouds, water vapor, temperature and greenhouse gases — the information behind modern weather forecasting and climate research.',
    image: '/images/atmosphere.png',
    alt: 'The thin blue limb of the atmosphere at sunrise from orbit',
    signals: ['Temperature profiles', 'Water vapor', 'Clouds', 'Carbon dioxide'],
  },
  {
    id: 'land',
    eyebrow: 'Chapter III',
    title: 'Our Land',
    body: 'Imaging the land surface over decades shows how forests, farmland, cities, rivers and ice change — giving a consistent record of a planet in motion.',
    image: '/images/land.png',
    alt: 'River delta and farmland in false color from orbit',
    signals: ['Land cover', 'Ice elevation', 'Surface water', 'Fire'],
  },
]

export const BREAKTHROUGHS = [
  { title: 'Marine Heatwaves', body: 'Continuous sea surface temperature records make it possible to identify and follow periods of unusual ocean warming.', tag: 'Ocean temperature' },
  { title: 'Sea Level Rise', body: 'Satellite altimetry provides a consistent, global view of how the height of the ocean surface changes over time.', tag: 'Altimetry' },
  { title: 'Ocean Salinity', body: 'Measuring salt at the sea surface from space helps trace the water cycle between ocean, atmosphere and land.', tag: 'Salinity' },
  { title: 'Atmospheric Carbon Dioxide', body: 'Space-based observations help map greenhouse gases in the atmosphere and how they vary around the globe.', tag: 'Atmosphere' },
  { title: 'Ocean Color and Biology', body: 'The color of the ocean reveals phytoplankton — the base of the marine food web — at the scale of entire basins.', tag: 'Ocean color' },
  { title: 'Wildfires', body: 'Satellites detect active fires and burn scars, helping track where fires occur and how landscapes recover.', tag: 'Land' },
  { title: 'River Discharge', body: 'Measuring surface water from orbit opens a new window on how rivers, lakes and reservoirs move and store water.', tag: 'Surface water' },
]

export type DiagramKind =
  | 'altimetry'
  | 'imaging'
  | 'scatterometry'
  | 'color'
  | 'thermal'
  | 'salinity'
  | 'sounding'
  | 'gravity'
  | 'laser'
  | 'sar'
  | 'swath'
  | 'spectrum'

export type Mission = {
  id: string
  name: string
  short: string
  era: string
  image?: string
  diagram: DiagramKind
  observes: string
  matters: string
  contribution: string
}

export const MISSIONS: Mission[] = [
  {
    id: 'altimetry',
    name: 'Altimetry',
    short: 'Ocean surface height',
    era: 'Seasat · TOPEX/Poseidon · Jason',
    diagram: 'altimetry',
    observes: 'A radar altimeter sends pulses straight down and times their return from the sea surface. Combined with precise knowledge of the satellite\u2019s orbit, this gives the height of the ocean surface.',
    matters: 'Ocean surface height reflects currents, eddies, tides and the heat stored in the ocean, and its long-term change tracks sea level.',
    contribution: 'TOPEX/Poseidon and its successors established a continuous global record of sea surface height, transforming the study of ocean circulation and sea level.',
  },
  {
    id: 'landsat',
    name: 'Landsat',
    short: 'Earth\u2019s land surface',
    era: 'Since 1972',
    image: '/images/mission-landsat.png',
    diagram: 'imaging',
    observes: 'Multispectral imagers record reflected sunlight in several wavelength bands as the satellite passes over the land surface.',
    matters: 'Different surfaces — vegetation, water, soil, cities — reflect light differently, so these images reveal land cover and how it changes.',
    contribution: 'Landsat provides the longest continuous space-based record of Earth\u2019s land surface, used for agriculture, forestry, water resources and urban growth.',
  },
  {
    id: 'scatterometry',
    name: 'Scatterometry',
    short: 'Winds over the ocean',
    era: 'Seasat · QuikSCAT',
    diagram: 'scatterometry',
    observes: 'A scatterometer measures how strongly radar energy is scattered back by small wind-driven ripples on the sea surface.',
    matters: 'The strength and direction of that backscatter relate to the speed and direction of winds just above the ocean.',
    contribution: 'Scatterometers provide global maps of ocean surface winds that drive currents, waves and the exchange of heat between ocean and atmosphere.',
  },
  {
    id: 'czcs',
    name: 'Ocean Color (CZCS)',
    short: 'Life in the sea',
    era: 'Nimbus-7 · 1978',
    image: '/images/oceans.png',
    diagram: 'color',
    observes: 'The Coastal Zone Color Scanner measured the color of sunlight reflected from the upper ocean.',
    matters: 'Chlorophyll in phytoplankton changes the ocean\u2019s color, so color is a window on the biology of the sea.',
    contribution: 'CZCS demonstrated that ocean biology could be observed from space, paving the way for later ocean color missions.',
  },
  {
    id: 'sst',
    name: 'Sea Surface Temperature',
    short: 'The ocean\u2019s skin',
    era: 'Infrared & microwave radiometers',
    diagram: 'thermal',
    observes: 'Radiometers measure infrared and microwave radiation emitted by the sea surface, which depends on its temperature.',
    matters: 'Sea surface temperature shapes weather, storms, marine ecosystems and the exchange of heat with the atmosphere.',
    contribution: 'Decades of satellite measurements, combined internationally through efforts such as GHRSST, provide a global view of the ocean surface temperature.',
  },
  {
    id: 'salinity',
    name: 'Salinity',
    short: 'Salt and the water cycle',
    era: 'SMOS · Aquarius · SMAP',
    diagram: 'salinity',
    observes: 'L-band microwave radiometers sense natural emission from the sea surface that depends on its salt content.',
    matters: 'Surface salinity reflects evaporation, rainfall, river runoff and ice melt — the ocean side of the global water cycle.',
    contribution: 'Satellite salinity measurements gave the first global views of sea surface salinity and its variability.',
  },
  {
    id: 'airs',
    name: 'Atmospheric Infrared Sounder (AIRS)',
    short: 'The atmosphere in layers',
    era: 'Aqua · 2002',
    image: '/images/mission-airs.png',
    diagram: 'sounding',
    observes: 'AIRS measures infrared radiation in a very large number of spectral channels, each sensitive to a different height in the atmosphere.',
    matters: 'From these channels, vertical profiles of temperature and water vapor — and information on trace gases — can be retrieved.',
    contribution: 'AIRS data support weather forecasting and research on the atmosphere, clouds and greenhouse gases.',
  },
  {
    id: 'grace',
    name: 'Gravity Recovery and Climate Experiment (GRACE)',
    short: 'Weighing water',
    era: 'GRACE · GRACE-FO',
    image: '/images/mission-grace.png',
    diagram: 'gravity',
    observes: 'Two satellites fly in formation and continuously measure the distance between them with great precision.',
    matters: 'As they pass over regions with more or less mass, the separation changes slightly — revealing changes in Earth\u2019s gravity field caused by moving water and ice.',
    contribution: 'GRACE made it possible to track changes in ice sheets, groundwater and ocean mass from space.',
  },
  {
    id: 'icesat',
    name: 'ICESat',
    short: 'Ice from a laser',
    era: 'ICESat · ICESat-2',
    image: '/images/mission-icesat.png',
    diagram: 'laser',
    observes: 'A laser altimeter fires pulses of light at the surface and times their return to measure surface elevation.',
    matters: 'Changes in the height of ice sheets, glaciers and sea ice reveal how polar ice is changing.',
    contribution: 'ICESat missions measure ice elevation and thickness, as well as forest canopy height.',
  },
  {
    id: 'sar',
    name: 'Synthetic Aperture Radar (SAR)',
    short: 'Seeing through clouds',
    era: 'Seasat onward',
    diagram: 'sar',
    observes: 'SAR transmits radar pulses from the side of the spacecraft and combines echoes along the orbit to form high-resolution images.',
    matters: 'Radar works day and night and through clouds, imaging waves, sea ice, oil slicks, ground motion and flooding.',
    contribution: 'Seasat carried the first civilian spaceborne SAR, opening a technique now used widely across Earth science.',
  },
  {
    id: 'swot',
    name: 'Surface Water and Ocean Topography (SWOT)',
    short: 'Oceans, rivers & lakes',
    era: 'Launched 2022',
    image: '/images/mission-swot.png',
    diagram: 'swath',
    observes: 'A radar interferometer measures water surface height across a wide swath rather than a single line beneath the satellite.',
    matters: 'This reveals small-scale ocean features and the heights of rivers, lakes and reservoirs.',
    contribution: 'SWOT provides a new, two-dimensional view of Earth\u2019s surface water and fine-scale ocean topography.',
  },
  {
    id: 'pace',
    name: 'Plankton, Aerosol, Cloud, ocean Ecosystem (PACE)',
    short: 'Color of a living ocean',
    era: 'Launched 2024',
    image: '/images/mission-pace.png',
    diagram: 'spectrum',
    observes: 'PACE carries a hyperspectral ocean color instrument that measures the ocean\u2019s color across a continuous spectrum, along with polarimeters for aerosols and clouds.',
    matters: 'A fuller spectrum helps distinguish different communities of phytoplankton and the particles in the atmosphere above them.',
    contribution: 'PACE extends the ocean color record and connects ocean biology with aerosols and clouds.',
  },
]

export const FEATURED_MISSION_IDS = ['landsat', 'grace', 'icesat', 'swot', 'pace', 'airs']

export const JOURNEY = [
  {
    id: 'photographs',
    period: '1960s',
    title: 'Early astronaut photographs of Earth',
    body: 'Hand-held photographs taken by astronauts showed oceans, clouds and continents as a single, interconnected whole. These images suggested that space could become a powerful vantage point for studying the planet.',
    rotation: 0,
  },
  {
    id: 'conferences',
    period: 'Mid-1960s',
    title: 'NASA conferences on oceanography from space',
    body: 'Scientists and engineers met to ask what could be learned about the ocean from orbit — which ocean properties might be measured, and which instruments could measure them.',
    rotation: 1.2,
  },
  {
    id: 'tiros',
    period: '1960',
    title: 'The TIROS satellite program',
    body: 'TIROS satellites returned television images of clouds from orbit, demonstrating that satellites could observe Earth\u2019s weather systems routinely.',
    rotation: 2.3,
  },
  {
    id: 'seasat',
    period: '1978',
    title: 'Seasat and satellite ocean observations',
    body: 'Seasat was dedicated to observing the ocean. It carried an altimeter, a scatterometer and a synthetic aperture radar, demonstrating techniques that shaped decades of later missions.',
    rotation: 3.4,
  },
  {
    id: 'topex',
    period: '1992',
    title: 'TOPEX/Poseidon and the measurement of sea level',
    body: 'A partnership between NASA and the French space agency CNES, TOPEX/Poseidon measured sea surface height with unprecedented accuracy and started a continuous altimetry record.',
    rotation: 4.4,
  },
  {
    id: 'mtpe',
    period: '1989',
    title: 'Mission to Planet Earth',
    body: 'Mission to Planet Earth brought NASA\u2019s Earth science efforts together, treating the oceans, atmosphere, ice and land as one interacting system to be studied from space.',
    rotation: 5.3,
  },
  {
    id: 'eos',
    period: '1990s–2000s',
    title: 'The Earth Observing System',
    body: 'The Earth Observing System introduced a series of coordinated satellites, including Terra and Aqua, designed to make long-term, complementary measurements of the Earth system.',
    rotation: 6.2,
  },
  {
    id: 'evolution',
    period: 'Today',
    title: 'The evolution of Earth science missions',
    body: 'Missions such as GRACE, ICESat, SWOT and PACE continue to add new kinds of measurements, extending records and opening entirely new views of how our planet works.',
    rotation: 7.2,
  },
]

export const PEOPLE = [
  {
    name: 'Dr. W. Stanley Wilson',
    role: 'Satellite oceanography',
    body: 'Long associated with NASA\u2019s oceanography program, Dr. Wilson helped champion the use of satellites to observe the ocean and the missions that followed.',
    placeholder: 'Specific roles, dates and quotes to be added from the source document.',
  },
  {
    name: 'Dr. Sally Ride',
    role: 'Astronaut & visionary',
    body: 'The first American woman in space, Dr. Ride later led a 1987 NASA report, \u201cLeadership and America\u2019s Future in Space,\u201d which recommended a Mission to Planet Earth.',
    placeholder: 'Additional context and quotes to be added from the source document.',
  },
]
