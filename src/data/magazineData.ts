export type RouteId = 'home' | 'celebrities' | 'interview' | 'trend' | 'catalog';

export type ProductId =
  | 'sunglasses'
  | 'jacket'
  | 'bag'
  | 'boots'
  | 'skirt'
  | 'headphones';

export type ProductCategory = 'apparel' | 'bags' | 'eyewear';
export type BrandName = 'NEON TOKYO' | 'CYBER BUNNY' | 'HYPER GLO' | 'STAR POWER';
export type CelebVibe = 'stage' | 'street' | 'party';

export interface Product {
  id: ProductId;
  brand: BrandName;
  name: string;
  shortName: string;
  price: string;
  priceNumber: number;
  category: ProductCategory;
  desc: string;
  specs: string[];
  badge?: string;
  badgeTone?: 'ink' | 'yellow' | 'pink';
  bgTone: string;
  img: string;
  hotspot?: {
    num: number;
    pillLabel: string;
    top: string;
    left: string;
  };
  storeNote: string;
}

export interface BrandInfo {
  name: BrandName;
  subtitle: string;
  origin: string;
  description: string;
}

export interface CelebrityLook {
  id: string;
  name: string;
  role: string;
  vibe: CelebVibe;
  vibeLabel: string;
  headerBg: string;
  headerText: string;
  title: string;
  location: string;
  img: string;
  alt: string;
  productIds: ProductId[];
  interviewRoute?: RouteId;
}

export interface TrendMetric {
  label: string;
  percent: number;
  widthClass: string;
  barBg: string;
  textColor: string;
}

export interface TrendChapter {
  kicker: string;
  label: string;
  headerBg: string;
  headerText: string;
  title: string;
  body: string;
}

