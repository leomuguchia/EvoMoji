// src/data/gameData.ts

export const EMOJIS: Record<string, {
  id: string;
  symbol: string;
  name: string;
  isBase: boolean;
  category: string;
}> = {
  // ===== BASE ELEMENTS =====
  fire: { id: 'fire', symbol: '🔥', name: 'Fire', isBase: true, category: 'elements' },
  water: { id: 'water', symbol: '💧', name: 'Water', isBase: true, category: 'elements' },
  earth: { id: 'earth', symbol: '🌱', name: 'Earth', isBase: true, category: 'elements' },
  air: { id: 'air', symbol: '🌬️', name: 'Air', isBase: true, category: 'elements' },
  sun: { id: 'sun', symbol: '☀️', name: 'Sun', isBase: true, category: 'cosmic' },
  moon: { id: 'moon', symbol: '🌙', name: 'Moon', isBase: true, category: 'cosmic' },
  ice: { id: 'ice', symbol: '🧊', name: 'Ice', isBase: true, category: 'elements' },
  stone: { id: 'stone', symbol: '🪨', name: 'Stone', isBase: true, category: 'elements' },
  metal: { id: 'metal', symbol: '⚙️', name: 'Metal', isBase: true, category: 'elements' },
  energy: { id: 'energy', symbol: '⚡', name: 'Energy', isBase: true, category: 'elements' },
  gas: { id: 'gas', symbol: '💨', name: 'Gas', isBase: true, category: 'elements' },
  oil: { id: 'oil', symbol: '🛢️', name: 'Oil', isBase: true, category: 'elements' },
  acid: { id: 'acid', symbol: '🧪', name: 'Acid', isBase: true, category: 'elements' },
  gravity: { id: 'gravity', symbol: '⬇️', name: 'Gravity', isBase: true, category: 'elements' },
  electricity: { id: 'electricity', symbol: '⚡', name: 'Electricity', isBase: true, category: 'elements' },
  chemistry: { id: 'chemistry', symbol: '🧪', name: 'Chemistry', isBase: true, category: 'elements' },
  alchemy: { id: 'alchemy', symbol: '⚗️', name: 'Alchemy', isBase: true, category: 'elements' },
  magic: { id: 'magic', symbol: '✨', name: 'Magic', isBase: true, category: 'elements' },
  
  // ===== SEEDS & PLANTS =====
  seed: { id: 'seed', symbol: '🌱', name: 'Seed', isBase: true, category: 'plants' },
  plant: { id: 'plant', symbol: '🌿', name: 'Plant', isBase: false, category: 'plants' },
  tree: { id: 'tree', symbol: '🌳', name: 'Tree', isBase: false, category: 'plants' },
  flower: { id: 'flower', symbol: '🌸', name: 'Flower', isBase: false, category: 'plants' },
  fruit: { id: 'fruit', symbol: '🍎', name: 'Fruit', isBase: false, category: 'plants' },
  bamboo: { id: 'bamboo', symbol: '🎍', name: 'Bamboo', isBase: false, category: 'plants' },
  cactus: { id: 'cactus', symbol: '🌵', name: 'Cactus', isBase: false, category: 'plants' },
  mushroom: { id: 'mushroom', symbol: '🍄', name: 'Mushroom', isBase: false, category: 'plants' },
  fern: { id: 'fern', symbol: '🌿', name: 'Fern', isBase: false, category: 'plants' },
  vine: { id: 'vine', symbol: '🌿', name: 'Vine', isBase: false, category: 'plants' },
  tomato: { id: 'tomato', symbol: '🍅', name: 'Tomato', isBase: false, category: 'plants' },
  
  // ===== WEATHER & NATURE =====
  rainbow: { id: 'rainbow', symbol: '🌈', name: 'Rainbow', isBase: false, category: 'weather' },
  cloud: { id: 'cloud', symbol: '☁️', name: 'Cloud', isBase: false, category: 'weather' },
  volcano: { id: 'volcano', symbol: '🌋', name: 'Volcano', isBase: false, category: 'nature' },
  ocean: { id: 'ocean', symbol: '🌊', name: 'Ocean', isBase: false, category: 'nature' },
  mountain: { id: 'mountain', symbol: '⛰️', name: 'Mountain', isBase: false, category: 'nature' },
  wind: { id: 'wind', symbol: '💨', name: 'Wind', isBase: false, category: 'weather' },
  lightning: { id: 'lightning', symbol: '⚡', name: 'Lightning', isBase: false, category: 'weather' },
  steam: { id: 'steam', symbol: '💨', name: 'Steam', isBase: false, category: 'weather' },
  lava: { id: 'lava', symbol: '🌋', name: 'Lava', isBase: false, category: 'nature' },
  mud: { id: 'mud', symbol: '🫗', name: 'Mud', isBase: false, category: 'nature' },
  tsunami: { id: 'tsunami', symbol: '🌊🌀', name: 'Tsunami', isBase: false, category: 'weather' },
  tornado: { id: 'tornado', symbol: '🌪️', name: 'Tornado', isBase: false, category: 'weather' },
  hurricane: { id: 'hurricane', symbol: '🌀', name: 'Hurricane', isBase: false, category: 'weather' },
  
  // ===== MATERIALS =====
  glass: { id: 'glass', symbol: '🥃', name: 'Glass', isBase: false, category: 'materials' },
  sand: { id: 'sand', symbol: '🏖️', name: 'Sand', isBase: false, category: 'materials' },
  clay: { id: 'clay', symbol: '🧱', name: 'Clay', isBase: false, category: 'materials' },
  brick: { id: 'brick', symbol: '🧱', name: 'Brick', isBase: false, category: 'materials' },
  cement: { id: 'cement', symbol: '🏗️', name: 'Cement', isBase: false, category: 'materials' },
  concrete: { id: 'concrete', symbol: '🏢', name: 'Concrete', isBase: false, category: 'materials' },
  wood: { id: 'wood', symbol: '🪵', name: 'Wood', isBase: false, category: 'materials' },
  paper: { id: 'paper', symbol: '📄', name: 'Paper', isBase: false, category: 'materials' },
  plastic: { id: 'plastic', symbol: '🛍️', name: 'Plastic', isBase: false, category: 'materials' },
  rubber: { id: 'rubber', symbol: '🛞', name: 'Rubber', isBase: false, category: 'materials' },
  leather: { id: 'leather', symbol: '👢', name: 'Leather', isBase: false, category: 'materials' },
  fabric: { id: 'fabric', symbol: '👕', name: 'Fabric', isBase: false, category: 'materials' },
  wool: { id: 'wool', symbol: '🧶', name: 'Wool', isBase: false, category: 'materials' },
  tools: { id: 'tools', symbol: '🛠️', name: 'Tools', isBase: false, category: 'materials' },
  plow: { id: 'plow', symbol: '🔨', name: 'Plow', isBase: false, category: 'materials' },
  cargo: { id: 'cargo', symbol: '📦', name: 'Cargo', isBase: false, category: 'materials' },
  seats: { id: 'seats', symbol: '💺', name: 'Seats', isBase: false, category: 'materials' },
  wings: { id: 'wings', symbol: '🪽', name: 'Wings', isBase: false, category: 'materials' },
  cockpit: { id: 'cockpit', symbol: '✈️', name: 'Cockpit', isBase: false, category: 'materials' },
  sail: { id: 'sail', symbol: '⛵', name: 'Sail', isBase: false, category: 'materials' },
  rudder: { id: 'rudder', symbol: '🚢', name: 'Rudder', isBase: false, category: 'materials' },
  oars: { id: 'oars', symbol: '🛶', name: 'Oars', isBase: false, category: 'materials' },
  ladder: { id: 'ladder', symbol: '🪜', name: 'Ladder', isBase: false, category: 'materials' },
  canvas: { id: 'canvas', symbol: '🎨', name: 'Canvas', isBase: false, category: 'materials' },
  paint: { id: 'paint', symbol: '🎨', name: 'Paint', isBase: false, category: 'materials' },
  brush: { id: 'brush', symbol: '🖌️', name: 'Brush', isBase: false, category: 'materials' },
  strings: { id: 'strings', symbol: '🎸', name: 'Strings', isBase: false, category: 'materials' },
  craftsmanship: { id: 'craftsmanship', symbol: '👨‍🔧', name: 'Craftsmanship', isBase: false, category: 'materials' },
  treasure: { id: 'treasure', symbol: '💰', name: 'Treasure', isBase: false, category: 'materials' },
  jeweler: { id: 'jeweler', symbol: '💎', name: 'Jeweler', isBase: false, category: 'materials' },
  soldiers: { id: 'soldiers', symbol: '💂', name: 'Soldiers', isBase: false, category: 'materials' },
  cave: { id: 'cave', symbol: '🕳️', name: 'Cave', isBase: false, category: 'materials' },
  ashes: { id: 'ashes', symbol: '🔥', name: 'Ashes', isBase: false, category: 'materials' },
  rebirth: { id: 'rebirth', symbol: '🔄', name: 'Rebirth', isBase: false, category: 'materials' },
  inspiration: { id: 'inspiration', symbol: '💡', name: 'Inspiration', isBase: false, category: 'materials' },
  knife: { id: 'knife', symbol: '🔪', name: 'Knife', isBase: false, category: 'materials' },
  patience: { id: 'patience', symbol: '⏳', name: 'Patience', isBase: false, category: 'materials' },
  communication: { id: 'communication', symbol: '💬', name: 'Communication', isBase: false, category: 'materials' },
  creativity: { id: 'creativity', symbol: '🎨', name: 'Creativity', isBase: false, category: 'materials' },
  compassion: { id: 'compassion', symbol: '❤️', name: 'Compassion', isBase: false, category: 'materials' },
  medicine: { id: 'medicine', symbol: '💊', name: 'Medicine', isBase: false, category: 'materials' },
  training: { id: 'training', symbol: '🏋️', name: 'Training', isBase: false, category: 'materials' },
  knowledge: { id: 'knowledge', symbol: '📚', name: 'Knowledge', isBase: false, category: 'materials' },
  learning: { id: 'learning', symbol: '🧠', name: 'Learning', isBase: false, category: 'materials' },
  data: { id: 'data', symbol: '📊', name: 'Data', isBase: false, category: 'materials' },
  brain: { id: 'brain', symbol: '🧠', name: 'Brain', isBase: false, category: 'materials' },
  aerodynamics: { id: 'aerodynamics', symbol: '✈️', name: 'Aerodynamics', isBase: false, category: 'materials' },
  lights: { id: 'lights', symbol: '💡', name: 'Lights', isBase: false, category: 'materials' },
  siren: { id: 'siren', symbol: '🚨', name: 'Siren', isBase: false, category: 'materials' },
  taxi_sign: { id: 'taxi_sign', symbol: '🚕', name: 'Taxi Sign', isBase: false, category: 'materials' },
  meter: { id: 'meter', symbol: '📏', name: 'Meter', isBase: false, category: 'materials' },
  big_wheels: { id: 'big_wheels', symbol: '🛞🛞', name: 'Big Wheels', isBase: false, category: 'materials' },
  farm: { id: 'farm', symbol: '🚜', name: 'Farm', isBase: false, category: 'materials' },
  mechanic: { id: 'mechanic', symbol: '👨‍🔧', name: 'Mechanic', isBase: false, category: 'materials' },
  light: { id: 'light', symbol: '💡', name: 'Light', isBase: false, category: 'materials' },
  red: { id: 'red', symbol: '🔴', name: 'Red', isBase: false, category: 'materials' },
  yellow: { id: 'yellow', symbol: '🟡', name: 'Yellow', isBase: false, category: 'materials' },
  green: { id: 'green', symbol: '🟢', name: 'Green', isBase: false, category: 'materials' },
  space: { id: 'space', symbol: '🪐', name: 'Space', isBase: false, category: 'materials' },
  lines: { id: 'lines', symbol: '📏', name: 'Lines', isBase: false, category: 'materials' },
  sign: { id: 'sign', symbol: '🪧', name: 'Sign', isBase: false, category: 'materials' },
  workers: { id: 'workers', symbol: '👷', name: 'Workers', isBase: false, category: 'materials' },
  crane: { id: 'crane', symbol: '🏗️', name: 'Crane', isBase: false, category: 'materials' },
  competition: { id: 'competition', symbol: '🏆', name: 'Competition', isBase: false, category: 'materials' },
  ball: { id: 'ball', symbol: '⚽', name: 'Ball', isBase: false, category: 'materials' },
  field: { id: 'field', symbol: '🏟️', name: 'Field', isBase: false, category: 'materials' },
  court: { id: 'court', symbol: '🏀', name: 'Court', isBase: false, category: 'materials' },
  hoop: { id: 'hoop', symbol: '🏀', name: 'Hoop', isBase: false, category: 'materials' },
  goals: { id: 'goals', symbol: '🥅', name: 'Goals', isBase: false, category: 'materials' },
  players: { id: 'players', symbol: '👥', name: 'Players', isBase: false, category: 'materials' },
  cars: { id: 'cars', symbol: '🚗🚗', name: 'Cars', isBase: false, category: 'materials' },
  badge: { id: 'badge', symbol: '👮', name: 'Badge', isBase: false, category: 'materials' },
  driver: { id: 'driver', symbol: '👨‍✈️', name: 'Driver', isBase: false, category: 'materials' },
  science: { id: 'science', symbol: '🔬', name: 'Science', isBase: false, category: 'materials' },
  spacesuit: { id: 'spacesuit', symbol: '👨‍🚀', name: 'Spacesuit', isBase: false, category: 'materials' },
  motor: { id: 'motor', symbol: '⚙️', name: 'Motor', isBase: false, category: 'materials' },
  
  // ===== ANIMALS (for fantasy pack) =====
  lion: { id: 'lion', symbol: '🦁', name: 'Lion', isBase: false, category: 'animals' },
  eagle: { id: 'eagle', symbol: '🦅', name: 'Eagle', isBase: false, category: 'animals' },
  horse: { id: 'horse', symbol: '🐴', name: 'Horse', isBase: false, category: 'animals' },
  lizard: { id: 'lizard', symbol: '🦎', name: 'Lizard', isBase: true, category: 'animals' },
  bird: { id: 'bird', symbol: '🐦', name: 'Bird', isBase: true, category: 'animals' },
  bee: { id: 'bee', symbol: '🐝', name: 'Bee', isBase: true, category: 'animals' },
  
  // ===== VEHICLES & AUTOMOTIVE =====
  car: { id: 'car', symbol: '🚗', name: 'Car', isBase: false, category: 'vehicles' },
  truck: { id: 'truck', symbol: '🚚', name: 'Truck', isBase: false, category: 'vehicles' },
  bus: { id: 'bus', symbol: '🚌', name: 'Bus', isBase: false, category: 'vehicles' },
  motorcycle: { id: 'motorcycle', symbol: '🏍️', name: 'Motorcycle', isBase: false, category: 'vehicles' },
  bicycle: { id: 'bicycle', symbol: '🚲', name: 'Bicycle', isBase: false, category: 'vehicles' },
  scooter: { id: 'scooter', symbol: '🛵', name: 'Scooter', isBase: false, category: 'vehicles' },
  taxi: { id: 'taxi', symbol: '🚕', name: 'Taxi', isBase: false, category: 'vehicles' },
  ambulance: { id: 'ambulance', symbol: '🚑', name: 'Ambulance', isBase: false, category: 'vehicles' },
  fire_engine: { id: 'fire_engine', symbol: '🚒', name: 'Fire Engine', isBase: false, category: 'vehicles' },
  police_car: { id: 'police_car', symbol: '🚓', name: 'Police Car', isBase: false, category: 'vehicles' },
  racing_car: { id: 'racing_car', symbol: '🏎️', name: 'Racing Car', isBase: false, category: 'vehicles' },
  tractor: { id: 'tractor', symbol: '🚜', name: 'Tractor', isBase: false, category: 'vehicles' },
  construction_vehicle: { id: 'construction_vehicle', symbol: '🚧', name: 'Construction Vehicle', isBase: false, category: 'vehicles' },
  forklift: { id: 'forklift', symbol: '🛻', name: 'Forklift', isBase: false, category: 'vehicles' },
  tank: { id: 'tank', symbol: '🇹', name: 'Tank', isBase: false, category: 'vehicles' },
  engine: { id: 'engine', symbol: '⚙️🔥', name: 'Engine', isBase: false, category: 'vehicles' },
  wheel: { id: 'wheel', symbol: '🛞', name: 'Wheel', isBase: true, category: 'vehicles' },
  battery: { id: 'battery', symbol: '🔋', name: 'Battery', isBase: true, category: 'vehicles' },
  fuel: { id: 'fuel', symbol: '⛽', name: 'Fuel', isBase: true, category: 'vehicles' },
  garage: { id: 'garage', symbol: '🏠🚗', name: 'Garage', isBase: false, category: 'vehicles' },
  traffic_light: { id: 'traffic_light', symbol: '🚦', name: 'Traffic Light', isBase: false, category: 'vehicles' },
  parking: { id: 'parking', symbol: '🅿️', name: 'Parking', isBase: false, category: 'vehicles' },
  turbo: { id: 'turbo', symbol: '💨⚙️', name: 'Turbo', isBase: false, category: 'vehicles' },
  pedal: { id: 'pedal', symbol: '🚲👣', name: 'Pedal', isBase: false, category: 'vehicles' },
  handlebar: { id: 'handlebar', symbol: '🚲🤲', name: 'Handlebar', isBase: false, category: 'vehicles' },
  
  // ===== FOOD =====
  bread: { id: 'bread', symbol: '🍞', name: 'Bread', isBase: false, category: 'food' },
  cheese: { id: 'cheese', symbol: '🧀', name: 'Cheese', isBase: false, category: 'food' },
  pizza: { id: 'pizza', symbol: '🍕', name: 'Pizza', isBase: false, category: 'food' },
  cake: { id: 'cake', symbol: '🍰', name: 'Cake', isBase: false, category: 'food' },
  apple: { id: 'apple', symbol: '🍎', name: 'Apple', isBase: false, category: 'food' },
  banana: { id: 'banana', symbol: '🍌', name: 'Banana', isBase: true, category: 'food' },
  sandwich: { id: 'sandwich', symbol: '🥪', name: 'Sandwich', isBase: false, category: 'food' },
  egg: { id: 'egg', symbol: '🥚', name: 'Egg', isBase: true, category: 'food' },
  milk: { id: 'milk', symbol: '🥛', name: 'Milk', isBase: true, category: 'food' },
  honey: { id: 'honey', symbol: '🍯', name: 'Honey', isBase: false, category: 'food' },
  wheat: { id: 'wheat', symbol: '🌾', name: 'Wheat', isBase: false, category: 'food' },
  flour: { id: 'flour', symbol: '🌾🍞', name: 'Flour', isBase: false, category: 'food' },
  sugar: { id: 'sugar', symbol: '🍬', name: 'Sugar', isBase: false, category: 'food' },
  chocolate: { id: 'chocolate', symbol: '🍫', name: 'Chocolate', isBase: false, category: 'food' },
  coffee: { id: 'coffee', symbol: '☕', name: 'Coffee', isBase: false, category: 'food' },
  tea: { id: 'tea', symbol: '🍵', name: 'Tea', isBase: false, category: 'food' },
  wine: { id: 'wine', symbol: '🍷', name: 'Wine', isBase: false, category: 'food' },
  beer: { id: 'beer', symbol: '🍺', name: 'Beer', isBase: false, category: 'food' },
  pasta: { id: 'pasta', symbol: '🍝', name: 'Pasta', isBase: false, category: 'food' },
  rice: { id: 'rice', symbol: '🍚', name: 'Rice', isBase: false, category: 'food' },
  soup: { id: 'soup', symbol: '🍲', name: 'Soup', isBase: false, category: 'food' },
  salad: { id: 'salad', symbol: '🥗', name: 'Salad', isBase: false, category: 'food' },
  burger: { id: 'burger', symbol: '🍔', name: 'Burger', isBase: false, category: 'food' },
  fries: { id: 'fries', symbol: '🍟', name: 'Fries', isBase: false, category: 'food' },
  sushi: { id: 'sushi', symbol: '🍣', name: 'Sushi', isBase: false, category: 'food' },
  icecream: { id: 'icecream', symbol: '🍨', name: 'Ice Cream', isBase: false, category: 'food' },
  popcorn: { id: 'popcorn', symbol: '🍿', name: 'Popcorn', isBase: false, category: 'food' },
  
  // ===== COSMIC =====
  star: { id: 'star', symbol: '⭐', name: 'Star', isBase: true, category: 'cosmic' },
  galaxy: { id: 'galaxy', symbol: '🌌', name: 'Galaxy', isBase: false, category: 'cosmic' },
  planet: { id: 'planet', symbol: '🪐', name: 'Planet', isBase: false, category: 'cosmic' },
  comet: { id: 'comet', symbol: '☄️', name: 'Comet', isBase: false, category: 'cosmic' },
  meteor: { id: 'meteor', symbol: '☄️', name: 'Meteor', isBase: false, category: 'cosmic' },
  blackhole: { id: 'blackhole', symbol: '🕳️', name: 'Black Hole', isBase: false, category: 'cosmic' },
  telescope: { id: 'telescope', symbol: '🔭', name: 'Telescope', isBase: false, category: 'cosmic' },
  astronaut: { id: 'astronaut', symbol: '🧑‍🚀', name: 'Astronaut', isBase: false, category: 'cosmic' },
  rocket: { id: 'rocket', symbol: '🚀', name: 'Rocket', isBase: false, category: 'cosmic' },
  satellite: { id: 'satellite', symbol: '🛰️', name: 'Satellite', isBase: false, category: 'cosmic' },
  
  // ===== FANTASY =====
  unicorn: { id: 'unicorn', symbol: '🦄', name: 'Unicorn', isBase: false, category: 'fantasy' },
  dragon: { id: 'dragon', symbol: '🐲', name: 'Dragon', isBase: false, category: 'fantasy' },
  crown: { id: 'crown', symbol: '👑', name: 'Crown', isBase: false, category: 'fantasy' },
  corn: { id: 'corn', symbol: '🌽', name: 'Corn', isBase: false, category: 'fantasy' },
  wizard: { id: 'wizard', symbol: '🧙', name: 'Wizard', isBase: false, category: 'fantasy' },
  castle: { id: 'castle', symbol: '🏰', name: 'Castle', isBase: false, category: 'fantasy' },
  gem: { id: 'gem', symbol: '💎', name: 'Gem', isBase: false, category: 'fantasy' },
  griffin: { id: 'griffin', symbol: '🦅🦁', name: 'Griffin', isBase: false, category: 'fantasy' },
  birthday_cake: { id: 'birthday_cake', symbol: '🎂', name: 'Birthday Cake', isBase: false, category: 'food' },
  fortress: { id: 'fortress', symbol: '🏰⛰️', name: 'Fortress', isBase: false, category: 'fantasy' },
  phoenix: { id: 'phoenix', symbol: '🔥🐦', name: 'Phoenix', isBase: false, category: 'fantasy' },
  mermaid: { id: 'mermaid', symbol: '🧜‍♀️', name: 'Mermaid', isBase: false, category: 'fantasy' },
  centaur: { id: 'centaur', symbol: '🐴🧍', name: 'Centaur', isBase: false, category: 'fantasy' },
  fairy: { id: 'fairy', symbol: '🧚', name: 'Fairy', isBase: false, category: 'fantasy' },
  vampire: { id: 'vampire', symbol: '🧛', name: 'Vampire', isBase: false, category: 'fantasy' },
  werewolf: { id: 'werewolf', symbol: '🐺🌕', name: 'Werewolf', isBase: false, category: 'fantasy' },
  ghost: { id: 'ghost', symbol: '👻', name: 'Ghost', isBase: false, category: 'fantasy' },
  zombie: { id: 'zombie', symbol: '🧟', name: 'Zombie', isBase: false, category: 'fantasy' },
  
  // ===== OBJECTS & PEOPLE =====
  candle: { id: 'candle', symbol: '🕯️', name: 'Candle', isBase: true, category: 'objects' },
  king: { id: 'king', symbol: '🤴', name: 'King', isBase: true, category: 'people' },
  queen: { id: 'queen', symbol: '👸', name: 'Queen', isBase: false, category: 'people' },
  gold: { id: 'gold', symbol: '💰', name: 'Gold', isBase: false, category: 'objects' },
  book: { id: 'book', symbol: '📚', name: 'Book', isBase: true, category: 'objects' },
  heart: { id: 'heart', symbol: '❤️', name: 'Heart', isBase: true, category: 'objects' },
  farmer: { id: 'farmer', symbol: '👨‍🌾', name: 'Farmer', isBase: true, category: 'people' },
  doctor: { id: 'doctor', symbol: '👨‍⚕️', name: 'Doctor', isBase: false, category: 'people' },
  teacher: { id: 'teacher', symbol: '👨‍🏫', name: 'Teacher', isBase: false, category: 'people' },
  chef: { id: 'chef', symbol: '👨‍🍳', name: 'Chef', isBase: false, category: 'people' },
  artist: { id: 'artist', symbol: '👨‍🎨', name: 'Artist', isBase: false, category: 'people' },
  scientist: { id: 'scientist', symbol: '👨‍🔬', name: 'Scientist', isBase: false, category: 'people' },
  musician: { id: 'musician', symbol: '👨‍🎤', name: 'Musician', isBase: false, category: 'people' },
  athlete: { id: 'athlete', symbol: '🏃', name: 'Athlete', isBase: false, category: 'people' },
  human: { id: 'human', symbol: '👤', name: 'Human', isBase: true, category: 'people' },
  
  // ===== TECHNOLOGY =====
  computer: { id: 'computer', symbol: '💻', name: 'Computer', isBase: false, category: 'technology' },
  phone: { id: 'phone', symbol: '📱', name: 'Phone', isBase: false, category: 'technology' },
  robot: { id: 'robot', symbol: '🤖', name: 'Robot', isBase: false, category: 'technology' },
  ai: { id: 'ai', symbol: '🧠💻', name: 'AI', isBase: false, category: 'technology' },
  internet: { id: 'internet', symbol: '🌐', name: 'Internet', isBase: false, category: 'technology' },
  drone: { id: 'drone', symbol: '🚁', name: 'Drone', isBase: false, category: 'technology' },
  vr: { id: 'vr', symbol: '🥽', name: 'VR Headset', isBase: false, category: 'technology' },
  silicon: { id: 'silicon', symbol: 'Si', name: 'Silicon', isBase: true, category: 'technology' },
  screen: { id: 'screen', symbol: '🖥️', name: 'Screen', isBase: true, category: 'technology' },
  floppy_disk: { id: 'floppy_disk', symbol: '💾', name: 'Floppy Disk', isBase: false, category: 'technology' },
  
  // ===== TRANSPORTATION =====
  airplane: { id: 'airplane', symbol: '✈️', name: 'Airplane', isBase: false, category: 'transport' },
  train: { id: 'train', symbol: '🚂', name: 'Train', isBase: false, category: 'transport' },
  boat: { id: 'boat', symbol: '🚤', name: 'Boat', isBase: false, category: 'transport' },
  helicopter: { id: 'helicopter', symbol: '🚁', name: 'Helicopter', isBase: false, category: 'transport' },
  
  // ===== BUILDINGS & STRUCTURES =====
  house: { id: 'house', symbol: '🏠', name: 'House', isBase: false, category: 'buildings' },
  skyscraper: { id: 'skyscraper', symbol: '🏙️', name: 'Skyscraper', isBase: false, category: 'buildings' },
  bridge: { id: 'bridge', symbol: '🌉', name: 'Bridge', isBase: false, category: 'buildings' },
  pyramid: { id: 'pyramid', symbol: '🗿', name: 'Pyramid', isBase: false, category: 'buildings' },
  statue: { id: 'statue', symbol: '🗽', name: 'Statue', isBase: false, category: 'buildings' },
  windmill: { id: 'windmill', symbol: '🏚️', name: 'Windmill', isBase: false, category: 'buildings' },
  steel: { id: 'steel', symbol: '🏗️', name: 'Steel', isBase: true, category: 'buildings' },
  
  // ===== MUSIC & ARTS =====
  guitar: { id: 'guitar', symbol: '🎸', name: 'Guitar', isBase: false, category: 'music' },
  piano: { id: 'piano', symbol: '🎹', name: 'Piano', isBase: false, category: 'music' },
  microphone: { id: 'microphone', symbol: '🎤', name: 'Microphone', isBase: false, category: 'music' },
  palette: { id: 'palette', symbol: '🎨', name: 'Art Palette', isBase: false, category: 'arts' },
  camera: { id: 'camera', symbol: '📷', name: 'Camera', isBase: false, category: 'arts' },
  movie: { id: 'movie', symbol: '🎬', name: 'Movie', isBase: false, category: 'arts' },
  music: { id: 'music', symbol: '🎵', name: 'Music', isBase: false, category: 'music' },
  art: { id: 'art', symbol: '🎨', name: 'Art', isBase: false, category: 'arts' },
  
  // ===== SPORTS =====
  football: { id: 'football', symbol: '⚽', name: 'Football', isBase: false, category: 'sports' },
  basketball: { id: 'basketball', symbol: '🏀', name: 'Basketball', isBase: false, category: 'sports' },
  tennis: { id: 'tennis', symbol: '🎾', name: 'Tennis', isBase: false, category: 'sports' },
  trophy: { id: 'trophy', symbol: '🏆', name: 'Trophy', isBase: false, category: 'sports' },
  medal: { id: 'medal', symbol: '🏅', name: 'Medal', isBase: false, category: 'sports' },
  
  // ===== MISCELLANEOUS =====
  smartphone: { id: 'smartphone', symbol: '📱', name: 'Smartphone', isBase: false, category: 'technology' },
  spell: { id: 'spell', symbol: '✨', name: 'Spell', isBase: false, category: 'fantasy' },
  rock: { id: 'rock', symbol: '🪨', name: 'Rock', isBase: false, category: 'elements' },
};

