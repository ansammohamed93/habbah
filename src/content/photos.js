// الصور: كلها ملفات في الريبو، كلها بدرجة واحدة (سيبيا محمّصة) عشان تبان كمجموعة واحدة.
const BASE = import.meta.env.BASE_URL;

export const photo = (path) => `${BASE}${path}`;

// الهيرو: تلات لقطات بتتبدل مع السكرول — حبوب، ثم المحمصة، ثم العيش.
export const HERO_SHOTS = ["img/hero-beans.jpg", "img/roaster.jpg", "img/bread.jpg"].map(photo);

export const SCENES = {
  beans: photo("img/beans.jpg"),
  roaster: photo("img/roaster.jpg"),
  room: photo("img/room.jpg"),
  bread: photo("img/bread.jpg"),
  loaf: photo("img/loaf.jpg"),
  croissant: photo("img/croissant.jpg"),
  cup: photo("img/cup.jpg"),
  hero: photo("img/hero-beans.jpg"),
};

// الأصناف اللي ليها صورة، مفتاحها السلاج.
export const PHOTOS = {
  espresso: "img/cup.jpg",
  sourdough: "img/bread.jpg",
  croissant: "img/croissant.jpg",
  cookie: "img/cookie.jpg",
  cake: "img/cake.jpg",
  brownie: "img/brownie.jpg",
};

export const PLATES = new Set(Object.keys(PHOTOS));

export const hasPlate = (dish) => PLATES.has(String(dish.id));

export const platePhoto = (id) => photo(PHOTOS[id]);

export const dishPhoto = (id) => photo(PHOTOS[id] || "img/beans.jpg");
