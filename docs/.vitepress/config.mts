import { defineConfig } from 'vitepress';
import fs from 'fs';
import path from 'path';
import unlistedPages from './unlisted-pages.json';

interface SidebarOptions {
  mechanicsSection?: 'none' | 'gods' | 'physics' | 'transport' | 'utilities';
  god?: '1_infinitum' | '2_mater' | '3_fungus' | '4_finis' | '5_bellum' | '6_cosm' | '7_distorta' | '8_ignos';
  godItems?: boolean;
  catalog?: 'general' | 'mobs';
}

type SidebarIcon =
  | 'compass' | 'temple' | 'drop' | 'arch' | 'cube' | 'wrench' | 'sparkles' | 'map' | 'question'
  | 'Atheism' | 'Bellum' | 'Cosm' | 'Distorta' | 'Finis' | 'Fungus' | 'Ignos' | 'Infinitum' | 'Mater'

function sidebarLabel(text: string, icon: SidebarIcon) {
  const safeText = text.replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]!)
  return `<span class="sidebar-nav-icon" aria-hidden="true" style="--sidebar-nav-icon-image: url('/assets/sidebar-icons/${icon}.svg')"></span>${safeText}`
}

function getFolderSidebar(folder: string) {
  const dirPath = path.resolve(__dirname, '..' + folder);
  if (!fs.existsSync(dirPath)) return [];
  const files = fs.readdirSync(dirPath).filter(file =>
    file.endsWith('.md') && file !== 'index.md' && !unlistedPages.includes(folder + '/' + file.slice(0, -3))
  );
  return files.map(file => {
    const name = file.replace(/\.md$/, '');
    return {
      text: name,
      link: folder + '/' + name.replace(/ /g, '%20')
    };
  });
}

function getGodItemsSidebar(godFolder: string) {
  return getFolderSidebar('/gods/items/' + godFolder);
}

