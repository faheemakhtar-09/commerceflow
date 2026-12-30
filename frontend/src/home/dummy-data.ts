// DUMMY DATA for the home page. Replace it with API calls when products,
// prices and offers can be loaded from the backend.
import armchair from '../assets/home/armchair.webp'
import backpack from '../assets/home/backpack.webp'
import blender from '../assets/home/blender.webp'
import camera from '../assets/home/camera.webp'
import chairsBanner from '../assets/home/chairs-banner.webp'
import emiBanner from '../assets/home/emi-banner.webp'
import faceMist from '../assets/home/face-mist.webp'
import handbagPink from '../assets/home/handbag-pink.webp'
import handbagTan from '../assets/home/handbag-tan.webp'
import headphonesBlack from '../assets/home/headphones-black.webp'
import headphonesWhite from '../assets/home/headphones-white.webp'
import hero from '../assets/home/hero.webp'
import kurta from '../assets/home/kurta.webp'
import kurtasBanner from '../assets/home/kurtas-banner.webp'
import lehenga from '../assets/home/lehenga.webp'
import phones from '../assets/home/phones.webp'
import shoes from '../assets/home/shoes.webp'
import sunglasses from '../assets/home/sunglasses.webp'
import toys from '../assets/home/toys.webp'
import toysBanner from '../assets/home/toys-banner.webp'
import watch from '../assets/home/watch.webp'
import type { Language } from '../i18n/messages'

type Text = Record<Language, string>

export const PRODUCT_GROUPS = ['ELECTRONICS', 'FASHION', 'HOME', 'BEAUTY'] as const
export type ProductGroup = (typeof PRODUCT_GROUPS)[number]

export interface HomeProduct {
  id: string
  name: Text
  image: string
  price: number
  /** The price before the discount. */
  oldPrice: number
}

export const SLIDES: {
  title: Text
  text: Text
  button: Text
  to: string
  images: string[]
  color: string
}[] = [
  {
    title: { en: 'New phones, audio and watches', hi: 'नए फ़ोन, ऑडियो और घड़ियाँ' },
    text: {
      en: 'Up to 55% off this New Year. Pay later with no cost EMI.',
      hi: 'नए साल पर 55% तक की छूट। नो कॉस्ट EMI पर बाद में भुगतान करें।',
    },
    button: { en: 'Shop deals', hi: 'ऑफ़र देखें' },
    to: '/sale',
    images: [hero],
    color: '#dce9f5',
  },
  {
    title: { en: 'Festive wear for everyone', hi: 'सबके लिए त्योहार के कपड़े' },
    text: {
      en: 'Kurtas and lehengas at half price.',
      hi: 'कुर्ते और लहंगे आधी कीमत पर।',
    },
    button: { en: 'Shop fashion', hi: 'फ़ैशन देखें' },
    to: '/category/fashion',
    images: [kurta, lehenga],
    color: '#fbe1e4',
  },
  {
    title: { en: 'A fresh look for your home', hi: 'आपके घर का नया रूप' },
    text: {
      en: 'Up to 36% off chairs and kitchen machines.',
      hi: 'कुर्सियों और रसोई की मशीनों पर 36% तक की छूट।',
    },
    button: { en: 'Shop home', hi: 'घर का सामान देखें' },
    to: '/category/home',
    images: [armchair, blender],
    color: '#e2efdf',
  },
]

/** The background colors are the same as in the pictures. */
export const SIDE_OFFERS = [
  {
    title: { en: 'Kurtas for the season', hi: 'इस मौसम के कुर्ते' },
    text: { en: 'From ₹799', hi: '₹799 से शुरू' },
    to: '/category/fashion',
    image: kurtasBanner,
    color: '#fef1ee',
  },
  {
    title: { en: 'Chairs for your home', hi: 'आपके घर की कुर्सियाँ' },
    text: { en: 'From ₹4,999', hi: '₹4,999 से शुरू' },
    to: '/category/home',
    image: chairsBanner,
    color: '#eff3f6',
  },
]

export const WIDE_OFFERS = [
  {
    title: { en: 'Phones on no cost EMI', hi: 'नो कॉस्ट EMI पर फ़ोन' },
    text: { en: 'From ₹1,250 a month', hi: '₹1,250 महीने से शुरू' },
    link: { en: 'Shop phones', hi: 'फ़ोन देखें' },
    to: '/category/phones',
    image: emiBanner,
    color: '#f1eff9',
  },
  {
    title: { en: 'Toys kids love to build', hi: 'बच्चों के पसंदीदा खिलौने' },
    text: { en: 'Safe wood, from ₹649', hi: 'सुरक्षित लकड़ी, ₹649 से शुरू' },
    link: { en: 'Shop toys', hi: 'खिलौने देखें' },
    to: '/category/toys',
    image: toysBanner,
    color: '#fcf5e8',
  },
]