type Combination = {
  id: string;
  ingredients: string[];
  result: string;
  description?: string;
  category: string;
  complexity: number; // 1-5, where 1 is simplest, 5 is most complex
};

export const COMBINATIONS: Combination[] = [
  // ===== WEATHER & ELEMENTS (2-3 ingredients) =====
  {
    id: 'rain_sun_rainbow',
    ingredients: ['water', 'sun'],
    result: 'rainbow',
    description: 'Rain plus Sun creates a Rainbow',
    category: 'weather',
    complexity: 1
  },
  {
    id: 'water_air_cloud',
    ingredients: ['water', 'air'],
    result: 'cloud',
    description: 'Water and Air make Clouds',
    category: 'weather',
    complexity: 1
  },
  {
    id: 'cloud_cloud_rain',
    ingredients: ['cloud', 'cloud'],
    result: 'water',
    description: 'Two Clouds make Rain (Water)',
    category: 'weather',
    complexity: 1
  },
  {
    id: 'fire_air_lightning',
    ingredients: ['cloud', 'air'],
    result: 'lightning',
    description: 'Cloud and Air create Lightning',
    category: 'weather',
    complexity: 1
  },
  {
    id: 'air_air_wind',
    ingredients: ['air', 'air'],
    result: 'wind',
    description: 'Two Airs create Wind',
    category: 'weather',
    complexity: 1
  },
  {
    id: 'fire_water_steam',
    ingredients: ['fire', 'water'],
    result: 'steam',
    description: 'Fire and Water create Steam',
    category: 'weather',
    complexity: 1
  },
  
  // ===== EARTH & NATURE (2-3 ingredients) =====
  {
    id: 'water_earth_mud',
    ingredients: ['water', 'earth'],
    result: 'mud',
    description: 'Water and Earth make Mud',
    category: 'nature',
    complexity: 1
  },
  {
    id: 'fire_earth_lava',
    ingredients: ['fire', 'earth'],
    result: 'lava',
    description: 'Fire melts Earth into Lava',
    category: 'nature',
    complexity: 1
  },
  {
    id: 'lava_earth_volcano',
    ingredients: ['lava', 'earth'],
    result: 'volcano',
    description: 'Lava erupting from Earth creates Volcano',
    category: 'nature',
    complexity: 2
  },
  {
    id: 'water_water_ocean',
    ingredients: ['water', 'water', 'water'],
    result: 'ocean',
    description: 'Many Waters make an Ocean',
    category: 'nature',
    complexity: 1
  },
  {
    id: 'earth_earth_mountain',
    ingredients: ['earth', 'earth', 'earth'],
    result: 'mountain',
    description: 'Piled Earth creates Mountains',
    category: 'nature',
    complexity: 2
  },
  {
    id: 'sand_fire_glass',
    ingredients: ['earth', 'fire'],
    result: 'glass',
    description: 'Sand (Earth) heated by Fire makes Glass',
    category: 'materials',
    complexity: 2
  },
  
  // ===== PLANTS & GROWTH (2-4 ingredients) =====
  {
    id: 'seed_water_sprout',
    ingredients: ['seed', 'water', 'earth'],
    result: 'plant',
    description: 'Seed with Water grows into a Plant',
    category: 'plants',
    complexity: 2
  },
  {
    id: 'plant_sun_tree',
    ingredients: ['plant', 'sun', 'earth'],
    result: 'tree',
    description: 'Plant with Sunlight grows into a Tree',
    category: 'plants',
    complexity: 2
  },
  {
    id: 'tree_sun_fruit',
    ingredients: ['tree', 'sun'],
    result: 'fruit',
    description: 'Tree with Sun produces Fruit',
    category: 'plants',
    complexity: 1
  },
  {
    id: 'plant_sun_flower',
    ingredients: ['plant', 'sun'],
    result: 'flower',
    description: 'Plant with Sunlight blooms into Flower',
    category: 'plants',
    complexity: 1
  },
  
  // ===== MATERIALS & CRAFTING (3-5 ingredients) =====
  {
    id: 'tree_axe_wood',
    ingredients: ['tree', 'metal'],
    result: 'wood',
    description: 'Tree cut with Metal Axe makes Wood',
    category: 'materials',
    complexity: 2
  },
  {
    id: 'wood_paper_craft',
    ingredients: ['wood', 'water'],
    result: 'paper',
    description: 'Wood pulp mixed with Water makes Paper',
    category: 'materials',
    complexity: 3
  },
  {
    id: 'earth_fire_brick',
    ingredients: ['earth', 'fire', 'water'],
    result: 'brick',
    description: 'Earth baked with Fire makes Brick',
    category: 'materials',
    complexity: 2
  },
  {
    id: 'brick_mortar_house',
    ingredients: ['brick', 'cement', 'wood'],
    result: 'house',
    description: 'Bricks, Cement, and Wood build a House',
    category: 'buildings',
    complexity: 3
  },
  {
    id: 'floppy_disk_computer',
    ingredients: ['metal', 'plastic', 'silicon'],
    result: 'floppy_disk',
    description: 'Metal, Plastic, and Silicon make Computer Chip',
    category: 'technology',
    complexity: 4
  },
  
  // ===== FOOD RECIPES (3-5 ingredients) =====
  {
    id: 'flour_water_bread',
    ingredients: ['flour', 'water', 'fire'],
    result: 'bread',
    description: 'Flour and Water baked with Fire make Bread',
    category: 'food',
    complexity: 2
  },
  {
    id: 'bread_cheese_sandwich',
    ingredients: ['bread', 'cheese', 'bread'],
    result: 'sandwich',
    description: 'Bread, Cheese, and more Bread make Sandwich',
    category: 'food',
    complexity: 2
  },
  {
    id: 'egg_milk_flour_cake',
    ingredients: ['egg', 'milk', 'flour', 'sugar', 'fire'],
    result: 'cake',
    description: 'Egg, Milk, Flour, Sugar baked with Fire make Cake',
    category: 'food',
    complexity: 4
  },
  {
    id: 'cake_candle_birthday',
    ingredients: ['cake', 'candle'],
    result: 'birthday_cake',
    description: 'Cake with Candle is Birthday Cake',
    category: 'food',
    complexity: 1
  },
  {
    id: 'wheat_mill_flour',
    ingredients: ['wheat', 'stone'],
    result: 'flour',
    description: 'Wheat ground with Stone makes Flour',
    category: 'food',
    complexity: 2
  },
  {
    id: 'flower_bee_honey',
    ingredients: ['flower', 'bee', 'sun'],
    result: 'honey',
    description: 'Flower visited by Bee in Sunlight makes Honey',
    category: 'food',
    complexity: 3
  },
  {
    id: 'coffee_beans_brew',
    ingredients: ['plant', 'water', 'fire'],
    result: 'coffee',
    description: 'Coffee beans with Water and Fire make Coffee',
    category: 'food',
    complexity: 3
  },
  {
    id: 'pizza_making',
    ingredients: ['flour', 'water', 'cheese', 'tomato', 'fire'],
    result: 'pizza',
    description: 'Flour dough with Cheese, Tomato, baked with Fire makes Pizza',
    category: 'food',
    complexity: 5
  },
  
  // ===== VEHICLES & AUTOMOTIVE (3-5 ingredients) =====
  {
    id: 'basic_car_assembly',
    ingredients: ['metal', 'wheel', 'engine', 'fuel'],
    result: 'car',
    description: 'Metal chassis with Wheels, Engine, and Fuel makes a Car',
    category: 'vehicles',
    complexity: 3
  },
  {
    id: 'truck_assembly',
    ingredients: ['car', 'metal', 'metal', 'cargo'],
    result: 'truck',
    description: 'Car reinforced with extra Metal and Cargo space makes a Truck',
    category: 'vehicles',
    complexity: 4
  },
  {
    id: 'bus_assembly',
    ingredients: ['car', 'metal', 'seats', 'people'],
    result: 'bus',
    description: 'Large Car with Seats for many People makes a Bus',
    category: 'vehicles',
    complexity: 4
  },
  {
    id: 'motorcycle_creation',
    ingredients: ['metal', 'wheel', 'engine', 'handlebar'],
    result: 'motorcycle',
    description: 'Metal frame with Wheels, Engine, and handlebar makes a Motorcycle',
    category: 'vehicles',
    complexity: 3
  },
  {
    id: 'bicycle_creation',
    ingredients: ['metal', 'wheel', 'handlebar', 'pedal'],
    result: 'bicycle',
    description: 'Metal frame with Wheels makes a Bicycle',
    category: 'vehicles',
    complexity: 2
  },
  {
    id: 'scooter_creation',
    ingredients: ['bicycle', 'engine', 'fuel'],
    result: 'scooter',
    description: 'Bicycle with small Engine and Fuel makes a Scooter',
    category: 'vehicles',
    complexity: 3
  },
  {
    id: 'engine_manufacturing',
    ingredients: ['metal', 'fire', 'energy', 'oil'],
    result: 'engine',
    description: 'Metal parts with Fire, Energy, and Oil lubrication makes an Engine',
    category: 'vehicles',
    complexity: 4
  },
  {
    id: 'tire_manufacturing',
    ingredients: ['rubber', 'metal', 'air'],
    result: 'wheel',
    description: 'Rubber molded around Metal rim with Air makes a Wheel',
    category: 'vehicles',
    complexity: 2
  },
  {
    id: 'battery_production',
    ingredients: ['metal', 'acid', 'energy', 'plastic'],
    result: 'battery',
    description: 'Metal, Acid, Energy, and Plastic casing makes a Battery',
    category: 'vehicles',
    complexity: 3
  },
  {
    id: 'fuel_production',
    ingredients: ['oil', 'fire', 'chemistry'],
    result: 'fuel',
    description: 'Oil refined with Fire through Chemistry makes Fuel',
    category: 'vehicles',
    complexity: 4
  },
  {
    id: 'electric_car',
    ingredients: ['car', 'battery', 'electricity', 'motor'],
    result: 'car',
    description: 'Car with Battery, Electricity, and Electric Motor makes Electric Car',
    category: 'vehicles',
    complexity: 4
  },
  {
    id: 'racing_car_creation',
    ingredients: ['car', 'metal', 'turbo'],
    result: 'racing_car',
    description: 'Car with powerful Engine and Aerodynamics makes Racing Car',
    category: 'vehicles',
    complexity: 5
  },
  {
    id: 'emergency_vehicle',
    ingredients: ['car', 'lights', 'siren', 'medical'],
    result: 'ambulance',
    description: 'Car with Lights, Siren, and Medical equipment makes Ambulance',
    category: 'vehicles',
    complexity: 4
  },
  {
    id: 'fire_truck',
    ingredients: ['truck', 'water', 'ladder', 'lights'],
    result: 'fire_engine',
    description: 'Truck with Water, Ladder, and Lights makes Fire Engine',
    category: 'vehicles',
    complexity: 4
  },
  {
    id: 'police_car',
    ingredients: ['car', 'lights', 'siren', 'badge'],
    result: 'police_car',
    description: 'Car with Lights, Siren, and Police Badge makes Police Car',
    category: 'vehicles',
    complexity: 3
  },
  {
    id: 'taxi_service',
    ingredients: ['car', 'taxi_sign', 'meter', 'driver'],
    result: 'taxi',
    description: 'Car with Taxi Sign, Meter, and Driver makes Taxi',
    category: 'vehicles',
    complexity: 3
  },
  {
    id: 'tractor_creation',
    ingredients: ['car', 'big_wheels', 'plow', 'farm'],
    result: 'tractor',
    description: 'Car with Big Wheels and Plow for Farm makes Tractor',
    category: 'vehicles',
    complexity: 4
  },
  {
    id: 'garage_building',
    ingredients: ['house', 'car', 'tools', 'mechanic'],
    result: 'garage',
    description: 'House for Cars with Tools and Mechanic makes Garage',
    category: 'vehicles',
    complexity: 3
  },
  {
    id: 'traffic_control',
    ingredients: ['light', 'red', 'yellow', 'green'],
    result: 'traffic_light',
    description: 'Light with Red, Yellow, and Green signals makes Traffic Light',
    category: 'vehicles',
    complexity: 2
  },
  {
    id: 'parking_area',
    ingredients: ['space', 'lines', 'sign', 'cars'],
    result: 'parking',
    description: 'Space with Lines, Signs, and Cars makes Parking Area',
    category: 'vehicles',
    complexity: 2
  },
  
  // ===== COSMIC CREATIONS (3-5 ingredients) =====
  {
    id: 'star_formation',
    ingredients: ['energy', 'energy', 'energy', 'gas', 'gravity'],
    result: 'star',
    description: 'Energy, Gas, and Gravity collapse to form a Star',
    category: 'cosmic',
    complexity: 5
  },
  {
    id: 'galaxy_creation',
    ingredients: ['star', 'star', 'star', 'blackhole'],
    result: 'galaxy',
    description: 'Many Stars around a Black Hole form a Galaxy',
    category: 'cosmic',
    complexity: 5
  },
  {
    id: 'planet_formation',
    ingredients: ['star', 'rock', 'gas'],
    result: 'planet',
    description: 'Rocks and Gas orbiting a Star form a Planet',
    category: 'cosmic',
    complexity: 4
  },
  {
    id: 'rocket_science',
    ingredients: ['metal', 'fuel', 'engine'],
    result: 'rocket',
    description: 'Metal, Energy, Fuel, and Science make a Rocket',
    category: 'cosmic',
    complexity: 5
  },
  {
    id: 'astronaut_training',
    ingredients: ['human', 'science', 'training', 'spacesuit'],
    result: 'astronaut',
    description: 'Human with Science, Training, and Spacesuit becomes Astronaut',
    category: 'cosmic',
    complexity: 4
  },
  
  // ===== FANTASY & MAGIC (3-5 ingredients) =====
  {
    id: 'horse_rainbow_unicorn',
    ingredients: ['horse', 'rainbow', 'corn'],
    result: 'unicorn',
    description: 'Horse touched by Rainbow with corn becomes Unicorn',
    category: 'fantasy',
    complexity: 3
  },
  {
    id: 'lizard_fire_dragon',
    ingredients: ['lizard', 'fire', 'mountain', 'treasure'],
    result: 'dragon',
    description: 'Lizard breathing Fire on Mountain with Treasure becomes Dragon',
    category: 'fantasy',
    complexity: 4
  },
  {
    id: 'lion_eagle_griffin',
    ingredients: ['lion', 'eagle', 'mountain'],
    result: 'griffin',
    description: 'Lion and Eagle on Mountain combine into Griffin',
    category: 'fantasy',
    complexity: 3
  },
  {
    id: 'king_gold_crown',
    ingredients: ['king', 'gold', 'jeweler'],
    result: 'crown',
    description: 'King with Gold and Jeweler makes a Crown',
    category: 'fantasy',
    complexity: 3
  },
  {
    id: 'castle_mountain_fortress',
    ingredients: ['castle', 'mountain', 'soldiers'],
    result: 'fortress',
    description: 'Castle on Mountain with Soldiers becomes Fortress',
    category: 'fantasy',
    complexity: 4
  },
  {
    id: 'wizard_book_spell',
    ingredients: ['wizard', 'book', 'energy'],
    result: 'spell',
    description: 'Wizard with Book and Energy casts Spell',
    category: 'fantasy',
    complexity: 3
  },
  {
    id: 'dragon_gem_treasure',
    ingredients: ['dragon', 'gem', 'cave'],
    result: 'treasure',
    description: 'Dragon guarding Gem in Cave creates Treasure hoard',
    category: 'fantasy',
    complexity: 4
  },
  {
    id: 'metal_fire_gold',
    ingredients: ['metal', 'fire', 'alchemy'],
    result: 'gold',
    description: 'Metal refined with Fire through Alchemy becomes Gold',
    category: 'fantasy',
    complexity: 3
  },
  {
    id: 'phoenix_rebirth',
    ingredients: ['bird', 'fire', 'ashes', 'rebirth'],
    result: 'phoenix',
    description: 'Bird rising from Ashes through Fire becomes Phoenix',
    category: 'fantasy',
    complexity: 4
  },
  
  // ===== TECHNOLOGY & INNOVATION (4-5 ingredients) =====
  {
    id: 'computer_assembly',
    ingredients: ['plastic', 'silicon', 'screen', 'metal'],
    result: 'computer',
    description: 'Silicon, Plastic, Metal, Energy, and Screen make Computer',
    category: 'technology',
    complexity: 5
  },
  {
    id: 'phone_creation',
    ingredients: ['computer', 'phone', 'camera', 'battery'],
    result: 'smartphone',
    description: 'Computer, Phone, Camera, and Battery make Smartphone',
    category: 'technology',
    complexity: 5
  },
  {
    id: 'robot_building',
    ingredients: ['metal', 'silicon', 'tools'],
    result: 'robot',
    description: 'Metal, Silicon, Energy, AI, and Tools build Robot',
    category: 'technology',
    complexity: 5
  },
  {
    id: 'ai_development',
    ingredients: ['computer', 'brain', 'data', 'learning'],
    result: 'ai',
    description: 'Computer with Brain-like structure, Data, and Learning creates AI',
    category: 'technology',
    complexity: 5
  },
  
  // ===== TRANSPORTATION (3-5 ingredients) =====
  {
    id: 'airplane_construction',
    ingredients: ['metal', 'wings', 'engine', 'cockpit'],
    result: 'airplane',
    description: 'Metal, Wings, Engine, and Cockpit make Airplane',
    category: 'transport',
    complexity: 4
  },
  {
    id: 'boat_building',
    ingredients: ['wood', 'sail', 'rudder', 'oars'],
    result: 'boat',
    description: 'Wood, Sail, Rudder, and Oars make Boat',
    category: 'transport',
    complexity: 3
  },

  //Buildings & Structures (3-5 ingredients)
  {
    id: 'skyscraper_construction',
    ingredients: ['steel', 'glass', 'concrete', 'crane'],
    result: 'skyscraper',
    description: 'Steel, Glass, Concrete, and Elevator build Skyscraper',
    category: 'buildings',
    complexity: 5
  },
  {
    id: 'bridge_construction',
    ingredients: ['steel', 'concrete', 'cables', 'foundation'],
    result: 'bridge',
    description: 'Steel, Concrete, Cables, and Foundation build Bridge',
    category: 'buildings',
    complexity: 4
  },
  
  // ===== SPORTS & GAMES (2-4 ingredients) =====
  {
    id: 'soccer_game',
    ingredients: ['ball', 'field', 'players', 'goals'],
    result: 'football',
    description: 'Ball on Field with Players and Goals creates Football game',
    category: 'sports',
    complexity: 3
  },
  {
    id: 'basketball_game',
    ingredients: ['ball', 'court', 'hoop', 'players'],
    result: 'basketball',
    description: 'Ball on Court with Hoop and Players creates Basketball',
    category: 'sports',
    complexity: 3
  },
  
  // ===== ARTS & MUSIC (3-5 ingredients) =====
  {
    id: 'guitar_making',
    ingredients: ['wood', 'strings', 'paint', 'craftsmanship'],
    result: 'guitar',
    description: 'Wood, Strings, Paint, and Craftsmanship make Guitar',
    category: 'music',
    complexity: 4
  },
  {
    id: 'painting_art',
    ingredients: ['canvas', 'paint', 'brush', 'inspiration'],
    result: 'art',
    description: 'Canvas, Paint, Brush, and Inspiration create Art',
    category: 'arts',
    complexity: 3
  },
  
  // ===== PEOPLE & PROFESSIONS (3-5 ingredients) =====
  {
    id: 'doctor_training',
    ingredients: ['human', 'science', 'medicine', 'training', 'compassion'],
    result: 'doctor',
    description: 'Human with Science, Medicine, Training, and Compassion becomes Doctor',
    category: 'people',
    complexity: 5
  },
  {
    id: 'teacher_development',
    ingredients: ['human', 'knowledge', 'patience', 'communication'],
    result: 'teacher',
    description: 'Human with Knowledge, Patience, and Communication becomes Teacher',
    category: 'people',
    complexity: 4
  },
  {
    id: 'chef_cooking',
    ingredients: ['human', 'food', 'fire', 'creativity', 'knife'],
    result: 'chef',
    description: 'Human with Food, Fire, Creativity, and Knife becomes Chef',
    category: 'people',
    complexity: 4
  },
];

