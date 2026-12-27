const fs = require('fs');
const path = require('path');

const itemsDir = path.join(__dirname, '../docs/public/assets/items');
const files = fs.readdirSync(itemsDir).filter(f => f.endsWith('.png')).map(f => f.replace('.png', ''));

const dict = {
  // Common blocks & items
  air: 'Воздух',
  amethyst_cluster: 'Аметистовый кластер',
  amethyst_shard: 'Осколок аметиста',
  apple: 'Яблоко',
  armor_stand: 'Стойка для брони',
  arrow: 'Стрела',
  baked_potato: 'Печёный картофель',
  bamboo: 'Бамбук',
  barrel: 'Бочка',
  barrier: 'Барьер',
  basalt: 'Базальт',
  beacon: 'Маяк',
  bedrock: 'Бедрок',
  bee_nest: 'Пчелиное гнездо',
  beef: 'Сырая говядина',
  beehive: 'Улей',
  beetroot: 'Свёкла',
  beetroot_seeds: 'Семена свёклы',
  beetroot_soup: 'Свекольный суп',
  bell: 'Колокол',
  blaze_powder: 'Огненный порошок',
  blaze_rod: 'Стержень ифрита',
  bleeding: 'Кровотечение',
  blindness: 'Слепота',
  bone: 'Кость',
  bone_block: 'Костяной блок',
  bone_meal: 'Костная мука',
  book: 'Книга',
  bookshelf: 'Книжная полка',
  bow: 'Лук',
  bowl: 'Миска',
  bread: 'Хлеб',
  breeze_rod: 'Стержень вихря',
  brewing_stand: 'Варочная стойка',
  brick: 'Кирпич',
  bricks: 'Кирпичи',
  brush: 'Кисть',
  bucket: 'Ведро',
  bundle: 'Мешок',
  cactus: 'Кактус',
  cake: 'Торт',
  calcite: 'Кальцит',
  campfire: 'Костёр',
  candle: 'Свеча',
  carrot: 'Морковь',
  carrot_on_a_stick: 'Удочка с морковью',
  cartography_table: 'Стол картографа',
  carved_pumpkin: 'Вырезанная тыква',
  cauldron: 'Котел',
  chain: 'Цепь',
  charcoal: 'Древесный уголь',
  chest: 'Сундук',
  chest_minecart: 'Вагонетка с сундуком',
  chicken: 'Сырая курятина',
  chiseled_bookshelf: 'Резная книжная полка',
  chorus_flower: 'Цветок хоруса',
  chorus_fruit: 'Плод хоруса',
  chorus_plant: 'Растение хоруса',
  clay: 'Глина',
  clay_ball: 'Комок глины',
  clock: 'Часы',
  coal: 'Уголь',
  coal_block: 'Угольный блок',
  coal_ore: 'Угольная руда',
  cobblestone: 'Булыжник',
  cobweb: 'Паутина',
  cocoa_beans: 'Какао-бобы',
  cod: 'Сырая треска',
  cod_bucket: 'Ведро с треской',
  command_block: 'Командный блок',
  comparator: 'Редстоуновый компаратор',
  compass: 'Компас',
  composter: 'Компостер',
  conduit: 'Морской источник',
  cooked_beef: 'Жареная говядина',
  cooked_chicken: 'Жареная курятина',
  cooked_cod: 'Жареная треска',
  cooked_mutton: 'Жареная баранина',
  cooked_porkchop: 'Жареная свинина',
  cooked_rabbit: 'Жареная крольчатина',
  cooked_salmon: 'Жареный лосось',
  cookie: 'Печенье',
  copper_block: 'Медный блок',
  copper_bulb: 'Медная лампа',
  copper_door: 'Медная дверь',
  copper_grate: 'Медная решётка',
  copper_ingot: 'Медный слиток',
  copper_ore: 'Медная руда',
  copper_trapdoor: 'Медный люк',
  cornflower: 'Василёк',
  crafting_table: 'Верстак',
  creeper_head: 'Голова крипера',
  crossbow: 'Арбалет',
  crying_obsidian: 'Плачущий обсидиан',
  dandelion: 'Одуванчик',
  daylight_detector: 'Детектор дневного света',
  dead_bush: 'Мёртвый куст',
  debug_stick: 'Отладочная палочка',
  decorated_pot: 'Украшенный глиняный кувшин',
  deepslate: 'Глубинный сланец',
  detector_rail: 'Рельсы с датчиком',
  diamond: 'Алмаз',
  diamond_axe: 'Алмазный топор',
  diamond_block: 'Алмазный блок',
  diamond_boots: 'Алмазные ботинки',
  diamond_chestplate: 'Алмазный нагрудник',
  diamond_helmet: 'Алмазный шлем',
  diamond_hoe: 'Алмазная мотыга',
  diamond_horse_armor: 'Алмазная конская броня',
  diamond_leggings: 'Алмазные поножи',
  diamond_ore: 'Алмазная руда',
  diamond_pickaxe: 'Алмазная кирка',
  diamond_shovel: 'Алмазная лопата',
  diamond_sword: 'Алмазный меч',
  diorite: 'Диорит',
  dirt: 'Земля',
  coarse_dirt: 'Каменистая земля',
  rooted_dirt: 'Укоренённая земля',
  dirt_path: 'Тропинка',
  dispenser: 'Раздатчик',
  dragon_breath: 'Драконье дыхание',
  dragon_egg: 'Яйцо дракона',
  dragon_head: 'Голова дракона',
  dried_kelp: 'Сушёная ламинария',
  dried_kelp_block: 'Блок сушёной ламинарии',
  dripstone_block: 'Капельниковый блок',
  dropper: 'Выбрасыватель',
  echo_shard: 'Осколок эха',
  egg: 'Яйцо',
  elytra: 'Элитры',
  emerald: 'Изумруд',
  emerald_block: 'Изумрудный блок',
  emerald_ore: 'Изумрудная руда',
  enchanted_book: 'Чародейская книга',
  enchanted_golden_apple: 'Зачарованное золотое яблоко',
  enchanting_table: 'Чародейский стол',
  end_crystal: 'Кристалл Края',
  end_portal_frame: 'Рамка портала в Край',
  end_rod: 'Стержень Края',
  end_stone: 'Эндер-няк',
  ender_chest: 'Эндер-сундук',
  ender_eye: 'Око Края',
  ender_pearl: 'Жемчуг Края',
  experience_bottle: 'Пузырёк опыта',
  farmland: 'Пашня',
  feather: 'Перо',
  fermented_spider_eye: 'Маринованный паучий глаз',
  fern: 'Папоротник',
  fire_charge: 'Огненный шар',
  firework_rocket: 'Фейерверк',
  firework_star: 'Пиротехническая звезда',
  fishing_rod: 'Удочка',
  fletching_table: 'Стол лучника',
  flint: 'Кремень',
  flint_and_steel: 'Огниво',
  flower_pot: 'Цветочный горшок',
  furnace: 'Печь',
  furnace_minecart: 'Вагонетка с печью',
  ghast_tear: 'Слеза гаста',
  gilded_blackstone: 'Позолоченный чернокамень',
  glass: 'Стекло',
  glass_bottle: 'Пузырёк',
  glass_pane: 'Стеклянная панель',
  glistering_melon_slice: 'Сверкающий ломтик арбуза',
  glow_berries: 'Светящиеся ягоды',
  glow_ink_sac: 'Светящийся чернильный мешок',
  glow_item_frame: 'Светящаяся рамка',
  glowing: 'Свечение',
  glowstone: 'Светокамень',
  glowstone_dust: 'Светопыль',
  goat_horn: 'Козий рог',
  gold_block: 'Золотой блок',
  gold_ingot: 'Золотой слиток',
  gold_nugget: 'Золотой самородок',
  gold_ore: 'Золотая руда',
  golden_apple: 'Золотое яблоко',
  golden_axe: 'Золотой топор',
  golden_boots: 'Золотые ботинки',
  golden_carrot: 'Золотая морковь',
  golden_chestplate: 'Золотой нагрудник',
  golden_helmet: 'Золотой шлем',
  golden_hoe: 'Золотая мотыга',
  golden_horse_armor: 'Золотая конская броня',
  golden_leggings: 'Золотые поножи',
  golden_pickaxe: 'Золотая кирка',
  golden_shovel: 'Золотая лопата',
  golden_sword: 'Золотой меч',
  granite: 'Гранит',
  grass: 'Трава',
  grass_block: 'Блок травы',
  gravel: 'Гравий',
  grindstone: 'Точило',
  gunpowder: 'Порох',
  hanging_roots: 'Свисающие корни',
  hay_block: 'Сноп сена',
  heart_of_the_sea: 'Сердце моря',
  heavy_core: 'Тяжёлое ядро',
  honey_block: 'Блок мёда',
  honey_bottle: 'Бутылочка мёда',
  honeycomb: 'Пчелиные соты',
  honeycomb_block: 'Блок пчелиных сот',
  hopper: 'Загрузочная воронка',
  hopper_minecart: 'Вагонетка с воронкой',
  ice: 'Лёд',
  ink_sac: 'Чернильный мешок',
  iron_axe: 'Железный топор',
  iron_bars: 'Железная решётка',
  iron_block: 'Железный блок',
  iron_boots: 'Железные ботинки',
  iron_chestplate: 'Железный нагрудник',
  iron_door: 'Железная дверь',
  iron_helmet: 'Железный шлем',
  iron_hoe: 'Железная мотыга',
  iron_horse_armor: 'Железная конская броня',
  iron_ingot: 'Железный слиток',
  iron_leggings: 'Железные поножи',
  iron_nugget: 'Железный самородок',
  iron_ore: 'Железная руда',
  iron_pickaxe: 'Железная кирка',
  iron_shovel: 'Железная лопата',
  iron_sword: 'Железный меч',
  iron_trapdoor: 'Железный люк',
  item_frame: 'Рамка',
  jack_o_lantern: 'Светильник Джека',
  jukebox: 'Проигрыватель',
  kelp: 'Ламинария',
  ladder: 'Лестница',
  lantern: 'Фонарь',
  lapis_block: 'Лазуритовый блок',
  lapis_lazuli: 'Лазурит',
  lapis_ore: 'Лазуритовая руда',
  lava_bucket: 'Ведро лавы',
  lead: 'Повод',
  leather: 'Кожа',
  leather_boots: 'Кожаные ботинки',
  leather_chestplate: 'Кожаная куртка',
  leather_helmet: 'Кожаный шлем',
  leather_horse_armor: 'Кожаная конская броня',
  leather_leggings: 'Кожаные штаны',
  lectern: 'Кафедра',
  lever: 'Рычаг',
  light: 'Свет',
  lightning_rod: 'Громоотвод',
  lily_pad: 'Кувшинка',
  lodestone: 'Магнетит',
  loom: 'Ткацкий станок',
  mace: 'Булава',
  magma_block: 'Блок магмы',
  magma_cream: 'Сгусток магмы',
  mangrove_roots: 'Корни мангрового дерева',
  map: 'Карта',
  melon: 'Арбуз',
  melon_seeds: 'Семена арбуза',
  melon_slice: 'Ломтик арбуза',
  milk_bucket: 'Ведро молока',
  minecart: 'Вагонетка',
  moss_block: 'Блок мха',
  moss_carpet: 'Ковёр из мха',
  mossy_cobblestone: 'Замшелый булыжник',
  mud: 'Грязь',
  mud_bricks: 'Глиняные кирпичи',
  mushroom_stem: 'Ножка гриба',
  mushroom_stew: 'Тушёные грибы',
  mutton: 'Сырая баранина',
  mycelium: 'Мицелий',
  name_tag: 'Бирка',
  nautilus_shell: 'Раковина наутилуса',
  nether_brick: 'Незерский кирпич',
  nether_bricks: 'Незерские кирпичи',
  nether_gold_ore: 'Незерская золотая руда',
  nether_quartz_ore: 'Кварцевая руда',
  nether_star: 'Звезда Нижнего мира',
  nether_wart: 'Адский нарост',
  nether_wart_block: 'Блок адского нароста',
  netherite_axe: 'Незеритовый топор',
  netherite_block: 'Незеритовый блок',
  netherite_boots: 'Незеритовые ботинки',
  netherite_chestplate: 'Незеритовый нагрудник',
  netherite_helmet: 'Незеритовый шлем',
  netherite_hoe: 'Незеритовая мотыга',
  netherite_ingot: 'Незеритовый слиток',
  netherite_leggings: 'Незеритовые поножи',
  netherite_pickaxe: 'Незеритовая кирка',
  netherite_scrap: 'Незеритовый обломок',
  netherite_shovel: 'Незеритовая лопата',
  netherite_sword: 'Незеритовый меч',
  netherrack: 'Незерракт',
  note_block: 'Нотный блок',
  observer: 'Наблюдатель',
  obsidian: 'Обсидиан',
  packed_ice: 'Плотный лёд',
  packed_mud: 'Утрамбованная грязь',
  painting: 'Картина',
  paper: 'Бумага',
  phantom_membrane: 'Мембрана фантома',
  piglin_head: 'Голова пиглина',
  pink_petals: 'Розовые лепестки',
  piston: 'Поршень',
  player_head: 'Голова игрока',
  podzol: 'Подзол',
  pointed_dripstone: 'Капельник',
  poisonous_potato: 'Ядовитый картофель',
  polished_andesite: 'Полированный андезит',
  polished_basalt: 'Полированный базальт',
  polished_blackstone: 'Полированный чернокамень',
  polished_deepslate: 'Полированный сланец',
  polished_diorite: 'Полированный диорит',
  polished_granite: 'Полированный гранит',
  popped_chorus_fruit: 'Прожаренный плод хоруса',
  porkchop: 'Сырая свинина',
  potato: 'Картофель',
  potion: 'Зелье',
  powder_snow_bucket: 'Ведро рыхлого снега',
  powered_rail: 'Активирующие рельсы',
  prismarine: 'Призмарин',
  prismarine_crystals: 'Кристалл призмарина',
  prismarine_shard: 'Осколок призмарина',
  pufferfish: 'Иглобрюх',
  pufferfish_bucket: 'Ведро с иглобрюхом',
  pumpkin: 'Тыква',
  pumpkin_pie: 'Тыквенный пирог',
  pumpkin_seeds: 'Тыквенные семечки',
  purple_shulker_box: 'Фиолетовый шалкеровый ящик',
  purpur_block: 'Пурпурный блок',
  purpur_pillar: 'Пурпурный пилон',
  quartz: 'Кварц Нижнего мира',
  quartz_block: 'Кварцевый блок',
  quartz_bricks: 'Кварцевые кирпичи',
  quartz_pillar: 'Кварцевая колонна',
  rabbit: 'Сырая крольчатина',
  rabbit_foot: 'Кроличья лапка',
  rabbit_hide: 'Кроличья шкура',
  rabbit_stew: 'Кроличий тушёнка',
  rail: 'Рельсы',
  raw_copper: 'Необработанная медь',
  raw_copper_block: 'Блок необработанной меди',
  raw_gold: 'Необработанное золото',
  raw_gold_block: 'Блок необработанного золота',
  raw_iron: 'Необработанное железо',
  raw_iron_block: 'Блок необработанного железа',
  recovery_compass: 'Компас возврата',
  red_mushroom: 'Красный гриб',
  red_mushroom_block: 'Блок красного гриба',
  red_sand: 'Красный песок',
  red_sandstone: 'Красный песчаник',
  redstone: 'Редстоуновая пыль',
  redstone_block: 'Редстоуновый блок',
  redstone_lamp: 'Редстоуновый фонарь',
  redstone_ore: 'Редстоуновая руда',
  redstone_torch: 'Редстоуновый факел',
  repeater: 'Редстоуновый повторитель',
  respawn_anchor: 'Якорь возрождения',
  rotten_flesh: 'Гнилая плоть',
  saddle: 'Седло',
  salmon: 'Сырой лосось',
  salmon_bucket: 'Ведро с лососем',
  sand: 'Песок',
  sandstone: 'Песчаник',
  scaffolding: 'Подмостки',
  sculk: 'Скалк',
  sculk_catalyst: 'Скалковый катализатор',
  sculk_sensor: 'Скалковый сенсор',
  sculk_shrieker: 'Скалковый крикун',
  sculk_vein: 'Скалковая жила',
  scute: 'Щиток',
  sea_lantern: 'Морской фонарь',
  sea_pickle: 'Морской огурец',
  seagrass: 'Морская трава',
  shears: 'Ножницы',
  shield: 'Щит',
  shulker_box: 'Шалкеровый ящик',
  shulker_shell: 'Панцирь шалкера',
  slime_ball: 'Сгусток слизи',
  slime_block: 'Блок слизи',
  smithing_table: 'Кузнечный стол',
  smoker: 'Коптильня',
  smooth_basalt: 'Гладкий базальт',
  smooth_quartz: 'Гладкий кварцевый блок',
  smooth_red_sandstone: 'Гладкий красный песчаник',
  smooth_sandstone: 'Гладкий песчаник',
  smooth_stone: 'Гладкий камень',
  snow: 'Снег',
  snow_block: 'Блок снега',
  snowball: 'Снежок',
  soul_campfire: 'Костёр душ',
  soul_lantern: 'Фонарь душ',
  soul_sand: 'Песок душ',
  soul_soil: 'Почва душ',
  soul_torch: 'Факел душ',
  spawn_egg: 'Яйцо призыва',
  spectral_arrow: 'Спектральная стрела',
  spider_eye: 'Паучий глаз',
  sponge: 'Губка',
  spore_blossom: 'Спороцвет',
  spyglass: 'Подзорная труба',
  stick: 'Палка',
  sticky_piston: 'Липкий поршень',
  stone: 'Камень',
  stone_axe: 'Каменный топор',
  stone_brick_slab: 'Плита из каменного кирпича',
  stone_bricks: 'Каменные кирпичи',
  stone_button: 'Каменная кнопка',
  stone_hoe: 'Каменная мотыга',
  stone_pickaxe: 'Каменная кирка',
  stone_pressure_plate: 'Каменная нажимная плита',
  stone_shovel: 'Каменная лопата',
  stone_sword: 'Каменный меч',
  stonecutter: 'Камнерез',
  string: 'Нить',
  stripped_oak_log: 'Обтёсанное дубовое бревно',
  stripped_oak_wood: 'Обтёсанная дубовая древесина',
  structure_block: 'Блок структуры',
  sugar: 'Сахар',
  sugar_cane: 'Сахарный тростник',
  sunflower: 'Подсолнух',
  suspicious_stew: 'Подозрительное рагу',
  sweet_berries: 'Сладкие ягоды',
  target: 'Мишень',
  tnt: 'Динамит',
  tnt_minecart: 'Вагонетка с динамитом',
  torch: 'Факел',
  totem_of_undying: 'Тотем бессмертия',
  trident: 'Трезубец',
  tripwire_hook: 'Натяжной датчик',
  tropical_fish: 'Тропическая рыба',
  tropical_fish_bucket: 'Ведро с тропической рыбой',
  tuff: 'Туф',
  turtle_helmet: 'Черепаший панцирь',
  twisting_vines: 'Вьющиеся лианы',
  vault: 'Хранилище',
  verdant_froglight: 'Зеленоватый квакарь',
  vine: 'Лианы',
  warped_door: 'Искажённая дверь',
  warped_fungus: 'Искажённый гриб',
  warped_fungus_on_a_stick: 'Искажённый гриб на удочке',
  warped_hyphae: 'Искажённые гифы',
  warped_nylium: 'Искажённый нилий',
  warped_planks: 'Искажённые доски',
  warped_roots: 'Искажённые корни',
  warped_slab: 'Искажённая плита',
  warped_stairs: 'Искажённые ступеньки',
  warped_stem: 'Искажённый стебель',
  warped_trapdoor: 'Искажённый люк',
  water_bucket: 'Ведро воды',
  waxed_copper_block: 'Вощёный медный блок',
  waxed_cut_copper: 'Вощёный резный медный блок',
  weathered_copper: 'Состаренная медь',
  web: 'Паутина',
  weeping_vines: 'Плачущие лианы',
  wet_sponge: 'Мокрая губка',
  wheat: 'Пшеница',
  wheat_seeds: 'Семена пшеницы',
  white_banner: 'Белый флаг',
  white_bed: 'Белая кровать',
  white_candle: 'Белая свеча',
  white_carpet: 'Белый ковёр',
  white_concrete: 'Белый бетон',
  white_dye: 'Белый краситель',
  white_stained_glass: 'Белое стекло',
  white_wool: 'Белая шерсть',
  wind_charge: 'Заряд ветра',
  wither_rose: 'Роза Иссушителя',
  wither_skeleton_skull: 'Череп скелета-иссушителя',
  wooden_axe: 'Деревянный топор',
  wooden_hoe: 'Деревянная мотыга',
  wooden_pickaxe: 'Деревянная кирка',
  wooden_shovel: 'Деревянная лопата',
  wooden_sword: 'Деревянный меч',
  written_book: 'Завершённая книга',
  yellow_banner: 'Жёлтый флаг',
  yellow_bed: 'Жёлтая кровать',
  yellow_candle: 'Жёлтая свеча',
  yellow_carpet: 'Жёлтый ковёр',
  yellow_concrete: 'Жёлтый бетон',
  yellow_dye: 'Жёлтый краситель',
  yellow_stained_glass: 'Жёлтое стекло',
  yellow_wool: 'Жёлтая шерсть'
};