export const CATEGORIES: {
  slug: string
  name: Text
  image: string
  color: string
}[] = [
  {
    slug: 'phones',
    name: { en: 'Phones', hi: 'फ़ोन' },
    image: phones,
    color: '#e6e1f7',
  },
  {
    slug: 'audio',
    name: { en: 'Audio', hi: 'ऑडियो' },
    image: headphonesWhite,
    color: '#dce9f5',
  },
  {
    slug: 'cameras',
    name: { en: 'Cameras', hi: 'कैमरे' },
    image: camera,
    color: '#e3e8ec',
  },
  {
    slug: 'fashion',
    name: { en: 'Fashion', hi: 'फ़ैशन' },
    image: kurta,
    color: '#fdeec4',
  },
  {
    slug: 'bags',
    name: { en: 'Bags', hi: 'बैग' },
    image: handbagPink,
    color: '#fbe1e4',
  },
  {
    slug: 'home',
    name: { en: 'Home', hi: 'घर' },
    image: armchair,
    color: '#e2efdf',
  },
  {
    slug: 'beauty',
    name: { en: 'Beauty', hi: 'ब्यूटी' },
    image: faceMist,
    color: '#f8e1ef',
  },
  {
    slug: 'toys',
    name: { en: 'Toys', hi: 'खिलौने' },
    image: toys,
    color: '#fde6d3',
  },
]

export const DEALS: HomeProduct[] = [
  {
    id: 'headphones-black',
    name: { en: 'Wireless headphones, black', hi: 'वायरलेस हेडफ़ोन, काला' },
    image: headphonesBlack,
    price: 2499,
    oldPrice: 4999,
  },
  {
    id: 'backpack',
    name: { en: 'Light backpack, 20 litre', hi: 'हल्का बैकपैक, 20 लीटर' },
    image: backpack,
    price: 999,
    oldPrice: 1999,
  },
  {
    id: 'watch',
    name: { en: 'Smart watch with calling', hi: 'कॉलिंग वाली स्मार्ट वॉच' },
    image: watch,
    price: 1799,
    oldPrice: 3999,
  },
  {
    id: 'shoes',
    name: { en: 'White running shoes', hi: 'सफ़ेद रनिंग शूज़' },
    image: shoes,
    price: 1299,
    oldPrice: 2499,
  },
  {
    id: 'handbag-tan',
    name: { en: 'Tan leather handbag', hi: 'भूरा लेदर हैंडबैग' },
    image: handbagTan,
    price: 1149,
    oldPrice: 2299,
  },
]

export const POPULAR: (HomeProduct & { group: ProductGroup })[] = [
  {
    id: 'camera',
    name: { en: 'Camera with zoom lens', hi: 'ज़ूम लेंस वाला कैमरा' },
    image: camera,
    price: 54990,
    oldPrice: 64990,
    group: 'ELECTRONICS',
  },
  {
    id: 'armchair',
    name: { en: 'Soft armchair, light yellow', hi: 'आरामदायक कुर्सी, हल्की पीली' },
    image: armchair,
    price: 8999,
    oldPrice: 13999,
    group: 'HOME',
  },
  {
    id: 'phone',
    name: { en: '5G phone, 8 GB, 128 GB', hi: '5G फ़ोन, 8 GB, 128 GB' },
    image: phones,
    price: 14999,
    oldPrice: 18999,
    group: 'ELECTRONICS',
  },
  {
    id: 'sunglasses',
    name: { en: 'Blue sunglasses, wood arms', hi: 'नीला धूप का चश्मा, लकड़ी की डंडी' },
    image: sunglasses,
    price: 699,
    oldPrice: 1499,
    group: 'FASHION',
  },
  {
    id: 'lehenga',
    name: { en: 'Pink lehenga set', hi: 'गुलाबी लहंगा सेट' },
    image: lehenga,
    price: 3499,
    oldPrice: 6999,
    group: 'FASHION',
  },
  {
    id: 'headphones-white',
    name: { en: 'Wireless headphones, white', hi: 'वायरलेस हेडफ़ोन, सफ़ेद' },
    image: headphonesWhite,
    price: 2799,
    oldPrice: 4999,
    group: 'ELECTRONICS',
  },
  {
    id: 'handbag-pink',
    name: { en: 'Pink handbag', hi: 'गुलाबी हैंडबैग' },
    image: handbagPink,
    price: 1399,
    oldPrice: 2799,
    group: 'FASHION',
  },
  {
    id: 'blender',
    name: { en: 'Kitchen blender, 1.5 litre', hi: 'किचन ब्लेंडर, 1.5 लीटर' },
    image: blender,
    price: 2799,
    oldPrice: 4299,
    group: 'HOME',
  },
  {
    id: 'face-mist',
    name: { en: 'Face mist, 100 ml', hi: 'फ़ेस मिस्ट, 100 ml' },
    image: faceMist,
    price: 549,
    oldPrice: 899,
    group: 'BEAUTY',
  },
  {
    id: 'kurta',
    name: { en: 'Yellow cotton kurta', hi: 'पीला सूती कुर्ता' },
    image: kurta,
    price: 799,
    oldPrice: 1599,
    group: 'FASHION',
  },
]