type Level = {
  id: string;
  packId: string;
  order: number;
  targetEmojiId: string;
  availableEmojiIds: string[];
  maxHints: number;
  requiredSteps: number;
  baseScore: number;
  isLocked: boolean;
  dependencies?: string[];
  tutorialText?: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert' | 'master';
  maxIngredients: number; // Maximum number of ingredients needed
};

export const LEVELS: Level[] = [
  // ===== BEGINNER PACK =====
  {
    id: 'level_1',
    packId: 'beginner',
    order: 1,
    targetEmojiId: 'rainbow',
    availableEmojiIds: ['water', 'sun', 'earth', 'air'],
    maxHints: 3,
    requiredSteps: 1,
    baseScore: 100,
    isLocked: false,
    tutorialText: 'Combine two emojis to create something new! Which two make a rainbow?',
    difficulty: 'easy',
    maxIngredients: 2
  },
  {
    id: 'level_2',
    packId: 'beginner',
    order: 2,
    targetEmojiId: 'plant',
    availableEmojiIds: ['seed', 'water', 'sun', 'earth', 'air'],
    maxHints: 2,
    requiredSteps: 1,
    baseScore: 120,
    isLocked: true,
    dependencies: ['level_1'],
    tutorialText: 'What does a seed need to grow into a plant?',
    difficulty: 'easy',
    maxIngredients: 3
  },
  {
    id: 'level_3',
    packId: 'beginner',
    order: 3,
    targetEmojiId: 'tree',
    availableEmojiIds: ['seed', 'water', 'sun', 'earth', 'plant', 'air'],
    maxHints: 2,
    requiredSteps: 2,
    baseScore: 150,
    isLocked: true,
    dependencies: ['level_2'],
    difficulty: 'medium',
    maxIngredients: 3
  },
  
  // ===== ELEMENTS PACK =====
  {
    id: 'level_4',
    packId: 'elements',
    order: 1,
    targetEmojiId: 'volcano',
    availableEmojiIds: ['fire', 'earth', 'water', 'air', 'stone', 'lava'],
    maxHints: 2,
    requiredSteps: 2,
    baseScore: 200,
    isLocked: true,
    dependencies: ['level_3'],
    difficulty: 'medium',
    maxIngredients: 2
  },
  {
    id: 'level_5',
    packId: 'elements',
    order: 2,
    targetEmojiId: 'glass',
    availableEmojiIds: ['earth', 'fire', 'water', 'air', 'stone', 'metal', 'sun'],
    maxHints: 2,
    requiredSteps: 1,
    baseScore: 180,
    isLocked: true,
    dependencies: ['level_4'],
    difficulty: 'medium',
    maxIngredients: 2
  },
  {
    id: 'level_6',
    packId: 'elements',
    order: 3,
    targetEmojiId: 'lightning',
    availableEmojiIds: ['fire', 'air', 'water', 'cloud', 'sun', 'earth'],
    maxHints: 1,
    requiredSteps: 1,
    baseScore: 200,
    isLocked: true,
    dependencies: ['level_5'],
    difficulty: 'hard',
    maxIngredients: 2
  },
  
  // ===== MATERIALS PACK =====
  {
    id: 'level_7',
    packId: 'materials',
    order: 1,
    targetEmojiId: 'paper',
    availableEmojiIds: ['tree', 'water', 'fire', 'earth', 'plant', 'wood'],
    maxHints: 2,
    requiredSteps: 3,
    baseScore: 220,
    isLocked: true,
    dependencies: ['level_6'],
    difficulty: 'medium',
    maxIngredients: 3
  },
  {
    id: 'level_8',
    packId: 'materials',
    order: 2,
    targetEmojiId: 'brick',
    availableEmojiIds: ['earth', 'fire', 'water', 'stone', 'sun'],
    maxHints: 2,
    requiredSteps: 1,
    baseScore: 200,
    isLocked: true,
    dependencies: ['level_7'],
    difficulty: 'medium',
    maxIngredients: 3
  },
  
  // ===== VEHICLES PACK =====
  {
    id: 'level_9',
    packId: 'vehicles',
    order: 1,
    targetEmojiId: 'car',
    availableEmojiIds: ['metal', 'wheel', 'engine', 'fuel', 'rubber', 'plastic'],
    maxHints: 2,
    requiredSteps: 3,
    baseScore: 220,
    isLocked: true,
    dependencies: ['level_8'],
    tutorialText: 'Combine materials to build your first vehicle!',
    difficulty: 'medium',
    maxIngredients: 4
  },
  {
    id: 'level_10',
    packId: 'vehicles',
    order: 2,
    targetEmojiId: 'motorcycle',
    availableEmojiIds: ['metal', 'wheel', 'engine', 'fuel', 'rubber', 'handlebar'],
    maxHints: 2,
    requiredSteps: 3,
    baseScore: 240,
    isLocked: true,
    dependencies: ['level_9'],
    difficulty: 'hard',
    maxIngredients: 4
  },
  {
    id: 'level_11',
    packId: 'vehicles',
    order: 3,
    targetEmojiId: 'racing_car',
    availableEmojiIds: ['car', 'pedal', 'fuel', 'metal', 'engine', 'turbo'],
    maxHints: 1,
    requiredSteps: 3,
    baseScore: 260,
    isLocked: true,
    dependencies: ['level_10'],
    difficulty: 'hard',
    maxIngredients: 3
  },
  
  // ===== FOOD PACK =====
  {
    id: 'level_12',
    packId: 'food',
    order: 1,
    targetEmojiId: 'bread',
    availableEmojiIds: ['wheat', 'water', 'fire', 'earth', 'flour'],
    maxHints: 2,
    requiredSteps: 3,
    baseScore: 230,
    isLocked: true,
    dependencies: ['level_11'],
    difficulty: 'hard',
    maxIngredients: 3
  },
  {
    id: 'level_13',
    packId: 'food',
    order: 2,
    targetEmojiId: 'birthday_cake',
    availableEmojiIds: ['egg', 'milk', 'cake', 'candle', 'bread', 'cheese', 'fruit', 'honey'],
    maxHints: 1,
    requiredSteps: 3,
    baseScore: 250,
    isLocked: true,
    dependencies: ['level_12'],
    difficulty: 'hard',
    maxIngredients: 3
  },
  
  // ===== COSMIC PACK =====
  {
    id: 'level_14',
    packId: 'cosmic',
    order: 1,
    targetEmojiId: 'planet',
    availableEmojiIds: ['star', 'earth', 'stone', 'fire', 'air', 'water', 'gas'],
    maxHints: 1,
    requiredSteps: 3,
    baseScore: 280,
    isLocked: true,
    dependencies: ['level_13'],
    difficulty: 'hard',
    maxIngredients: 4
  },
  {
    id: 'level_15',
    packId: 'cosmic',
    order: 2,
    targetEmojiId: 'rocket',
    availableEmojiIds: ['metal', 'fire', 'energy', 'engine', 'fuel', 'stone'],
    maxHints: 1,
    requiredSteps: 4,
    baseScore: 300,
    isLocked: true,
    dependencies: ['level_14'],
    difficulty: 'expert',
    maxIngredients: 4
  },
  
  // ===== FANTASY PACK =====
  {
    id: 'level_16',
    packId: 'fantasy',
    order: 1,
    targetEmojiId: 'unicorn',
    availableEmojiIds: ['horse', 'rainbow', 'corn', 'crown', 'gem', 'wizard'],
    maxHints: 1,
    requiredSteps: 3,
    baseScore: 320,
    isLocked: true,
    dependencies: ['level_15'],
    difficulty: 'hard',
    maxIngredients: 3
  },
  {
    id: 'level_17',
    packId: 'fantasy',
    order: 2,
    targetEmojiId: 'griffin',
    availableEmojiIds: ['lion', 'eagle', 'mountain', 'fire', 'air'],
    maxHints: 1,
    requiredSteps: 2,
    baseScore: 340,
    isLocked: true,
    dependencies: ['level_16'],
    difficulty: 'expert',
    maxIngredients: 3
  },
  
  // ===== TECHNOLOGY PACK =====
  {
    id: 'level_18',
    packId: 'technology',
    order: 1,
    targetEmojiId: 'computer',
    availableEmojiIds: ['metal', 'plastic', 'stone', 'fire', 'silicon', 'screen', 'energy'],
    maxHints: 1,
    requiredSteps: 5,
    baseScore: 350,
    isLocked: true,
    dependencies: ['level_17'],
    difficulty: 'expert',
    maxIngredients: 5
  },
  {
    id: 'level_19',
    packId: 'technology',
    order: 2,
    targetEmojiId: 'robot',
    availableEmojiIds: ['metal', 'fire', 'silicon', 'ai', 'tools', 'energy'],
    maxHints: 1,
    requiredSteps: 5,
    baseScore: 380,
    isLocked: true,
    dependencies: ['level_18'],
    difficulty: 'master',
    maxIngredients: 5
  },
  
  // ===== TRANSPORTATION PACK =====
  {
    id: 'level_20',
    packId: 'transport',
    order: 1,
    targetEmojiId: 'airplane',
    availableEmojiIds: ['metal', 'wings', 'engine', 'cockpit', 'fuel', 'air'],
    maxHints: 2,
    requiredSteps: 4,
    baseScore: 360,
    isLocked: true,
    dependencies: ['level_19'],
    difficulty: 'expert',
    maxIngredients: 4
  },
  
  // ===== BUILDINGS PACK =====
  {
    id: 'level_21',
    packId: 'buildings',
    order: 1,
    targetEmojiId: 'skyscraper',
    availableEmojiIds: ['metal', 'glass', 'concrete', 'energy', 'workers', 'crane'],
    maxHints: 1,
    requiredSteps: 5,
    baseScore: 400,
    isLocked: true,
    dependencies: ['level_20'],
    difficulty: 'master',
    maxIngredients: 5
  },
  
  // ===== MUSIC PACK =====
  {
    id: 'level_22',
    packId: 'music',
    order: 1,
    targetEmojiId: 'guitar',
    availableEmojiIds: ['wood', 'strings', 'paint', 'craftsmanship', 'music'],
    maxHints: 2,
    requiredSteps: 4,
    baseScore: 370,
    isLocked: true,
    dependencies: ['level_21'],
    difficulty: 'expert',
    maxIngredients: 4
  },
  
  // ===== SPORTS PACK =====
  {
    id: 'level_23',
    packId: 'sports',
    order: 1,
    targetEmojiId: 'football',
    availableEmojiIds: ['ball', 'field', 'players', 'goals', 'energy', 'competition'],
    maxHints: 2,
    requiredSteps: 4,
    baseScore: 350,
    isLocked: true,
    dependencies: ['level_22'],
    difficulty: 'expert',
    maxIngredients: 4
  },
  
  // ===== PEOPLE PACK =====
  {
    id: 'level_24',
    packId: 'people',
    order: 1,
    targetEmojiId: 'doctor',
    availableEmojiIds: ['human', 'science', 'medicine', 'training', 'compassion'],
    maxHints: 1,
    requiredSteps: 5,
    baseScore: 420,
    isLocked: true,
    dependencies: ['level_23'],
    difficulty: 'master',
    maxIngredients: 5
  },
];