const colorAdjM = { black: 'Чёрный', blue: 'Синий', brown: 'Коричневый', cyan: 'Бирюзовый', gray: 'Серый', green: 'Зелёный', light_blue: 'Голубой', light_gray: 'Светло-серый', lime: 'Лаймовый', magenta: 'Пурпурный', orange: 'Оранжевый', pink: 'Розовый', purple: 'Фиолетовый', red: 'Красный', white: 'Белый', yellow: 'Жёлтый' };
const colorAdjF = { black: 'Чёрная', blue: 'Синяя', brown: 'Коричневая', cyan: 'Бирюзовая', gray: 'Серая', green: 'Зелёная', light_blue: 'Голубая', light_gray: 'Светло-серая', lime: 'Лаймовая', magenta: 'Пурпурная', orange: 'Оранжевая', pink: 'Розовая', purple: 'Фиолетовая', red: 'Красная', white: 'Белая', yellow: 'Жёлтая' };
const colorAdjN = { black: 'Чёрное', blue: 'Синее', brown: 'Коричневое', cyan: 'Бирюзовое', gray: 'Серое', green: 'Зелёное', light_blue: 'Голубое', light_gray: 'Светло-серое', lime: 'Лаймовое', magenta: 'Пурпурное', orange: 'Оранжевое', pink: 'Розовое', purple: 'Фиолетовое', red: 'Красное', white: 'Белое', yellow: 'Жёлтое' };
const colorAdjPl = { black: 'Чёрные', blue: 'Синие', brown: 'Коричневые', cyan: 'Бирюзовые', gray: 'Серые', green: 'Зелёные', light_blue: 'Голубые', light_gray: 'Светло-серые', lime: 'Лаймовые', magenta: 'Пурпурные', orange: 'Оранжевые', pink: 'Розовые', purple: 'Фиолетовые', red: 'Красные', white: 'Белые', yellow: 'Жёлтые' };

