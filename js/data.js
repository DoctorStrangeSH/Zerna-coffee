// ============================================
// Зёрна — Данные меню, отзывов, мерча
// ============================================

const siteData = {
  
  // Меню (добавлены id)
  menu: [
    // Кофе
    { id: 'm1', category: 'coffee', name: 'Эспрессо', desc: 'Классический чёрный кофе, приготовленный под давлением 9 бар', price: 180, volume: '30 мл', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80', badge: 'Хит', type: 'drink' },
    { id: 'm2', category: 'coffee', name: 'Капучино', desc: 'Эспрессо с бархатистой молочной пеной и какао-пудрой', price: 290, volume: '200 мл', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80', badge: null, type: 'drink' },
    { id: 'm3', category: 'coffee', name: 'Латте', desc: 'Мягкий кофе с большим количеством молока и лёгкой пенкой', price: 310, volume: '300 мл', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80', badge: null, type: 'drink' },
    { id: 'm4', category: 'coffee', name: 'Раф', desc: 'Нежный кофе со сливками и ванильным сиропом — наш бестселлер', price: 350, volume: '300 мл', image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=400&q=80', badge: 'Бестселлер', type: 'drink' },
    { id: 'm5', category: 'coffee', name: 'Фильтр-кофе', desc: 'Кофе дня, приготовленный методом V60. Раскрывает все ноты зерна', price: 250, volume: '250 мл', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80', badge: null, type: 'drink' },
    { id: 'm6', category: 'coffee', name: 'Американо', desc: 'Эспрессо, разбавленный горячей водой. Мягкий вкус без горечи', price: 220, volume: '200 мл', image: 'https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=400&q=80', badge: null, type: 'drink' },
    
    // Чай
    { id: 'm7', category: 'tea', name: 'Матча Латте', desc: 'Японский зелёный чай матча с молоком и мёдом', price: 380, volume: '300 мл', image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&q=80', badge: 'Новинка', type: 'drink' },
    { id: 'm8', category: 'tea', name: 'Облепиховый чай', desc: 'Согревающий чай с облепихой, имбирём и мёдом', price: 320, volume: '350 мл', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=80', badge: null, type: 'drink' },
    { id: 'm9', category: 'tea', name: 'Эрл Грей', desc: 'Классический чёрный чай с бергамотом', price: 240, volume: '400 мл', image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400&q=80', badge: null, type: 'drink' },
    
    // Десерты
    { id: 'm10', category: 'dessert', name: 'Сырники', desc: 'Нежные сырники со сметаной и ягодным соусом', price: 390, volume: '180 г', image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=400&q=80', badge: 'Хит', type: 'food' },
    { id: 'm11', category: 'dessert', name: 'Круассан', desc: 'Свежий слоёный круассан с миндальным кремом', price: 280, volume: '100 г', image: 'https://images.unsplash.com/photo-1623334044303-241021148842?w=400&q=80', badge: null, type: 'food' },
    { id: 'm12', category: 'dessert', name: 'Брауни', desc: 'Шоколадный брауни с грецким орехом и карамелью', price: 350, volume: '120 г', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80', badge: null, type: 'food' },
    { id: 'm13', category: 'dessert', name: 'Чизкейк', desc: 'Классический нью-йоркский чизкейк на песочной основе', price: 420, volume: '150 г', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&q=80', badge: 'Бестселлер', type: 'food' }
  ],

  // Категории меню
  menuCategories: [
    { key: 'all', label: 'Всё', icon: 'bi-grid-fill' },
    { key: 'coffee', label: 'Кофе', icon: 'bi-cup-hot-fill' },
    { key: 'tea', label: 'Чай', icon: 'bi-cup-fill' },
    { key: 'dessert', label: 'Десерты', icon: 'bi-cake2-fill' }
  ],

  // Отзывы (без изменений)
  reviews: [
    {
      name: 'Алина К.',
      photo: 'https://placehold.co/64x64/C69C6D/white?text=АК',
      text: 'Лучший раф в городе! Прихожу сюда каждое утро перед работой. Интерьер уютный, бариста — настоящие профи. Отдельное спасибо за круассаны — они просто тают во рту.',
      rating: 5,
      date: '15 июня 2026',
      visit: 'Постоянный гость'
    },
    {
      name: 'Дмитрий В.',
      photo: 'https://placehold.co/64x64/5D4037/white?text=ДВ',
      text: 'Отличное место для работы. Быстрый Wi-Fi, удобные столы и розетки везде. Кофе на высоте, особенно фильтр — чувствуется, что зёрна отборные. Рекомендую для деловых встреч.',
      rating: 5,
      date: '8 июня 2026',
      visit: 'Посетил 10+ раз'
    },
    {
      name: 'София М.',
      photo: 'https://placehold.co/64x64/8D6E63/white?text=СМ',
      text: 'Праздновали день рождения подруги — персонал помог с сюрпризом, принесли десерт со свечой. Чизкейк — это что-то невероятное! Обязательно вернёмся за добавкой.',
      rating: 5,
      date: '1 июня 2026',
      visit: 'Посетил 3 раза'
    },
    {
      name: 'Игорь П.',
      photo: 'https://placehold.co/64x64/3E2723/white?text=ИП',
      text: 'Приятно удивлён качеством обжарки. Заказываю зерно домой уже третий месяц — стабильно вкусно. Матча латте тоже на высоте, жена в восторге.',
      rating: 4,
      date: '20 мая 2026',
      visit: 'Постоянный гость'
    },
    {
      name: 'Карина Л.',
      photo: 'https://placehold.co/64x64/C69C6D/white?text=КЛ',
      text: 'Терраса летом — это просто сказка. Уютно, цветы, пледы для прохладных вечеров. Облепиховый чай с имбирём стал моим любимым напитком. Спасибо за атмосферу!',
      rating: 5,
      date: '12 мая 2026',
      visit: 'Посетил 5 раз'
    }
  ],
  
  // Мерч (без изменений)
  shop: [
    {
      id: 1,
      name: 'Зёрна в зернах',
      desc: 'Свежеобжаренный кофе из Эфиопии. Ноты шоколада, карамели и цитрусовых.',
      price: 890,
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&q=80',
      weight: '250 г',
      badge: 'Бестселлер',
      type: 'merch'
    },
    {
      id: 2,
      name: 'Кружка «Зёрна»',
      desc: 'Керамическая кружка ручной работы. Идеальна для капучино и латте.',
      price: 1200,
      image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80',
      weight: '350 мл',
      badge: null,
      type: 'merch'
    },
    {
      id: 3,
      name: 'Футболка «Coffee Lover»',
      desc: 'Мягкий хлопок, унисекс. Доступна в размерах S, M, L, XL.',
      price: 1900,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80',
      weight: 'Размеры S–XL',
      badge: 'Новинка',
      type: 'merch'
    },
    {
      id: 4,
      name: 'Набор «Кофеман»',
      desc: 'Воронка V60, 10 фильтров и пачка нашего фирменного зерна.',
      price: 2900,
      image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400&q=80',
      weight: 'Набор',
      badge: 'Хит',
      type: 'merch'
    },
    {
      id: 5,
      name: 'Шопер «Зёрна»',
      desc: 'Экосумка из плотного хлопка. Вмещает ноутбук и пару книг.',
      price: 750,
      image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&q=80',
      weight: '45×35 см',
      badge: null,
      type: 'merch'
    },
    {
      id: 6,
      name: 'Стикерпак «Coffee Art»',
      desc: 'Набор из 8 виниловых стикеров с кофейными иллюстрациями.',
      price: 350,
      image: 'https://images.unsplash.com/photo-1572375992501-4b0892d50c69?w=400&q=80',
      weight: '8 шт.',
      badge: null,
      type: 'merch'
    }
  ]
};