function getWikiSidebar(options: SidebarOptions = {}) {
  const { mechanicsSection = 'none', god, godItems = false, catalog } = options;

  return [
    {
      text: sidebarLabel('Для новичков', 'compass'),
      items: [
        { text: sidebarLabel('Быстрый старт', 'compass'), link: '/guide/start' },
        { text: sidebarLabel('Часто задаваемые вопросы', 'question'), link: '/guide/faq/' },
        { text: sidebarLabel('Кастомные крафты', 'wrench'), link: '/guide/faq/custom_crafts' },
        { text: sidebarLabel('Локации и Мир', 'map'), link: '/guide/places/' }
      ]
    },
    {
      text: sidebarLabel('Кастомный контент (Боги & Измерения)', 'temple'),
      items: [
        { text: sidebarLabel('Обзор Богов', 'temple'), link: '/gods/' },
        { text: sidebarLabel('Система Праны', 'drop'), link: '/gods/prana' },
        { text: sidebarLabel('Измерение Чистилище', 'arch'), link: '/gods/purgatory' },
        {
          text: sidebarLabel('1. Постижение (Infinitum)', 'Infinitum'),
          link: '/gods/1_infinitum',
          collapsed: god !== '1_infinitum',
          items: [
            { text: 'Мобы', link: '/gods/mobs/#infinitum' },
            { text: 'Благословения & Проклятия', link: '/gods/1_infinitum#проклятия' },
            { text: 'Особенности тела', link: '/gods/1_infinitum#особенности-тела' },
            { text: 'Заклинания Постижения', link: '/guide/mechanics/infinitum-spells' },
            { text: 'Автоматоны', link: '/guide/mechanics/automatons' },
            {
              text: 'Предметы',
              link: '/gods/items/1_infinitum/',
              collapsed: god !== '1_infinitum' || !godItems,
              items: getGodItemsSidebar('1_infinitum')
            }
          ]
        },
        {
          text: sidebarLabel('2. Естество (Mater)', 'Mater'),
          link: '/gods/2_mater',
          collapsed: god !== '2_mater',
          items: [
            { text: 'Мобы', link: '/gods/mobs/#mater' },
            { text: 'Благословения & Проклятия', link: '/gods/2_mater#проклятия' },
            { text: 'Особенности тела', link: '/gods/2_mater#особенности-тела' },
            {
              text: 'Предметы',
              link: '/gods/items/2_mater/',
              collapsed: god !== '2_mater' || !godItems,
              items: getGodItemsSidebar('2_mater')
            }
          ]
        },
        {
          text: sidebarLabel('3. Расширение (Fungus)', 'Fungus'),
          link: '/gods/3_fungus',
          collapsed: god !== '3_fungus',
          items: [
            { text: 'Благословения & Проклятия', link: '/gods/3_fungus#проклятия' },
            { text: 'Особенности тела', link: '/gods/3_fungus#особенности-тела' },
            { text: 'Второй желудок', link: '/guide/mechanics/second_stomach' },
            {
              text: 'Предметы',
              link: '/gods/items/3_fungus/',
              collapsed: god !== '3_fungus' || !godItems,
              items: getGodItemsSidebar('3_fungus')
            }
          ]
        },
        {
          text: sidebarLabel('4. Окончание (Finis)', 'Finis'),
          link: '/gods/4_finis',
          collapsed: god !== '4_finis',
          items: [
            { text: 'Мобы', link: '/gods/mobs/#finis' },
            { text: 'Благословения & Проклятия', link: '/gods/4_finis#проклятия' },
            { text: 'Особенности тела', link: '/gods/4_finis#особенности-тела' },
            {
              text: 'Предметы',
              link: '/gods/items/4_finis/',
              collapsed: god !== '4_finis' || !godItems,
              items: getGodItemsSidebar('4_finis')
            }
          ]
        },
        {
          text: sidebarLabel('5. Война (Bellum)', 'Bellum'),
          link: '/gods/5_bellum',
          collapsed: god !== '5_bellum',
          items: [
            { text: 'Благословения & Проклятия', link: '/gods/5_bellum#проклятия' },
            { text: 'Особенности тела', link: '/gods/5_bellum#особенности-тела' },
            {
              text: 'Предметы',
              link: '/gods/items/5_bellum/',
              collapsed: god !== '5_bellum' || !godItems,
              items: getGodItemsSidebar('5_bellum')
            }
          ]
        },
        {
          text: sidebarLabel('6. Космос (Cosm)', 'Cosm'),
          link: '/gods/6_cosm',
          collapsed: god !== '6_cosm',
          items: [
            { text: 'Мобы', link: '/gods/mobs/#cosm' },
            { text: 'Благословения & Проклятия', link: '/gods/6_cosm#проклятия' },
            { text: 'Особенности тела', link: '/gods/6_cosm#особенности-тела' },
            { text: 'Звёздная броня', link: '/guide/mechanics/star_armor' },
            { text: 'Звёздный дракон', link: '/guide/mechanics/star_dragon'},
            {
              text: 'Предметы',
              link: '/gods/items/6_cosm/',
              collapsed: god !== '6_cosm' || !godItems,
              items: getGodItemsSidebar('6_cosm')
            }
          ]
        },
        {
          text: sidebarLabel('7. Искажение (Distorta)', 'Distorta'),
          link: '/gods/7_distorta',
          collapsed: god !== '7_distorta',
          items: [
            { text: 'Мобы', link: '/gods/mobs/#distorta' },
            { text: 'Благословения & Проклятия', link: '/gods/7_distorta#проклятия' },
            { text: 'Особенности тела', link: '/gods/7_distorta#особенности-тела' },
            { text: 'Заклинания Искажения', link: '/guide/mechanics/distortion-spells' },
            { text: 'Некромантия', link: '/guide/mechanics/necromancy' },
            { text: 'Изгнание нежити', link: '/guide/mechanics/turn_undead' },
            { text: 'Проклятые мечи', link: '/guide/mechanics/cursed_golden_swords' },
            {
              text: 'Предметы',
              link: '/gods/items/7_distorta/',
              collapsed: god !== '7_distorta' || !godItems,
              items: getGodItemsSidebar('7_distorta')
            }
          ]
        },
        {
          text: sidebarLabel('8. Хаос (Ignos)', 'Ignos'),
          link: '/gods/8_ignos',
          collapsed: god !== '8_ignos',
          items: [
            { text: 'Благословения & Проклятия', link: '/gods/8_ignos#проклятия' },
            { text: 'Особенности тела', link: '/gods/8_ignos#особенности-тела' },
            {
              text: 'Предметы',
              link: '/gods/items/8_ignos/',
              collapsed: god !== '8_ignos' || !godItems,
              items: getGodItemsSidebar('8_ignos')
            }
          ]
        },
        { text: sidebarLabel('Блокираторы Богов (Атеизм)', 'Atheism'), link: '/gods/atheism' },
        { text: sidebarLabel('Обзор кастомных предметов', 'cube'), link: '/gods/items/' },
        {
          text: sidebarLabel('Общие предметы', 'cube'),
          link: '/gods/items/general/',
          collapsed: catalog !== 'general',
          items: getFolderSidebar('/gods/items/general')
        },
        {
          text: sidebarLabel('Мобы', 'sparkles'),
          link: '/gods/mobs/',
          collapsed: catalog !== 'mobs',
          items: getFolderSidebar('/gods/mobs')
        }
      ]
    },
    {
      text: sidebarLabel('Улучшения игры (Механики)', 'wrench'),
      items: [
        {
          text: sidebarLabel('Обзор всех механик', 'wrench'),
          link: '/guide/mechanics/',
          items: [
            {
              text: 'Механики Богов и Пантеона',
              link: '/guide/mechanics/#механики-богов-и-пантеона',
              collapsed: mechanicsSection !== 'gods',
              items: [
                { text: 'Обзор Богов', link: '/gods/' },
                { text: 'Система Праны', link: '/gods/prana' },
                { text: 'Блокираторы Богов (Атеизм)', link: '/gods/atheism' },
                { text: 'Заклинания Постижения', link: '/guide/mechanics/infinitum-spells' },
                { text: 'Автоматоны Постижения', link: '/guide/mechanics/automatons' },
                { text: 'Второй желудок (Fungus)', link: '/guide/mechanics/second_stomach' },
                { text: 'Звёздная броня (Cosm)', link: '/guide/mechanics/star_armor' },
                { text: 'Звёздный дракон (Cosm)', link: '/guide/mechanics/star_dragon'},
                { text: 'Заклинания Искажения', link: '/guide/mechanics/distortion-spells' },
                { text: 'Некромантия (Distorta)', link: '/guide/mechanics/necromancy' },
                { text: 'Изгнание нежити (Distorta)', link: '/guide/mechanics/turn_undead' },
                { text: 'Проклятые мечи (Distorta)', link: '/guide/mechanics/cursed_golden_swords' }
              ]
            },
            {
              text: 'Физика и окружающий мир',
              link: '/guide/mechanics/#физика-и-окружающии-мир',
              collapsed: mechanicsSection !== 'physics',
              items: [
                { text: 'Разрушение блоков наковальней', link: '/guide/mechanics/anvil_crushes_block' },
                { text: 'Физика поршней и наковальни', link: '/guide/mechanics/anvil_piston_physics' },
                { text: 'Ускоренное окисление меди', link: '/guide/mechanics/copper_oxidation' },
                { text: 'Пожары и древесный уголь', link: '/guide/mechanics/fire_adjustment' },
                { text: 'Особенности паутины', link: '/guide/mechanics/web' }
              ]
            },
            {
              text: 'Транспорт и Измерения',
              link: '/guide/mechanics/#транспорт-и-измерения',
              collapsed: mechanicsSection !== 'transport',
              items: [
                { text: 'Скоростные вагонетки', link: '/guide/mechanics/minecarts_acceleration' },
                { text: 'Измерение Чистилище', link: '/gods/purgatory' },
                { text: 'Локации и Мир', link: '/guide/places/' }
              ]
            },
            {
              text: 'Утилиты, Боевка & QoL',
              link: '/guide/mechanics/#утилиты-боевка-qol',
              collapsed: mechanicsSection !== 'utilities',
              items: [
                { text: 'Зелья-индикаторы', link: '/guide/mechanics/indicators' },
                { text: 'Арбалет "Тройной выстрел"', link: '/guide/mechanics/multishot_crossbow' },
                { text: 'Кастомные пластинки (/cd)', link: '/guide/mechanics/custom_discs' },
                { text: 'Картинки в рамках (/imageframe)', link: '/guide/mechanics/image_frame' },
                { text: 'Невидимые рамки', link: '/guide/mechanics/invisible_frames' },
                { text: 'Головы игроков при PVP', link: '/guide/mechanics/player_heads' },
                { text: 'Ношение баннеров', link: '/guide/mechanics/banner_hats' },
                { text: 'Камнерез и песок', link: '/guide/mechanics/stonecutter' },
                { text: 'Перевозка жителей', link: '/guide/mechanics/villager_transport' },
                { text: 'Уникальные эффекты', link: '/guide/mechanics/unique_effects' }
              ]
            }
          ]
        }
      ]
    }
  ];
}