const woodAdjM = { acacia: 'Акациевый', birch: 'Берёзовый', cherry: 'Вишнёвый', dark_oak: 'Тёмно-дубовый', jungle: 'Тропический', mangrove: 'Мангровый', oak: 'Дубовый', pale_oak: 'Бледно-дубовый', spruce: 'Еловый', bamboo: 'Бамбуковый', crimson: 'Багровый', warped: 'Искажённый' };
const woodAdjF = { acacia: 'Акациевая', birch: 'Берёзовая', cherry: 'Вишнёвая', dark_oak: 'Тёмно-дубовая', jungle: 'Тропическая', mangrove: 'Мангровая', oak: 'Дубовая', pale_oak: 'Бледно-дубовая', spruce: 'Еловая', bamboo: 'Бамбуковая', crimson: 'Багровая', warped: 'Искажённая' };
const woodAdjN = { acacia: 'Акациевое', birch: 'Берёзовое', cherry: 'Вишнёвое', dark_oak: 'Тёмно-дубовое', jungle: 'Тропическое', mangrove: 'Мангровое', oak: 'Дубовое', pale_oak: 'Бледно-дубовое', spruce: 'Еловое', bamboo: 'Бамбуковое', crimson: 'Багровое', warped: 'Искажённое' };
const woodAdjPl = { acacia: 'Акациевые', birch: 'Берёзовые', cherry: 'Вишнёвые', dark_oak: 'Тёмно-дубовые', jungle: 'Тропические', mangrove: 'Мангровые', oak: 'Дубовые', pale_oak: 'Бледно-дубовые', spruce: 'Еловые', bamboo: 'Бамбуковые', crimson: 'Багровые', warped: 'Искажённые' };