type Pack = {
  id: string;
  name: string;
  description: string;
  icon: string;
  isUnlocked: boolean;
  levels: string[];
  unlockCost: number;
  themeColor: string;
  unlockRequirement?: string;
};

export const PACKS: Pack[] = [
  {
    id: 'beginner',
    name: 'Beginner',
    description: 'Learn the basics with simple combinations',
    icon: '🌟',
    isUnlocked: true,
    levels: ['level_1', 'level_2', 'level_3'],
    unlockCost: 0,
    themeColor: '#4CAF50'
  },
  {
    id: 'elements',
    name: 'Elements',
    description: 'Combine basic elements to create nature',
    icon: '⚡',
    isUnlocked: false,
    levels: ['level_4', 'level_5', 'level_6'],
    unlockCost: 6,
    themeColor: '#2196F3',
    unlockRequirement: 'Complete Beginner Pack'
  },
  {
    id: 'materials',
    name: 'Materials',
    description: 'Create and craft various materials',
    icon: '🧱',
    isUnlocked: false,
    levels: ['level_7', 'level_8'],
    unlockCost: 12,
    themeColor: '#795548',
    unlockRequirement: 'Complete Elements Pack'
  },
  {
    id: 'vehicles',
    name: 'Vehicles',
    description: 'Build and customize cars and motorcycles',
    icon: '🚗',
    isUnlocked: false,
    levels: ['level_9', 'level_10', 'level_11'],
    unlockCost: 18,
    themeColor: '#FF5722',
    unlockRequirement: 'Complete Materials Pack'
  },
  {
    id: 'food',
    name: 'Food',
    description: 'Cook delicious dishes and recipes',
    icon: '🍕',
    isUnlocked: false,
    levels: ['level_12', 'level_13'],
    unlockCost: 25,
    themeColor: '#E91E63',
    unlockRequirement: 'Complete Vehicles Pack'
  },
  {
    id: 'cosmic',
    name: 'Cosmic',
    description: 'Explore space and celestial objects',
    icon: '🌌',
    isUnlocked: false,
    levels: ['level_14', 'level_15'],
    unlockCost: 30,
    themeColor: '#9C27B0',
    unlockRequirement: 'Complete Food Pack'
  },
  {
    id: 'fantasy',
    name: 'Fantasy',
    description: 'Magical creatures and enchanted items',
    icon: '✨',
    isUnlocked: false,
    levels: ['level_16', 'level_17'],
    unlockCost: 35,
    themeColor: '#FFEB3B',
    unlockRequirement: 'Complete Cosmic Pack'
  },
  {
    id: 'technology',
    name: 'Technology',
    description: 'Build modern technology and devices',
    icon: '🤖',
    isUnlocked: false,
    levels: ['level_18', 'level_19'],
    unlockCost: 40,
    themeColor: '#607D8B',
    unlockRequirement: 'Complete Fantasy Pack'
  },
  {
    id: 'transport',
    name: 'Transportation',
    description: 'Create aircraft and water vehicles',
    icon: '✈️',
    isUnlocked: false,
    levels: ['level_20'],
    unlockCost: 45,
    themeColor: '#3F51B5',
    unlockRequirement: 'Complete Technology Pack'
  },
  {
    id: 'buildings',
    name: 'Buildings',
    description: 'Construct buildings and structures',
    icon: '🏢',
    isUnlocked: false,
    levels: ['level_21'],
    unlockCost: 50,
    themeColor: '#FF5722',
    unlockRequirement: 'Complete Transportation Pack'
  },
  {
    id: 'music',
    name: 'Music & Arts',
    description: 'Create musical instruments and art',
    icon: '🎵',
    isUnlocked: false,
    levels: ['level_22'],
    unlockCost: 55,
    themeColor: '#009688',
    unlockRequirement: 'Complete Buildings Pack'
  },
  {
    id: 'sports',
    name: 'Sports',
    description: 'Create sports equipment and games',
    icon: '⚽',
    isUnlocked: false,
    levels: ['level_23'],
    unlockCost: 60,
    themeColor: '#4CAF50',
    unlockRequirement: 'Complete Music & Arts Pack'
  },
  {
    id: 'people',
    name: 'People & Professions',
    description: 'Develop people and their professions',
    icon: '👨‍⚕️',
    isUnlocked: false,
    levels: ['level_24'],
    unlockCost: 70,
    themeColor: '#FFC107',
    unlockRequirement: 'Complete Sports Pack'
  },
];