export const IMAGES = {
  heroCelebLookbook:
    'https://lh3.googleusercontent.com/aida/ALJJyrA3MGmkGNIsukQmrnGY0hWv_C1tH3IP8PSsLZ8Y1e6MPAeoIm1cujd3JV8UHy6JJiWkzNs_u2J4vzEEAv54vfDFKiYen_QEtIoXLfAA321pUVtc87Tm4kEMoRzlaptJW8QcuWcI13Nma9DRt0890vnyMfH27HIwjQcZRCILew3AWa1aSICZEi1ZpPyOzA80glAwc76IYpAa-f6geYviZW_o-kfl5bwogUoh3jLrHFaET-T7hnSPA3YAaF026Bc',
  productSunglasses:
    'https://lh3.googleusercontent.com/aida/ALJJyrBzpdn6U9gpiLyysxfhgtotCpaoAhZuON1EHPyLO2BskYNEo1zKnW_SP3J0xfL2ogRqlRzE2wsqS1FgbBjDLOS4bU3_HGzR4B912m7QfRHJ3v7XIBt8tEZiaSl4Uhtu1TY6Fcad-y7GiM6ZWD4Pqxwo83EsPELzmuUKcwJvPQik2fKeE_P9Yf7IoB0jMopBZTOU-tlydb-NKzsICZJD3Mj9kMBXFeBUlGqBU6Tz1GD-LNTpU4gazAv4rJYR9g',
  productJacket:
    'https://lh3.googleusercontent.com/aida/ALJJyrDLVxRa24LSl0o_39PdBEsPLCTvORjx34x51TZgiamUQz2L9XD5wKGioG8bLiKwHwxh4GG618FKqRU7lHScIL5z_jd074ymQBx7O8UTHjPWkeXtBaUaYjARxYnYMYH3tvo-lEXLq0z47bcbMWioRHbsEfWDefslJ4JPq_OYhdEJi51ZSRLpmIx5BIldCJoEq-NlTm8hT4EqISQrsAgf_MiKjgaX0t6vBmzCQY4xo3vUwljvJ2uB8Uc',
  productBag:
    'https://lh3.googleusercontent.com/aida/ALJJyrDAk_xQBqinQzTK6_oa-ISBAk5BVK3Oinlka4b3whzCBMIhhBg4dgZfOtqdk6xgTKvM2njdkgem8h1ZnuxR6NLP3yA34jrf7n-LROf-3dew_5r8SW01tc67BxPQiHDdkjZmAUM_0V_1bVA6NkYEC71dwjlLTNiuqlN8gngG422_4xJRCsDnybpqoHnRYlCkUEOVcRvO--p4BgIThasN7Jlnts_VlOSOoQ777H6jImt28pBmRE0',
  productBoots:
    'https://lh3.googleusercontent.com/aida/ALJJyrBEURkCPBKnOqRrGrfwfX-_0EHtR9DqLbAbrDXLzdYz_mXKmO_cqd48Jm2jgeKN_MnagMlDRiQbw2cvGarymO6M2_qKCd9z1Jr9732Llg0NJ_pPHBWnQqsYupbageyQTWNpXMaxU0oOTwL5KLEHUTfCraCgqK3bUSVIYiyPKVXfF88KX89jUgiSWfCUzf0N1AkIGJQMM8FLqepnKx1oLZUxqpHpp5506N31FOMoQ3m6Ae9IyGRK',
  productSkirt:
    'https://lh3.googleusercontent.com/aida/ALJJyrCY5GyrxxLBfogB2TkHxL_OYGGXY9LQjHH6WsIBSM6yzWx9W3SDsTaf7crQEcq8sHVLg8kMHvoWnJU_FF7lxWMUXC4sBSvktsXeBUDXo2K-W6hV3z74Cl24EWVvsIuEkCfKy_0yd2W5xOvhyvezx_aGVGxPdAV3-FCMGY-AiwxoK5oklqc2uvXJynEcsIfaUiDw7MQG732d-oTeHnJKBkY_ESXo5U22sa8Lwk6kpQIvfXNRlTrzFg',
  productHeadphones:
    'https://lh3.googleusercontent.com/aida/ALJJyrDS-kJumULY1lxZtQt_z6Rmo91zaDhw1txrvjNNNxeVRoYfN92jRQZUo6pozcinsGB3XUJCpTf79RTT21LGxCopQeGqnFN73jRTM_VLuHyJG_zSqIXpCoipiFaONKJKl6GMf9raqF9wsnyYoaGBli3WnSVtZyT7R5jpjmB5EAOBC23ZKyZdEACiAEcfPNYaaw-hmJ6ftGvJAfsGr0R1hKgbEpIeVeb22yP_zosqn7Rz8U7BGAuccrIDLq1sjg',
  interviewLinda:
    'https://lh3.googleusercontent.com/aida/ALJJyrCxPIy0nnems25YXQ5P3Nbs-UhSoxJ6ng55sOclLP1g4vl7J5wn2XPsgkiAaDycRQCITTR17C-ew4UrdAEnPdGkfC66WUGCWSmbI2CKMTtscLot3aphBXlYwJX5wyomP0SpYljw3ky0Va_AAWYEGBGJAoEQj40aMdnjKYvNyuJOB40ddJ-NuArQEZCEXYPAs22c5a8F0TO3EKjXIiVuuEMCm4wV3nElmPHKMfgpWIgs1dhWwSv8lQ76FQ',
  interviewKai:
    'https://lh3.googleusercontent.com/aida/ALJJyrCK5ZKmrAa3Z1ycmj2tWa-D5pC-V6bAXSNAvqOe2w1E6XsYFgKXFP93eI1V3prYY3c5qneRBmkw7S_NB4NqbUcjYeFV-GzXIzzqYi2E_3OzkCWc_003kramaXUhEURQf8oUbzTlIS1mIblKRqJcDVvP07h51Vuiqfkr_Wzrf2qETGiQrSdAkcn2tqfbrG68FUCxVCX_DKwfn4-E2tpAFD0TpPGADMM3cpAxzwvxwdBHv6jfH5cLfA',
  interviewLindaBackstage:
    'https://lh3.googleusercontent.com/aida/ALJJyrCffuH9UKu6gFQ7S5vJXqgWneSqnRTnenKPJqnbYpar-WrigbJJK3C5Y3uZCLXJik8EYQzTipgP-4GQDYhS92PWjQDRsJpMq2Phy7v__i5yEgBr0L25dVrB9sDb1f6msOF9v-7jY1-B65bMRT68biwFAYzidXadLcizVnu6GK7uIJ6CykJkD_m1ff6bROFTqW9ynT3fxYFhFaAj9HxnGtNRE2ZU0NYEnmuAdB4tFyOj8UnyiNl3nUn7xHpxiBfy38XGIio',
  celebMinjiStreet:
    'https://lh3.googleusercontent.com/aida/ALJJyrBksiVUVMPPM2ijxV1TbZbTU8QhO-EKVHp8s05ZpBqgi9w1TjRdxOyGALwRk4DPJEhpC7yrAwxCPVILezS9DZUHE0X_3zJdLH3ddzlas6uKF9YwEQTEEoAUul2MHCQhy6LGGhOCWyvX064FQ7UvkmBc9bMRrKvzYw5ynAXtbjNrFISf1HlteF4sR-8CCN3YDGa0-4r2o8CNvEVsIvCxlJd2H5Ept_p_LwJeKVap_EXFPkGRfOqCE1uHYyHv',
  celebYunaHarajuku:
    'https://lh3.googleusercontent.com/aida/ALJJyrAtKYni1gtryky8MHwg9nWvDfK1tRQ9kygJ0TEvgj-g4rehmQZv8peSxNPGK_lR5vZY_IvX-_I6cATYC4kk3gaAQG1hiN3UF9YO_p8-bUKmYgkeo-S9-lbKOhPNGgQJ_LjhxX2e76CIP2GuwnORhdTNdhUnJzbX8UOsOKMrzk43dCqFyqejK5L1IbWmA9mL_F2KcJOIP2c5HfgN6fQXc5w5en39ZQi4WCIxlew4U2XpFrHef6V6UnwSkTxtYBo',
  trendHeroRunway:
    'https://lh3.googleusercontent.com/aida/ALJJyrC_0poKenBiaK_QYcouPowDm3rgXbtLSnEc9TE6gfQVEgqM1ZrhJHTpA59PKbNVgkFYnSgBim6WBGJARwcTHB3XNfTpvX-iEkssmIGKOMfaHZFQN2fMZSr9OGOUr9uuDGms5xqgJTTHYt-OEvFRtG88cIo-toz_tXPfX7G_u0k_jwxVnBLXK9AaWsGkr2pHmXXYLPVgS7wuBryq9IrQLnWbdcYokCpJGv_qkBzEw9uzntsPU2ficGGBnf2f',
  trendMetallicDetail:
    'https://lh3.googleusercontent.com/aida/ALJJyrCmdvDnrH5eIQkzxEIiMHq1qI2fnxSql2EokUt8YZWKBMJ5SmkvKAgHmg_R66P27bPgj1PdYDj7LnQTWGGh4b-QQBIzlGh_0ywkuQbYRx_IZCHZ2GphcE3_4Auzx2grSdecfx6dxCzfXfDXutDu9nLU7MB0gAEMtypbwQ9rud7XpC6nBaWEXT7Nk3U-ypWbJ1PuR15XtEa-Rx2pcHXOKbYojb9wj4GRwswYKQSD5sbLF433H2d1aw_G3ZsU-tLW0A',
} as const;

