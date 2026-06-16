export const NAV_LINKS = [
  { label: '品牌故事', href: '/story' },
  { label: '生活瞬间', href: '/journal' },
  { label: '情绪星球', href: '/soul' },
];

export const JOURNAL_ENTRIES = [
  {
    id: 1,
    emoji: '🍜',
    category: '餐饮',
    time: '午后时光',
    description: '窗外微雨，一杯拿铁的温度刚好。看着路人匆匆，难得的片刻宁静。',
    amount: 32,
    color: 'primary' as const,
  },
  {
    id: 2,
    emoji: '📚',
    category: '成长',
    time: '晨间启示',
    description: '买了一本期待已久的书。纸张的触感和墨香，是数字世界无法替代的慰藉。',
    amount: 58,
    color: 'tertiary' as const,
  },
  {
    id: 3,
    emoji: '🚕',
    category: '出行',
    time: '昨夜星辰',
    description: '晚归的路上，车窗闪过城市的霓虹。虽然疲惫，但心里觉得踏实。',
    amount: 45,
    color: 'outline' as const,
  },
];

export const HOME_JOURNAL_ENTRIES = [
  {
    id: 1,
    icon: 'local_cafe',
    label: '08:30 AM · Coffee Shop',
    amount: 32,
    description: '"一杯温热的拿铁，内心平静。早晨的阳光刚好洒在桌上。"',
    dotColor: 'joy-pink',
    iconColor: 'primary',
  },
  {
    id: 2,
    icon: 'park',
    label: '04:15 PM · Florist',
    amount: 88,
    description: '"买了一束洋桔梗，送给疲惫的自己。生活需要一些无用的美好。"',
    dotColor: 'calm-green',
    iconColor: 'tertiary',
  },
];

export const STORY_BELIEFS = [
  {
    icon: 'favorite',
    filled: true,
    title: '数字亦有温度',
    description: '每一元钱的流转，都是情绪的刻度。我们用色彩和光影，将冷冰冰的数字转化为有温度的记忆片段。',
    glowColor: 'rgba(255,154,158,0.5)',
  },
  {
    icon: 'psychology',
    filled: false,
    title: '洞察自我',
    description: '透过消费的表象，看见真实的自己。不再为冲动感到羞耻，而是理解每一次选择背后的心理诉求。',
    glowColor: 'rgba(161,196,253,0.4)',
    span: 'md:row-span-2',
  },
  {
    icon: 'nightlight',
    filled: false,
    title: '温柔相伴',
    description: '像一位懂你的老友，不评判，只倾听。在繁杂的物质世界中，为你保留一方静谧的精神自留地。',
    glowColor: 'rgba(107,203,119,0.4)',
  },
];

export const CONSTELLATION_NODES = [
  { id: 'dining', label: '餐饮', amount: '¥1,240', icon: 'restaurant', x: 30, y: 40, size: 'lg', color: 'rgba(107,203,119,0.35)' },
  { id: 'shopping', label: '购物', amount: '', icon: 'shopping_bag', x: 70, y: 25, size: 'md', color: 'rgba(255,154,158,0.3)' },
  { id: 'travel', label: '旅行', amount: '', icon: 'flight', x: 60, y: 55, size: 'md', color: 'rgba(161,196,253,0.3)' },
  { id: 'cafe', label: '', amount: '', icon: 'local_cafe', x: 20, y: 60, size: 'sm', color: 'rgba(227,223,255,0.5)' },
  { id: 'dot1', label: '', amount: '', icon: '', x: 80, y: 70, size: 'xs', color: 'rgba(255,154,158,0.3)' },
];

export const EMOTION_ORBIT = [
  { label: '喜悦', percent: 45, color: '#ffb86c' },
  { label: '平静', percent: 35, color: '#6bcb77' },
  { label: '忧郁', percent: 20, color: '#a1c4fd' },
];

export const ANNUAL_MEMORIES = [
  {
    date: '2024年7月15日',
    tag: '独自旅行',
    tagColor: '#4d41df',
    title: '一次远离喧嚣的海岸之旅',
    description: '虽然花了不少钱，但看着海浪拍打沙滩的那一刻，所有的疲惫都消散了。这笔支出，买到了久违的宁静。',
    amount: 4500,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsPCBjm0E437GN1zzvwNpTu5Iz5ZIBW8iDRk3d3ZTO5kdVeeFinV6VtyF2m_5sGhCIDDLjd4ve_KC56xp9MCdHpqnNqsEc1PdX_kDRBQvMp9F8Emzz9fx2pkSo343dsWSkjQ6v57TK1Z9_K--mUeiflanqFVUHCsYY1Sm6sXvZNjG-mkn7CjMhotxX3kVWTE4jK__N3c8DMYECKvNf5lUzatS8PYZ3wNm2W1pPwZZbLuC0ho4SWHQqAaD1eMBNRXF_udAA0C-5hUIN',
  },
  {
    date: '2024年11月11日',
    tag: '自我探索',
    tagColor: '#a16823',
    title: '沉淀下来的精神食粮',
    description: '购买了一整套经典的文学作品和几门心理学课程。在无数个安静的夜晚，这些文字成为了我最好的陪伴。',
    amount: 1280,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3hOQbEWIO7_rKHa0QZ6e9OcDFSVXdYfBkxFQhVaxotIDTh-2jtrqjzyzsHrFHO7cu_mt-PB9Eyrn12ep2a69qMV1bNgDTDhfRXcpM_QJWdUXJzrkAmkvzqX7ZWPht5fE4jt3iFMRuUZ5XH7zd-wmWYwm-ZmfvQCAnlbZJAmfTcuob8a4kcOQCLXh085r2YiktlUYt1kCzS90QeatiNx-PnsHglr45p4Rr5Prz6W9Fkvp1AFn2f12bm_3gWa1Nbqbo9wxPzApZeA8F',
  },
];