// https://vitepress.dev/reference/site-config
const headingRegex = /<h(\d*).*?>(.*?<a.*? href="#.*?".*?>.*?<\/a>)<\/h\1>/gi;
const headingContentRegex = /(.*)<a.*? href="#(.*?)".*?>.*?<\/a>/i;

function* splitPageIntoSections(html: string): Generator<{ anchor: string; titles: string[]; text: string }> {
  const result = html.split(headingRegex);
  result.shift();
  let parentTitles: string[] = [];
  for (let i = 0; i < result.length; i += 3) {
    const level = parseInt(result[i]) - 1;
    const heading = result[i + 1];
    const headingResult = headingContentRegex.exec(heading);
    const title = (headingResult?.[1] ?? '').replace(/<[^>]*>/g, '').trim();
    const anchor = headingResult?.[2] ?? '';
    const content = result[i + 2];
    if (!title || !content) continue;
    let titles = parentTitles.slice(0, level);
    titles[level] = title;
    titles = titles.filter(Boolean);
    yield { anchor, titles, text: content.replace(/<[^>]*>/g, '') };
    if (level === 0) {
      parentTitles = [title];
    } else {
      parentTitles[level] = title;
    }
  }
}

function getPageTitleFromFrontmatter(file: string): string | undefined {
  try {
    const src = fs.readFileSync(file, 'utf-8');
    const fm = src.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fm) return undefined;
    const title = fm[1].match(/^title:\s*["']?(.+?)["']?\s*$/m);
    return title?.[1];
  } catch {
    return undefined;
  }
}

export default defineConfig({
  lang: 'ru-RU',
  title: "Re:Antagon",
  titleTemplate: ':title | Re:Antagon',
  description: "Антагон - это ванильный майнкрафт сервер для 26.3 версий майнкрафта. На сервере добавлены кастомные предметы, мобы.",
  head: [
    ['link', { rel: 'stylesheet', href: '/crafting.css' }],
    ['link', { rel: 'icon', type: "image/x-icon", href: '/favicon.ico' }],
    ['link', { rel: 'shortcut icon', type: "image/x-icon", href: '/favicon.ico' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:url', content: 'https://wiki.antagon.su/' }],
    ['meta', { property: 'og:title', content: 'Re:Antagon - Minecraft Server Wiki' }],
    ['meta', { property: 'og:description', content: 'Антагон - это ванильный майнкрафт сервер для 26.3 версий майнкрафта. На сервере добавлены кастомные предметы, мобы.' }],
    ['meta', { property: 'og:image', content: 'https://wiki.antagon.su/logo.png' }],
    ['meta', { property: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { property: 'twitter:url', content: 'https://wiki.antagon.su/' }],
    ['meta', { property: 'twitter:title', content: 'Re:Antagon - Minecraft Server Wiki' }],
    ['meta', { property: 'twitter:description', content: 'Антагон - это ванильный майнкрафт сервер для 26.3 версий майнкрафта. На сервере добавлены кастомные предметы, мобы.' }],
    ['meta', { property: 'twitter:image', content: 'https://wiki.antagon.su/logo.png' }],
    ['meta', { name: 'author', content: 'Re:Antagon Team' }],
    ['meta', { name: 'keywords', content: 'minecraft, server, antagon, re:antagon, antagon:re, antagon reborn, антагон, антагон реборн, реантагон, антагон вики, вики, wiki, предметы, боги, фишки, гайд, 26.3' }],
    ['meta', { name: 'yandex-verification', content: '4364860f960a5a06' }],
    ['script', { type: 'application/ld+json' }, `{
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Re:Antagon",
      "alternateName": ["Antagon Reborn", "Антагон Реборн", "РеАнтагон", "antagon:re", "re:antagon", "Antagon Wiki", "Антагон Вики", "Antagon Server"],
      "description": "Антагон - это ванильный майнкрафт сервер для 26.3 версий майнкрафта. На сервере добавлены кастомные предметы, мобы.",
      "url": "https://wiki.antagon.su/",
      "publisher": {
        "@type": "Organization",
        "name": "Re:Antagon Team",
        "logo": {
          "@type": "ImageObject",
          "url": "https://wiki.antagon.su/logo.png"
        }
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://wiki.antagon.su/search?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    }`],
  ],
  cleanUrls: true,
  ignoreDeadLinks: true,
  lastUpdated: true,
  transformHead: ({ pageData }) => {
    const rawPath = pageData.relativePath.replace(/\.md$/, '').replace(/(^|\/)index$/, '');
    const canonicalUrl = `https://wiki.antagon.su/${rawPath ? rawPath : ''}`;
    return [
      ['meta', { name: 'robots', content: unlistedPages.includes('/' + rawPath) ? 'noindex, follow' : 'index, follow' }],
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }]
    ];
  },

  themeConfig: {
    logo: '/logo.png',

    nav: [
      { text: 'Главная', link: '/' },
      { text: 'Вики', link: '/gods/' },
      { text: 'Правила', link: '/rules' },
      { text: 'Промо', link: '/promo/' },
      { text: 'Карта мира', link: 'https://map.antagon.ru' }
    ],
    
    footer: {
      message: 'Antagon вики распространяется в формате "как есть" и не обязана содержать актуальную информацию. <a href="/privacy">Конфиденциальность</a>',
      copyright: 'Copyright © 2021-2026 Re:Antagon'
    },

    docFooter: {
      prev: 'Предыдущая',
      next: 'Далее'
    },

    lightModeSwitchTitle: 'Переключить на светлую тему',
    darkModeSwitchTitle: 'Переключить на тёмную тему',
    outlineTitle: 'На этой странице',
    returnToTopLabel: 'Вернуться к началу',
    langMenuLabel: 'Выбрать язык',
    skipToContentLabel: 'Перейти к содержимому',
    editLink: {
      pattern: 'https://github.com/purplegale/antagon-site-new/edit/main/docs/:path',
      text: 'Редактирование страницы на GitHub'
    },
    externalLinkIcon: true,

    sidebar: {
      // Mechanics Physics routes
      '/guide/mechanics/anvil_crushes_block': getWikiSidebar({ mechanicsSection: 'physics' }),
      '/guide/mechanics/anvil_piston_physics': getWikiSidebar({ mechanicsSection: 'physics' }),
      '/guide/mechanics/copper_oxidation': getWikiSidebar({ mechanicsSection: 'physics' }),
      '/guide/mechanics/fire_adjustment': getWikiSidebar({ mechanicsSection: 'physics' }),
      '/guide/mechanics/web': getWikiSidebar({ mechanicsSection: 'physics' }),

      // Mechanics Transport routes
      '/guide/mechanics/minecarts_acceleration': getWikiSidebar({ mechanicsSection: 'transport' }),

      // Mechanics Utility routes
      '/guide/mechanics/indicators': getWikiSidebar({ mechanicsSection: 'utilities' }),
      '/guide/mechanics/multishot_crossbow': getWikiSidebar({ mechanicsSection: 'utilities' }),
      '/guide/mechanics/custom_discs': getWikiSidebar({ mechanicsSection: 'utilities' }),
      '/guide/mechanics/image_frame': getWikiSidebar({ mechanicsSection: 'utilities' }),
      '/guide/mechanics/invisible_frames': getWikiSidebar({ mechanicsSection: 'utilities' }),
      '/guide/mechanics/player_heads': getWikiSidebar({ mechanicsSection: 'utilities' }),
      '/guide/mechanics/banner_hats': getWikiSidebar({ mechanicsSection: 'utilities' }),
      '/guide/mechanics/stonecutter': getWikiSidebar({ mechanicsSection: 'utilities' }),
      '/guide/mechanics/villager_transport': getWikiSidebar({ mechanicsSection: 'utilities' }),
      '/guide/mechanics/unique_effects': getWikiSidebar({ mechanicsSection: 'utilities' }),

      // God-specific mechanics routes
      '/guide/mechanics/infinitum-spells': getWikiSidebar({ mechanicsSection: 'gods', god: '1_infinitum' }),
      '/guide/mechanics/automatons': getWikiSidebar({ mechanicsSection: 'gods', god: '1_infinitum' }),
      '/guide/mechanics/second_stomach': getWikiSidebar({ mechanicsSection: 'gods', god: '3_fungus' }),
      '/guide/mechanics/star_armor': getWikiSidebar({ mechanicsSection: 'gods', god: '6_cosm' }),
      '/guide/mechanics/star_dragon': getWikiSidebar({ mechanicsSection: 'gods', god: '6_cosm' }),
      '/guide/mechanics/distortion-spells': getWikiSidebar({ mechanicsSection: 'gods', god: '7_distorta' }),
      '/guide/mechanics/necromancy': getWikiSidebar({ mechanicsSection: 'gods', god: '7_distorta' }),
      '/guide/mechanics/turn_undead': getWikiSidebar({ mechanicsSection: 'gods', god: '7_distorta' }),
      '/guide/mechanics/cursed_golden_swords': getWikiSidebar({ mechanicsSection: 'gods', god: '7_distorta' }),

      // Gods individual routes
      '/gods/1_infinitum': getWikiSidebar({ god: '1_infinitum' }),
      '/gods/items/1_infinitum/': getWikiSidebar({ god: '1_infinitum', godItems: true }),

      '/gods/2_mater': getWikiSidebar({ god: '2_mater' }),
      '/gods/items/2_mater/': getWikiSidebar({ god: '2_mater', godItems: true }),

      '/gods/3_fungus': getWikiSidebar({ god: '3_fungus' }),
      '/gods/items/3_fungus/': getWikiSidebar({ god: '3_fungus', godItems: true }),

      '/gods/4_finis': getWikiSidebar({ god: '4_finis' }),
      '/gods/items/4_finis/': getWikiSidebar({ god: '4_finis', godItems: true }),

      '/gods/5_bellum': getWikiSidebar({ god: '5_bellum' }),
      '/gods/items/5_bellum/': getWikiSidebar({ god: '5_bellum', godItems: true }),

      '/gods/6_cosm': getWikiSidebar({ god: '6_cosm' }),
      '/gods/items/6_cosm/': getWikiSidebar({ god: '6_cosm', godItems: true }),

      '/gods/7_distorta': getWikiSidebar({ god: '7_distorta' }),
      '/gods/items/7_distorta/': getWikiSidebar({ god: '7_distorta', godItems: true }),

      '/gods/8_ignos': getWikiSidebar({ god: '8_ignos' }),
      '/gods/items/8_ignos/': getWikiSidebar({ god: '8_ignos', godItems: true }),

      // Default sidebar for main guides, gods overview, and mechanics overview
      '/promo/team': [
        {
          items: [
            { text: 'Промо', link: '/promo/' },
            { text: 'Наша команда', link: '/promo/team' },
            { text: 'Реферральная система', link: '/promo/referral' },
            { text: 'О названии и синонимы', link: '/promo/terminology' }
          ]
        }
      ],
      '/guide/mechanics/': getWikiSidebar(),
      '/guide/places/': getWikiSidebar({ mechanicsSection: 'transport' }),
      '/guide/faq/custom_crafts': getWikiSidebar(),
      '/guide/faq/': getWikiSidebar(),
      '/guide/start': getWikiSidebar(),
      '/guide/': getWikiSidebar(),
      '/gods/prana': getWikiSidebar({ mechanicsSection: 'gods' }),
      '/gods/purgatory': getWikiSidebar({ mechanicsSection: 'transport' }),
      '/gods/atheism': getWikiSidebar({ mechanicsSection: 'gods' }),
      '/gods/items/general/': getWikiSidebar({ catalog: 'general' }),
      '/gods/mobs/': getWikiSidebar({ catalog: 'mobs' }),
      '/gods/items/': getWikiSidebar(),
      '/gods/': getWikiSidebar({ mechanicsSection: 'gods' }),
      '/promo/': [
        {
          items: [
            { text: 'Промо', link: '/promo/' },
            { text: 'Наша команда', link: '/promo/team' },
            { text: 'Реферральная система', link: '/promo/referral' },
            { text: 'О названии и синонимы', link: '/promo/terminology' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'discord', link: 'https://discord.antagon.su/' }
    ],

    search: {
      provider: 'local',
      options: {
        miniSearch: {
          // В vitepress 2.0.0-alpha.15 поле title документа поиска — это заголовок
          // секции (titles.at(-1)), а название страницы в индекс не попадает.
          // Этот хук добавляет название страницы (frontmatter title) в начало
          // хлебных крошек каждого результата поиска.
          _splitIntoSections(file: string, html: string) {
            const pageTitle = getPageTitleFromFrontmatter(file);
            return [...splitPageIntoSections(html)].map(section => ({
              ...section,
              titles: pageTitle ? [pageTitle, ...section.titles] : section.titles
            }));
          }
        },
        locales: {
          root: {
            translations: {
              button: {
                buttonText: 'Поиск',
                buttonAriaLabel: 'Поиск'
              },
              modal: {
                displayDetails: 'Показать подробности',
                resetButtonTitle: 'Сбросить поиск',
                backButtonTitle: 'Закрыть поиск',
                noResultsText: 'Нет результатов',
                footer: {
                  selectText: 'Выбрать',
                  selectKeyAriaLabel: 'Ввод',
                  navigateText: 'Навигация',
                  navigateUpKeyAriaLabel: 'Стрелка вверх',
                  navigateDownKeyAriaLabel: 'Стрелка вниз',
                  closeText: 'Закрыть',
                  closeKeyAriaLabel: 'Escape'
                }
              }
            }
          }
        }
      }
    },

    lastUpdated: {
      text: 'Дата последнего обновления',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short'
      }
    }
  },

  markdown: {
    container: {
      tipLabel: 'Совет',
      warningLabel: 'Внимание',
      dangerLabel: 'Осторожно',
      infoLabel: 'Информация',
      detailsLabel: 'Подробнее'
    },
    image: {
      lazyLoading: true
    }
  }
})