files.forEach(id => {
  if (dict[id]) return;

  // Wood pattern
  for (const wood of Object.keys(woodAdjM)) {
    if (id === `${wood}_planks`) { dict[id] = `${woodAdjPl[wood]} доски`; return; }
    if (id === `${wood}_door`) { dict[id] = `${woodAdjF[wood]} дверь`; return; }
    if (id === `${wood}_trapdoor`) { dict[id] = `${woodAdjM[wood]} люк`; return; }
    if (id === `${wood}_button`) { dict[id] = `${woodAdjF[wood]} кнопка`; return; }
    if (id === `${wood}_pressure_plate`) { dict[id] = `${woodAdjF[wood]} нажимная плита`; return; }
    if (id === `${wood}_fence`) { dict[id] = `${woodAdjM[wood]} забор`; return; }
    if (id === `${wood}_fence_gate`) { dict[id] = `${woodAdjF[wood]} калитка`; return; }
    if (id === `${wood}_slab`) { dict[id] = `${woodAdjF[wood]} плита`; return; }
    if (id === `${wood}_stairs`) { dict[id] = `${woodAdjPl[wood]} ступеньки`; return; }
    if (id === `${wood}_sign`) { dict[id] = `${woodAdjF[wood]} табличка`; return; }
    if (id === `${wood}_hanging_sign`) { dict[id] = `${woodAdjF[wood]} подвесная табличка`; return; }
    if (id === `${wood}_boat`) { dict[id] = `${woodAdjF[wood]} лодка`; return; }
    if (id === `${wood}_chest_boat`) { dict[id] = `${woodAdjF[wood]} лодка с сундуком`; return; }
    if (id === `${wood}_log`) { dict[id] = `${woodAdjN[wood]} бревно`; return; }
    if (id === `${wood}_wood`) { dict[id] = `${woodAdjF[wood]} древесина`; return; }
    if (id === `${wood}_sapling`) { dict[id] = `Саженец (${woodAdjM[wood].toLowerCase()})`; return; }
    if (id === `${wood}_leaves`) { dict[id] = `Листья (${woodAdjM[wood].toLowerCase()})`; return; }
  }

  // Color pattern
  for (const color of Object.keys(colorAdjM)) {
    if (id === `${color}_banner`) { dict[id] = `${colorAdjM[color]} флаг`; return; }
    if (id === `${color}_bed`) { dict[id] = `${colorAdjF[color]} кровать`; return; }
    if (id === `${color}_candle`) { dict[id] = `${colorAdjF[color]} свеча`; return; }
    if (id === `${color}_carpet`) { dict[id] = `${colorAdjM[color]} ковёр`; return; }
    if (id === `${color}_concrete`) { dict[id] = `${colorAdjM[color]} бетон`; return; }
    if (id === `${color}_concrete_powder`) { dict[id] = `${colorAdjM[color]} сухой бетон`; return; }
    if (id === `${color}_dye`) { dict[id] = `${colorAdjM[color]} краситель`; return; }
    if (id === `${color}_glazed_terracotta`) { dict[id] = `${colorAdjF[color]} глазурованная керамика`; return; }
    if (id === `${color}_shulker_box`) { dict[id] = `${colorAdjM[color]} шалкеровый ящик`; return; }
    if (id === `${color}_stained_glass`) { dict[id] = `${colorAdjN[color]} стекло`; return; }
    if (id === `${color}_stained_glass_pane`) { dict[id] = `${colorAdjF[color]} стеклянная панель`; return; }
    if (id === `${color}_terracotta`) { dict[id] = `${colorAdjF[color]} керамика`; return; }
    if (id === `${color}_wool`) { dict[id] = `${colorAdjF[color]} шерсть`; return; }
    if (id === `${color}_bundle`) { dict[id] = `${colorAdjM[color]} мешок`; return; }
  }

  // Spawn eggs
  if (id.endsWith('_spawn_egg')) {
    const mob = id.replace('_spawn_egg', '').replace(/_/g, ' ');
    dict[id] = `Яйцо призыва (${mob})`;
    return;
  }

  // Music discs
  if (id.startsWith('music_disc_')) {
    const disc = id.replace('music_disc_', '');
    dict[id] = `Музыкальная пластинка (${disc})`;
    return;
  }

  // Smithing templates
  if (id.endsWith('_smithing_template')) {
    const template = id.replace('_smithing_template', '').replace(/_/g, ' ');
    dict[id] = `Кузнечный шаблон (${template})`;
    return;
  }

  // Pottery sherds
  if (id.endsWith('_pottery_sherd')) {
    const sherd = id.replace('_pottery_sherd', '').replace(/_/g, ' ');
    dict[id] = `Глиняный черепок (${sherd})`;
    return;
  }

  // Banner patterns
  if (id.endsWith('_banner_pattern')) {
    const pattern = id.replace('_banner_pattern', '').replace(/_/g, ' ');
    dict[id] = `Узор флага (${pattern})`;
    return;
  }

  // Fallback translation rules for remaining items
  let name = id.replace(/_/g, ' ');
  name = name.charAt(0).toUpperCase() + name.slice(1);
  dict[id] = name;
});