export const PRODUCTS: Record<ProductId, Product> = {
  sunglasses: {
    id: 'sunglasses',
    brand: 'HYPER GLO',
    name: '無框粉紅鏡面墨鏡',
    shortName: '無框粉紅墨鏡',
    price: 'NT$ 2,480',
    priceNumber: 2480,
    category: 'eyewear',
    desc: '2000 年代經典無框弧形鏡片，搭配銀色金屬鏡腳，一秒切換千禧偶像氣場。',
    specs: ['UV400 抗紫外線粉紅鍍膜', '超輕量鈦合金銀色鏡腳', '附贈液態銀束口收納袋'],
    badge: 'LINDA 同款',
    badgeTone: 'ink',
    bgTone: 'bg-pop-yellow',
    img: IMAGES.productSunglasses,
    hotspot: {
      num: 1,
      pillLabel: '01 墨鏡',
      top: '21%',
      left: '51%',
    },
    storeNote: '台北中山選品櫃現貨供應',
  },
  jacket: {
    id: 'jacket',
    brand: 'NEON TOKYO',
    name: '桃紅漆皮賽車短夾克',
    shortName: '桃紅漆皮短夾克',
    price: 'NT$ 4,680',
    priceNumber: 4680,
    category: 'apparel',
    desc: '高光澤仿漆皮面料搭配俐落白色滾邊線條，短版剪裁拉高腰線比例。',
    specs: ['高亮度防潑水仿漆皮面料', '立領按扣與對比白色滾邊', 'XS / S / M / L 四段尺寸'],
    badge: 'HOT',
    badgeTone: 'yellow',
    bgTone: 'bg-pop-cyan',
    img: IMAGES.productJacket,
    hotspot: {
      num: 2,
      pillLabel: '02 夾克',
      top: '34%',
      left: '34%',
    },
    storeNote: '2026 冬季限定少量補貨',
  },
  bag: {
    id: 'bag',
    brand: 'CYBER BUNNY',
    name: '液態銀鏈條法棍包',
    shortName: '液態銀法棍包',
    price: 'NT$ 3,280',
    priceNumber: 3280,
    category: 'bags',
    desc: '鏡面液態銀皮革結合粗獷鍍鉻金屬鏈條，派對與街拍的搶眼焦點。',
    specs: ['鏡面金屬感環保皮革', '可拆式鍍鉻粗鏈肩帶', '磁吸翻蓋與內側卡片夾層'],
    badge: 'NEW',
    badgeTone: 'pink',
    bgTone: 'bg-comic-paper',
    img: IMAGES.productBag,
    hotspot: {
      num: 3,
      pillLabel: '03 包款',
      top: '36%',
      left: '72%',
    },
    storeNote: '支援線上預約門市試背',
  },
  boots: {
    id: 'boots',
    brand: 'STAR POWER',
    name: '電光銀厚底太空長靴',
    shortName: '電光銀厚底長靴',
    price: 'NT$ 5,480',
    priceNumber: 5480,
    category: 'eyewear',
    desc: '8 公分幾何厚底搭配液態銀合成皮革，展現極致千禧舞台氣場。',
    specs: ['8 cm 輕量化幾何厚底', '全側邊隱形拉鍊方便穿脫', '柔軟防磨透氣內裡'],
    bgTone: 'bg-pop-yellow',
    img: IMAGES.productBoots,
    storeNote: '首爾同步發行限量配色',
  },
  skirt: {
    id: 'skirt',
    brand: 'NEON TOKYO',
    name: '水洗復古低腰丹寧短裙',
    shortName: '低腰丹寧短裙',
    price: 'NT$ 2,880',
    priceNumber: 2880,
    category: 'apparel',
    desc: '刷舊丹寧結合銀色鉚釘腰帶，重現 2000 年代街頭辣妹經典輪廓。',
    specs: ['100% 重磅刷舊純棉丹寧', '可拆式銀色雙排鉚釘腰帶', '內襯安全褲設計'],
    bgTone: 'bg-pop-pink',
    img: IMAGES.productSkirt,
    storeNote: '台北東區旗艦店熱銷款',
  },
  headphones: {
    id: 'headphones',
    brand: 'HYPER GLO',
    name: '糖果粉透明耳罩耳機',
    shortName: '糖果粉透明耳機',
    price: 'NT$ 3,680',
    priceNumber: 3680,
    category: 'bags',
    desc: '半透明果凍感外殼與銀色金屬頭戴，既是隨身聽配件也是最亮眼頭飾。',
    specs: ['復古有線 / 藍牙雙模切換', '半透明粉紅聚碳酸酯外殼', '記憶海綿耳罩配戴不夾耳'],
    bgTone: 'bg-pop-cyan',
    img: IMAGES.productHeadphones,
    storeNote: '附贈 Y2K 貼紙組與硬殼包',
  },
};