// Helper functions
export const getEmojiById = (id: string) => {
  return EMOJIS[id];
};

export const getEmojiBySymbol = (symbol: string) => {
  return Object.values(EMOJIS).find(emoji => emoji.symbol === symbol);
};

export const getEmojisByCategory = (category: string) => {
  return Object.values(EMOJIS).filter(emoji => emoji.category === category);
};

export const getCombinationsForLevel = (levelId: string): Combination[] => {
  const level = LEVELS.find(l => l.id === levelId);
  if (!level) return [];
  
  return COMBINATIONS.filter(combo => {
    const availableSet = new Set(level.availableEmojiIds);
    return combo.ingredients.every(ingredient => availableSet.has(ingredient));
  });
};

export const getPackById = (packId: string) => {
  return PACKS.find(pack => pack.id === packId);
};

export const getComplexityColor = (complexity: number): string => {
  switch (complexity) {
    case 1: return '#4CAF50'; // Green
    case 2: return '#8BC34A'; // Light Green
    case 3: return '#FFC107'; // Amber
    case 4: return '#FF9800'; // Orange
    case 5: return '#F44336'; // Red
    default: return '#9E9E9E'; // Grey
  }
};

// Function to find combination by ingredients (order doesn't matter)
export const findCombination = (ingredientIds: string[]): Combination | null => {
  const sortedIngredients = [...ingredientIds].sort();
  
  return COMBINATIONS.find(combo => {
    const sortedComboIngredients = [...combo.ingredients].sort();
    if (sortedIngredients.length !== sortedComboIngredients.length) return false;
    
    return sortedIngredients.every((id, index) => id === sortedComboIngredients[index]);
  }) || null;
};

// Type exports for use in other files
export type { Combination, Level, Pack };