console.log('Total files mapped:', files.length, 'Total keys in dict:', Object.keys(dict).length);

// --- SCAN CUSTOM GOD ITEMS ---
const customItemAssets = {
  automaton_blank: '/assets/items/nether_brick.png',
  [dict.iron_pickaxe]: '/assets/items/iron_pickaxe.png'
}
const customRuItemNames = {
  tool_box: 'Ящик инструментов',
  automaton_blank: 'Заготовка автоматона',
  energy_cell: 'Энергоячейка',
  [dict.iron_pickaxe]: dict.iron_pickaxe
}
const localItemRoutes = {
  tool_box: '/guide/mechanics/automatons#ящик-инструментов',
  automaton_blank: '/guide/mechanics/automatons#заготовка-автоматона',
  energy_cell: '/guide/mechanics/automatons#энергоячеика'
}
const customItemTypes = {};

function scanCustomItems(dir) {
  if (!fs.existsSync(dir)) return;
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      scanCustomItems(fullPath);
    } else if (file.endsWith('.md') && !file.endsWith('index.md')) {
      const content = fs.readFileSync(fullPath, 'utf-8');
      const filenameTitle = path.basename(file, '.md').trim();
      const relativeRoute = '/' + path.relative(path.join(__dirname, '../docs'), fullPath)
        .replace(/\\/g, '/')
        .replace(/\.md$/, '');

      // Parse YAML frontmatter fields
      const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      let title = filenameTitle;
      let type = '';
      let imgPath = null;

      if (fmMatch) {
        const fmText = fmMatch[1];
        const titleMatch = fmText.match(/title:\s*["']?(.*?)["']?\r?$/m);
        if (titleMatch && titleMatch[1].trim()) title = titleMatch[1].trim();

        const typeMatch = fmText.match(/type:\s*["']?(.*?)["']?\r?$/m);
        if (typeMatch && typeMatch[1].trim()) type = typeMatch[1].trim();

        const imgFmMatch = fmText.match(/img:\s*["']?(.*?)["']?\r?$/m);
        if (imgFmMatch && imgFmMatch[1].trim()) imgPath = imgFmMatch[1].trim();
      }

      // Fallback extract image path from markdown body if not in frontmatter
      if (!imgPath) {
        const imgMatch = content.match(/!\[.*?\]\((.*?)\)/);
        if (imgMatch) imgPath = imgMatch[1].split(' ')[0].trim();
      }

      let imgKey = null;
      if (imgPath) {
        imgKey = path.basename(imgPath, path.extname(imgPath)).trim();
      }

      const keys = new Set();
      if (title) {
        keys.add(title);
        keys.add(title.toLowerCase());
        keys.add(title.replace(/ /g, '_'));
        keys.add(title.toLowerCase().replace(/ /g, '_'));
      }
      if (filenameTitle) {
        keys.add(filenameTitle);
        keys.add(filenameTitle.toLowerCase());
        keys.add(filenameTitle.replace(/ /g, '_'));
        keys.add(filenameTitle.toLowerCase().replace(/ /g, '_'));
      }
      if (imgKey) {
        keys.add(imgKey);
        keys.add(imgKey.toLowerCase());
        keys.add(imgKey.replace(/_/g, ' '));
        keys.add(imgKey.toLowerCase().replace(/_/g, ' '));
      }

      keys.forEach(k => {
        if (!k) return;
        customRuItemNames[k] = title;
        localItemRoutes[k] = relativeRoute;
        if (type) customItemTypes[k] = type;
        if (imgPath) customItemAssets[k] = imgPath;
      });
    }
  });
}

function scanCustomAssetDir(assetDir, webPrefix, isModelDir = false) {
  if (!fs.existsSync(assetDir)) return;
  const files = fs.readdirSync(assetDir);
  files.forEach(f => {
    const ext = path.extname(f);
    if (ext === '.png' || ext === '.gif') {
      const base = path.basename(f, ext).trim();
      const webPath = `${webPrefix}/${f}`;
      const keys = [base, base.toLowerCase(), base.replace(/_/g, ' '), base.toLowerCase().replace(/_/g, ' ')];
      
      if (isModelDir && base.endsWith('_gui')) {
        const rootBase = base.replace(/_gui$/, '');
        keys.push(rootBase, rootBase.toLowerCase(), rootBase.replace(/_/g, ' '), rootBase.toLowerCase().replace(/_/g, ' '));
      }
      
      keys.forEach(k => {
        if (!customItemAssets[k]) {
          customItemAssets[k] = webPath;
        }
      });
    }
  });
}

scanCustomAssetDir(path.join(__dirname, '../docs/public/assets/items/custom/models_preview'), '/assets/items/custom/models_preview', true);
scanCustomAssetDir(path.join(__dirname, '../docs/public/assets/items/custom/small'), '/assets/items/custom/small');
scanCustomAssetDir(path.join(__dirname, '../docs/public/assets/items/custom'), '/assets/items/custom');

const knownCustomTitles = {
  shade_helmet: 'Шлем отвода глаз',
  shade_chestplate: 'Нагрудник отвода глаз',
  shade_leggings: 'Поножи отвода глаз',
  shade_boots: 'Ботинки отвода глаз',
  wood_helmet: 'Древесный шлем',
  wood_chestplate: 'Древесный нагрудник',
  wood_leggings: 'Древесные поножи',
  wood_boots: 'Древесные ботинки',
  steel_helmet: 'Стальной шлем',
  steel_chestplate: 'Стальной нагрудник',
  steel_leggings: 'Стальные поножи',
  steel_boots: 'Стальные ботинки',
  pufferfish_helmet: 'Шлем Иглобрюха',
  pufferfish_chestplate: 'Кираса Иглобрюха',
  pufferfish_leggings: 'Поножи Иглобрюха',
  pufferfish_boots: 'Ботинки Иглобрюха',
  light_armor_helmet: 'Лёгкий шлем',
  light_armor_chestplate: 'Лёгкий нагрудник',
  light_armor_leggings: 'Лёгкие поножи',
  light_armor_boots: 'Лёгкие ботинки',
  floatcover_helmet: 'Шлем водяного покрова',
  floatcover_chestplate: 'Нагрудник водяного покрова',
  floatcover_leggings: 'Поножи водяного покрова',
  floatcover_boots: 'Ботинки водяного покрова',
  red_helmet: 'Красный шлем',
  red_chestplate: 'Красный нагрудник',
  red_leggings: 'Красные поножи',
  red_boots: 'Красные ботинки',
};

Object.entries(knownCustomTitles).forEach(([key, title]) => {
  const keys = [key, key.toLowerCase(), key.replace(/_/g, ' '), key.toLowerCase().replace(/_/g, ' ')];
  keys.forEach(k => {
    if (!customRuItemNames[k]) customRuItemNames[k] = title;
  });
});

const godsItemsDir = path.join(__dirname, '../docs/gods/items');
scanCustomItems(godsItemsDir);
console.log('Custom items mapped count:', Object.keys(customRuItemNames).length);

const customEnchantedItems = {
  'enchanted_book': true,
  'enchanted_golden_apple': true,
  'enchanted_golden_poisonous_potato': true,
  'жемчуг_космоса': true,
  'жемчуг космоса': true,
  'ключ_измерений': true,
  'ключ измерений': true,
  'барьер_цепей': true,
  'барьер цепей': true,
  'лазуритовый_резонатор': true,
  'лазуритовый резонатор': true
};

const tsContent = `// Auto-generated Russian Minecraft Item Names Dictionary
export const ruItemNames: Record<string, string> = ${JSON.stringify(dict, null, 2)};
export const customItemAssets: Record<string, string> = ${JSON.stringify(customItemAssets, null, 2)};
export const customRuItemNames: Record<string, string> = ${JSON.stringify(customRuItemNames, null, 2)};
export const localItemRoutes: Record<string, string> = ${JSON.stringify(localItemRoutes, null, 2)};
export const customItemTypes: Record<string, string> = ${JSON.stringify(customItemTypes, null, 2)};
export const customEnchantedItems: Record<string, boolean> = ${JSON.stringify(customEnchantedItems, null, 2)};

export const cleanItemName = (name: string): string => {
  if (!name) return ''
  return name.replace(/:(enchanted|e|glint)|[#?](enchanted|e|glint)/i, '').trim()
}

export const defaultEnchantedItems = new Set([
  'enchanted_book',
  'enchanted_golden_apple',
  'enchanted_golden_poisonous_potato',
  'жемчуг_космоса',
  'жемчуг космоса',
  'ключ_измерений',
  'ключ измерений',
  'барьер_цепей',
  'барьер цепей',
  'лазуритовый_резонатор',
  'лазуритовый резонатор'
])

export const isItemEnchanted = (itemName: string): boolean => {
  if (!itemName) return false
  if (/:(enchanted|e|glint)|[#?](enchanted|e|glint)/i.test(itemName)) return true
  const clean = cleanItemName(itemName).toLowerCase()
  const cleanUnderscored = clean.replace(/ /g, '_')
  if (defaultEnchantedItems.has(clean) || defaultEnchantedItems.has(cleanUnderscored)) return true
  if (customEnchantedItems[clean] || customEnchantedItems[cleanUnderscored]) return true
  return false
}

export const getItemTitle = (itemName: string): string => {
  if (!itemName) return ''
  itemName = cleanItemName(itemName)
  const cleanName = itemName.trim()
  const lowerName = cleanName.toLowerCase()
  const underscored = cleanName.replace(/ /g, '_')
  const lowerUnderscored = lowerName.replace(/ /g, '_')
  const spaced = cleanName.replace(/_/g, ' ')
  const lowerSpaced = lowerName.replace(/_/g, ' ')

  if (customRuItemNames[cleanName]) return customRuItemNames[cleanName]
  if (customRuItemNames[lowerName]) return customRuItemNames[lowerName]
  if (customRuItemNames[underscored]) return customRuItemNames[underscored]
  if (customRuItemNames[lowerUnderscored]) return customRuItemNames[lowerUnderscored]
  if (customRuItemNames[spaced]) return customRuItemNames[spaced]
  if (customRuItemNames[lowerSpaced]) return customRuItemNames[lowerSpaced]

  if (ruItemNames[lowerUnderscored]) return ruItemNames[lowerUnderscored]
  if (ruItemNames[lowerName]) return ruItemNames[lowerName]

  return cleanName.split(/[_ ]/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
}

export const getItemType = (itemName: string): string => {
  if (!itemName) return ''
  itemName = cleanItemName(itemName)
  const cleanName = itemName.trim()
  const lowerName = cleanName.toLowerCase()
  const underscored = cleanName.replace(/ /g, '_')
  const lowerUnderscored = lowerName.replace(/ /g, '_')
  const spaced = cleanName.replace(/_/g, ' ')
  const lowerSpaced = lowerName.replace(/_/g, ' ')

  if (customItemTypes[cleanName]) return customItemTypes[cleanName]
  if (customItemTypes[lowerName]) return customItemTypes[lowerName]
  if (customItemTypes[underscored]) return customItemTypes[underscored]
  if (customItemTypes[lowerUnderscored]) return customItemTypes[lowerUnderscored]
  if (customItemTypes[spaced]) return customItemTypes[spaced]
  if (customItemTypes[lowerSpaced]) return customItemTypes[lowerSpaced]

  return ''
}

export const getItemWikiUrl = (itemName: string): string => {
  if (!itemName) return ''
  itemName = cleanItemName(itemName)
  const cleanName = itemName.trim()
  const lowerName = cleanName.toLowerCase()
  const underscored = cleanName.replace(/ /g, '_')
  const lowerUnderscored = lowerName.replace(/ /g, '_')
  const spaced = cleanName.replace(/_/g, ' ')
  const lowerSpaced = lowerName.replace(/_/g, ' ')

  if (localItemRoutes[cleanName]) return localItemRoutes[cleanName]
  if (localItemRoutes[lowerName]) return localItemRoutes[lowerName]
  if (localItemRoutes[underscored]) return localItemRoutes[underscored]
  if (localItemRoutes[lowerUnderscored]) return localItemRoutes[lowerUnderscored]
  if (localItemRoutes[spaced]) return localItemRoutes[spaced]
  if (localItemRoutes[lowerSpaced]) return localItemRoutes[lowerSpaced]

  const title = getItemTitle(itemName)
  return \`https://ru.minecraft.wiki/w/\${encodeURIComponent(title.replace(/ /g, '_'))}\`
}

export const getItemAlt = (itemName: string): string => {
  if (!itemName) return ''
  itemName = cleanItemName(itemName)
  const title = getItemTitle(itemName)
  return \`Иконка \${title}.png: Спрайт для инвентаря, как показано в игре.\`
}

export const isModelPath = (src: string): boolean => {
  if (!src) return false
  return src.includes('/models_preview/') || src.includes('/models_png/')
}

export const isModelItem = (itemName: string): boolean => {
  if (!itemName) return false
  const src = getItemSrc(itemName)
  return isModelPath(src)
}

export const normalizeItemSrc = (src: string): string => {
  if (!src) return ''
  let cleaned = src.trim().split(' ')[0].split('?')[0].split('{')[0]
  if (cleaned.includes('/assets/items/custom/big/models_png/')) {
    cleaned = cleaned.replace('/assets/items/custom/big/models_png/', '/assets/items/custom/models_preview/')
  }
  if (cleaned.includes('/assets/items/custom/big/')) {
    const file = cleaned.split('/assets/items/custom/big/')[1]
    const baseName = file.replace(/\\.(png|gif|jpg|webp)$/i, '')
    if (customItemAssets[baseName]) {
      return customItemAssets[baseName]
    }
    if (customItemAssets[baseName + '_gui']) {
      return customItemAssets[baseName + '_gui']
    }
    return \`/assets/items/custom/small/\${file.replace(/\\.gif$/i, '.png')}\`
  }
  if (cleaned.startsWith('/')) {
    return cleaned
  }
  return getItemSrc(cleaned)
}

export const getItemSrc = (itemName: string): string => {
  if (!itemName) return ''
  itemName = cleanItemName(itemName)
  if (itemName.startsWith('/') || itemName.includes('.')) {
    return normalizeItemSrc(itemName)
  }
  const cleanName = itemName.trim()
  const lowerName = cleanName.toLowerCase()
  const underscored = cleanName.replace(/ /g, '_')
  const lowerUnderscored = lowerName.replace(/ /g, '_')
  const spaced = cleanName.replace(/_/g, ' ')
  const lowerSpaced = lowerName.replace(/_/g, ' ')

  if (customItemAssets[cleanName]) return customItemAssets[cleanName]
  if (customItemAssets[lowerName]) return customItemAssets[lowerName]
  if (customItemAssets[underscored]) return customItemAssets[underscored]
  if (customItemAssets[lowerUnderscored]) return customItemAssets[lowerUnderscored]
  if (customItemAssets[spaced]) return customItemAssets[spaced]
  if (customItemAssets[lowerSpaced]) return customItemAssets[lowerSpaced]

  return \`/assets/items/\${cleanName}.png\`
}
`;

fs.writeFileSync(path.join(__dirname, '../docs/.vitepress/theme/minecraft_inventory/itemUtils.ts'), tsContent);
console.log('Successfully generated itemUtils.ts!');