export const PRODUCT_LIST: Product[] = [
  PRODUCTS.sunglasses,
  PRODUCTS.jacket,
  PRODUCTS.bag,
  PRODUCTS.boots,
  PRODUCTS.skirt,
  PRODUCTS.headphones,
];

export const HOTSPOT_PRODUCT_IDS: ProductId[] = ['sunglasses', 'jacket', 'bag'];

export const BRANDS: BrandInfo[] = [
  {
    name: 'NEON TOKYO',
    subtitle: '街頭漆皮實驗',
    origin: '東京 / 台北',
    description: '以 2000 年代賽車服與低腰丹寧為靈感，擅長高飽和漆皮與俐落比例剪裁。',
  },
  {
    name: 'CYBER BUNNY',
    subtitle: '液態銀包袋',
    origin: '首爾',
    description: '專注鏡面金屬感包款與鍍鉻鏈條結構，把日常配件變成未來感藝術品。',
  },
  {
    name: 'HYPER GLO',
    subtitle: '無框眼鏡與耳機',
    origin: '台北',
    description: '以半透明糖果色壓克力與鍍膜鏡片打造的千禧隨身配件廠牌。',
  },
  {
    name: 'STAR POWER',
    subtitle: '千禧厚底鞋履',
    origin: '大阪',
    description: '極具雕塑感的幾何厚底靴履，專為舞台演出與街頭焦點打造。',
  },
];

