// 潮州景点数据
export const attractions = [
  {
    id: 1,
    name: '广济桥',
    tag: '世界遗产',
    description: '广济桥又称湘子桥，是中国四大古桥之一，始建于南宋，集梁桥、浮桥、拱桥于一体，被誉为"世界上最早的启闭式桥梁"。',
    fullDescription: '广济桥位于潮州古城东门外，横跨韩江，始建于南宋乾道七年（1171年），历时57年建成。桥全长518米，由东西两段石梁桥和中间一段浮桥组成，是中国乃至世界桥梁史上的杰作。每当夜幕降临，广济桥灯光璀璨，与古城墙、韩江水交相辉映，形成"一里长桥一里市"的独特景观。',
    image: 'https://images.unsplash.com/photo-1537531383496-f4749b8032cf?w=800&h=600&fit=crop',
    location: '湘桥区',
    rating: 4.9,
    openTime: '09:00-21:00',
    ticket: '成人票50元',
    features: ['古桥建筑', '夜景灯光秀', '历史文化']
  },
  {
    id: 2,
    name: '开元寺',
    tag: '千年古刹',
    description: '开元寺是粤东地区规模最大的佛教寺院，始建于唐代开元年间，距今已有1300多年历史，是潮州最重要的宗教文化遗产。',
    fullDescription: '开元寺位于潮州市区开元路，始建于唐玄宗开元二十六年（738年），是粤东地区第一古刹。寺内保存有唐代石经幢、宋代大铜钟、元代石塔等珍贵文物。大雄宝殿气势恢宏，殿内供奉三世佛，两侧十八罗汉栩栩如生。寺内古木参天，环境清幽，是潮州人祈福礼佛的圣地。',
    image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&h=600&fit=crop',
    location: '湘桥区',
    rating: 4.8,
    openTime: '08:00-17:30',
    ticket: '免费',
    features: ['唐代古刹', '佛教文化', '古建筑群']
  },
  {
    id: 3,
    name: '牌坊街',
    tag: '历史街区',
    description: '牌坊街是潮州古城的中轴线，全长1948米，保存有明清时期的23座石牌坊，是国内规模最大的古牌坊街。',
    fullDescription: '牌坊街位于潮州古城中心，南起下水门，北至上水门，是一条集历史、文化、商业于一体的古街。街上的牌坊多为明清时期所建，用以表彰科举功名、忠孝节义等。漫步其间，可以品尝潮州小吃、欣赏潮绣工艺、购买特色手信，感受浓郁的潮州风情。',
    image: 'https://images.unsplash.com/photo-1470004914212-05527e49370b?w=800&h=600&fit=crop',
    location: '湘桥区',
    rating: 4.7,
    openTime: '全天开放',
    ticket: '免费',
    features: ['古牌坊群', '特色小吃', '传统工艺']
  },
  {
    id: 4,
    name: '韩文公祠',
    tag: '文化圣地',
    description: '韩文公祠是为纪念唐代大文学家韩愈而建的祠堂，是中国现存最早纪念韩愈的祠宇，被誉为"岭南第一祠"。',
    fullDescription: '韩文公祠位于潮州市韩江东岸笔架山麓，始建于北宋咸平二年（999年），是为纪念唐代文学家、思想家韩愈被贬潮州刺史期间的功绩而建。韩愈在潮州仅八个月，却兴学育才、驱除鳄鱼、关心民瘼，深受潮州人民爱戴。祠内有韩愈塑像、历代碑刻，环境清幽，古木苍翠。',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&h=600&fit=crop',
    location: '湘桥区',
    rating: 4.8,
    openTime: '08:30-17:30',
    ticket: '成人票20元',
    features: ['韩愈文化', '园林建筑', '历史遗迹']
  },
  {
    id: 5,
    name: '潮州古城墙',
    tag: '古城遗址',
    description: '潮州古城墙始建于宋代，现存城墙全长2132米，是广东省保存最完整的古城墙之一，见证了潮州千年的沧桑历史。',
    fullDescription: '潮州古城墙环绕古城而建，始建于北宋皇祐年间，历经多次修缮。现存城墙包括上水门、下水门、竹木门、广济门等城门，以及骑楼、城楼等建筑。登上城墙，可俯瞰韩江美景和古城风貌，感受潮州深厚的历史底蕴。',
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=600&fit=crop',
    location: '湘桥区',
    rating: 4.6,
    openTime: '全天开放',
    ticket: '免费',
    features: ['宋代城墙', '城门楼阁', '韩江风光']
  },
  {
    id: 6,
    name: '龙湖古寨',
    tag: '古村落',
    description: '龙湖古寨是潮汕地区保存最完整的古村落之一，始建于南宋，有"潮汕小故宫"之称，展现了潮汕传统民居的精华。',
    fullDescription: '龙湖古寨位于潮安区龙湖镇，始建于南宋绍兴年间，距今已有800多年历史。古寨呈带状分布，南北走向，寨内有祠堂、府第、民居等建筑100多座，保存了大量精美的木雕、石雕、嵌瓷等潮汕传统工艺。漫步古寨，仿佛穿越时空，感受潮汕先民的智慧与审美。',
    image: 'https://images.unsplash.com/photo-1464817739973-0128fe77aaa1?w=800&h=600&fit=crop',
    location: '潮安区',
    rating: 4.7,
    openTime: '08:00-18:00',
    ticket: '成人票30元',
    features: ['古村落', '潮汕民居', '传统工艺']
  }
]