export const CELEBRITY_LOOKS: CelebrityLook[] = [
  {
    id: 'linda-stage',
    name: 'LINDA 林達 // 歌手',
    role: '歌手',
    vibe: 'stage',
    vibeLabel: '舞台打歌',
    headerBg: 'bg-pop-yellow',
    headerText: 'text-comic-ink',
    title: '《NEON BOOM》打歌服造型',
    location: '台北攝影棚',
    img: IMAGES.heroCelebLookbook,
    alt: 'LINDA 林達舞台打歌造型',
    productIds: ['sunglasses', 'jacket', 'bag'],
    interviewRoute: 'interview',
  },
  {
    id: 'minji-street',
    name: 'MINJI 敏智 // 偶像成員',
    role: '偶像成員',
    vibe: 'street',
    vibeLabel: '街拍私服',
    headerBg: 'bg-pop-cyan',
    headerText: 'text-light-on-secondary-container',
    title: '首爾聖水洞咖啡街私服',
    location: '首爾聖水洞',
    img: IMAGES.celebMinjiStreet,
    alt: 'MINJI 首爾聖水洞街拍私服',
    productIds: ['skirt', 'boots'],
  },
  {
    id: 'kai-party',
    name: 'KAI 陳凱 // DJ 與設計師',
    role: 'DJ 與設計師',
    vibe: 'party',
    vibeLabel: '派對紅毯',
    headerBg: 'bg-pop-pink',
    headerText: 'text-light-on-primary',
    title: '台北電音派對開幕夜',
    location: '台北信義區',
    img: IMAGES.interviewKai,
    alt: 'KAI 陳凱派對紅毯造型',
    productIds: ['headphones', 'bag'],
  },
  {
    id: 'yuna-street',
    name: 'YUNA 優娜 // 創作歌手',
    role: '創作歌手',
    vibe: 'street',
    vibeLabel: '街拍私服',
    headerBg: 'bg-pop-yellow',
    headerText: 'text-comic-ink',
    title: '東京原宿快閃店開幕穿搭',
    location: '東京原宿',
    img: IMAGES.celebYunaHarajuku,
    alt: 'YUNA 東京原宿快閃店造型',
    productIds: ['sunglasses', 'headphones'],
  },
];

export const TREND_METRICS: TrendMetric[] = [
  {
    label: '無框有色墨鏡',
    percent: 92,
    widthClass: 'w-[92%]',
    barBg: 'bg-pop-pink',
    textColor: 'text-light-primary',
  },
  {
    label: '液態銀金屬配件',
    percent: 88,
    widthClass: 'w-[88%]',
    barBg: 'bg-pop-cyan',
    textColor: 'text-light-secondary',
  },
  {
    label: '高飽和糖果漆皮',
    percent: 76,
    widthClass: 'w-[76%]',
    barBg: 'bg-pop-yellow',
    textColor: 'text-comic-ink',
  },
];

export const TREND_CHAPTERS: TrendChapter[] = [
  {
    kicker: 'KEY 01 // LIQUID SILVER',
    label: '液態銀未來感',
    headerBg: 'bg-pop-cyan',
    headerText: 'text-light-on-secondary-container',
    title: '用鏡面金屬光澤，替冬季造型加上數位濾鏡',
    body: '液態銀不再只屬於派對場合。本季流行將鍍鉻鏈條包與銀色金屬配件直接混搭寬鬆丹寧或針織單品，創造剛柔並濟的千禧衝突感。',
  },
  {
    kicker: 'KEY 02 // GLOSSY POP',
    label: '高飽和糖果漆皮',
    headerBg: 'bg-pop-yellow',
    headerText: 'text-comic-ink',
    title: '短版賽車夾克回歸，比例瞬間拉高',
    body: '靈感來自 2000 年代賽車文化的高光澤漆皮外套，以桃紅與電光藍取代傳統黑色皮衣，搭配滾邊線條更顯俐落。',
  },
  {
    kicker: 'KEY 03 // CANDY OPTICS',
    label: '果凍透視配件',
    headerBg: 'bg-pop-pink',
    headerText: 'text-light-on-primary',
    title: '無框有色鏡片與透明耳機，打造隨身焦點',
    body: '半透明粉紅與湖水藍等糖果色調配件，讓通勤與街拍都像拍雜誌封面般輕盈有層次，是新手無痛入門 Y2K 的最佳捷徑。',
  },
];

export const INTERVIEW_LINDA_QA = [
  {
    question: 'Q1：為什麼這次新專輯會選擇回歸 2000 年代的 Y2K 與普普視覺？',
    answer:
      '「我小時候看 MTV 台長大的！那時候的造型完全沒有在客氣，低腰丹寧、無框粉紅墨鏡、銀色亮片上衣全部往身上放。現在大家很常追求極簡黑白灰，但對我來說，高飽和度反而是一種讓自己瞬間醒過來的魔法。」',
  },
  {
    question: 'Q2：私服最離不開的三樣單品是什麼？台北有推薦的挖寶地點嗎？',
    answer:
      '「第一名絕對是有色無框墨鏡，就算素顏戴上氣勢直接加滿；再來是容量不用大但一定要夠閃的銀色法棍包；最後是剪裁夠短的漆皮夾克。週末我超愛去中山站巷弄跟西門萬年大樓找千禧古著配件，常常能挖到絕版寶物。」',
  },
  {
    question: 'Q3：給想嘗試普普風穿搭、卻怕太高調的讀者一個建議？',
    answer:
      '「從一個亮色配件開始就夠了！把平常的帆布袋換成液態銀肩背包，或是挑一副粉紅鏡片墨鏡，只要有一處高光，整套造型就會立刻有故事感。」',
  },
];

export const INTERVIEW_KAI_INFO = {
  kicker: 'DESIGNER TALK',
  title: 'KAI 陳凱：從派對到伸展台',
  summary: '解構金屬光澤網布與電子音樂的跨界實驗。',
  quote: '「好設計就像一首 120 BPM 的 synth-pop，前奏一響就要讓人忍不住晃起來。」',
  body: '身兼台北地下電音派對 DJ 與獨立設計師，KAI 擅長把透明壓克力、耳機線條與鍍鉻金屬鍊融入街頭廓形，讓穿著本身成為現場燈光的一部分。',
};

export interface SearchEntry {
  id: string;
  type: 'article' | 'celeb' | 'product';
  typeLabel: string;
  title: string;
  subtitle: string;
  keywords: string;
  route?: RouteId;
  productId?: ProductId;
}

export const SEARCH_INDEX: SearchEntry[] = [
  {
    id: 'art-linda',
    type: 'article',
    typeLabel: '人物專訪',
    title: 'LINDA 林達：「穿得越亮，越不怕被看見」',
    subtitle: '封面人物對談 • 5 分鐘閱讀',
    keywords: 'LINDA 林達 專訪 封面 專輯 NEON BOOM 墨鏡 古著 台北',
    route: 'interview',
  },
  {
    id: 'art-trend',
    type: 'article',
    typeLabel: '趨勢專題',
    title: '2026 千禧迴響：三大 Y2K 街頭關鍵字',
    subtitle: '街頭熱度指數 • 6 分鐘閱讀',
    keywords: 'Y2K 趨勢 專題 液態銀 糖果漆皮 熱度 無框 台北 首爾 東京',
    route: 'trend',
  },
  ...CELEBRITY_LOOKS.map((celeb) => ({
    id: `celeb-${celeb.id}`,
    type: 'celeb' as const,
    typeLabel: '明星穿搭',
    title: celeb.title,
    subtitle: `${celeb.name} • ${celeb.vibeLabel}`,
    keywords: `${celeb.name} ${celeb.title} ${celeb.vibeLabel} ${celeb.location}`,
    route: 'celebrities' as RouteId,
  })),
  ...PRODUCT_LIST.map((product) => ({
    id: `prod-${product.id}`,
    type: 'product' as const,
    typeLabel: '單品情報',
    title: product.name,
    subtitle: `${product.brand} • ${product.price}`,
    keywords: `${product.name} ${product.shortName} ${product.brand} ${product.desc} ${product.price}`,
    productId: product.id,
  })),
];