// 潮州文化数据
export const cultures = [
  {
    id: 1,
    name: '潮州工夫茶',
    description: '潮州工夫茶是中国茶道的活化石，以其精细的冲泡技艺和独特的品饮方式闻名于世，被列入国家级非物质文化遗产。',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&h=400&fit=crop',
    icon: '🍵'
  },
  {
    id: 2,
    name: '潮州音乐',
    description: '潮州音乐是中国古老的民间音乐之一，包括潮州弦诗、潮州锣鼓等，旋律优美，被誉为"中国古典音乐的活化石"。',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&h=400&fit=crop',
    icon: '🎵'
  },
  {
    id: 3,
    name: '潮绣',
    description: '潮绣是中国四大名绣之一，以金银线绣和垫高绣著称，图案精美，色彩艳丽，具有浓郁的地方特色。',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
    icon: '🧵'
  },
  {
    id: 4,
    name: '潮剧',
    description: '潮剧是广东三大剧种之一，用潮州方言演唱，唱腔优美，表演细腻，是潮汕地区最具代表性的戏曲艺术。',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
    icon: '🎭'
  }
]

// 潮州美食数据
export const foods = [
  {
    id: 1,
    name: '潮州牛肉丸',
    description: '潮州牛肉丸以其弹牙爽口的口感闻名，采用新鲜牛肉手工捶打而成，是潮州最具代表性的美食之一。',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop',
    price: '¥30-50/份'
  },
  {
    id: 2,
    name: '潮州卤水',
    description: '潮州卤水以独特的香料配方和精湛的卤制技艺著称，卤鹅、卤猪脚等都是不可错过的美味。',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop',
    price: '¥40-80/份'
  },
  {
    id: 3,
    name: '潮州粿品',
    description: '潮州粿品种类繁多，有红桃粿、鼠曲粿、菜头粿等，是潮州人节庆祭祀和日常生活中不可或缺的传统食品。',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&h=400&fit=crop',
    price: '¥5-15/个'
  },
  {
    id: 4,
    name: '潮州砂锅粥',
    description: '潮州砂锅粥以海鲜为主料，用砂锅慢火熬制，粥底绵滑，海鲜鲜甜，是潮州夜宵的首选。',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&h=400&fit=crop',
    price: '¥50-100/锅'
  },
  {
    id: 5,
    name: '潮州肠粉',
    description: '潮州肠粉皮薄馅足，配上特制的酱料，口感滑嫩，是潮州人最爱的早餐之一。',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&h=400&fit=crop',
    price: '¥8-15/份'
  },
  {
    id: 6,
    name: '潮州甜汤',
    description: '潮州甜汤品种丰富，有鸭母捻、清心丸、芋泥等，甜而不腻，是饭后甜点的绝佳选择。',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=400&fit=crop',
    price: '¥10-20/碗'
  }
]
