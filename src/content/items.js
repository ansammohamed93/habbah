// كل حاجة على الكاونتر. إضافة صنف = إدخال جديد هنا، والمنيو وصفحته والبوكس بيقروه.
export const items = [
  {
    slug: "espresso", group: "coffee", icon: "espresso", price: 55, kind: "drink",
    nameAr: "إسبريسو", nameEn: "Espresso",
    descAr: "محصول إثيوبيا، 30 مل", descEn: "Ethiopian lot, 30 ml",
    detailAr: "شوت واحد من محصول إثيوبيا بيتغير مع كل دفعة تحميص. بنطحنه عند الطلب، وبنقدّمه في فنجان سخن عشان الكريما تقعد شوية.",
    detailEn: "A single shot from the Ethiopian lot, which changes with each roast. Ground to order and served in a warmed cup so the crema holds.",
  },
  {
    slug: "flat-white", group: "coffee", icon: "cup", price: 85, kind: "drink",
    nameAr: "فلات وايت", nameEn: "Flat white",
    descAr: "دبل شوت وحليب مخملي", descEn: "Double shot with silky milk",
    detailAr: "دبل شوت مع حليب مخفوق لآخر درجة قبل الرغوة. بنستخدم حليب طازة بيوصل كل صبح، وبنوزن الشوت على الميزان.",
    detailEn: "A double shot with milk stretched just short of foam. The milk arrives fresh each morning and the shot is weighed on the scale.",
  },
  {
    slug: "v60", group: "coffee", icon: "filter", price: 95, kind: "drink",
    nameAr: "V60 فلتر", nameEn: "V60 filter",
    descAr: "تحضير يدوي، 250 مل", descEn: "Hand poured, 250 ml",
    detailAr: "تحضير يدوي على تلات دفعات مية، وبنسبّر الكوباية قبل ما نبدأ. لو حابب تعرف المحصول، اسأل الباريستا وهو هيقول لك تاريخ التحميص.",
    detailEn: "Hand poured in three stages, with the cup rinsed first. Ask the barista which lot is on and they will give you the roast date.",
  },
  {
    slug: "cold-brew", group: "coffee", icon: "iced", price: 85, kind: "drink",
    nameAr: "كولد برو", nameEn: "Cold brew",
    descAr: "تنقيط بارد 16 ساعة", descEn: "Sixteen hours cold",
    detailAr: "بن ينقع بارد ستاشر ساعة قبل التقديم، من غير حرارة ولا سكر. النتيجة أهدى من الإسبريسو وأخف على المعدة.",
    detailEn: "Steeped cold for sixteen hours before serving, with no heat and no sugar. Calmer than the espresso and easier on the stomach.",
  },
  {
    slug: "sourdough", group: "bakery", icon: "bread", price: 120, kind: "savoury",
    nameAr: "ساوردو بالرغيف", nameEn: "Sourdough loaf",
    descAr: "عجين طبيعي 24 ساعة", descEn: "Natural leaven, 24 hours",
    detailAr: "عجين بيتخمر يوم كامل قبل الفرن، وبيتخبز على حجر. الرغيف بيتقطع عند الطلب، وبيخلص عادة قبل الضهر.",
    detailEn: "A dough that ferments a full day before the oven and bakes on stone. Cut to order, and usually gone before noon.",
  },
  {
    slug: "croissant", group: "bakery", icon: "croissant", price: 55, kind: "sweet",
    nameAr: "كرواسون بالزبدة", nameEn: "Butter croissant",
    descAr: "طبقات زبدة فرنسي", descEn: "French butter, layered",
    detailAr: "تلات طويات زبدة فرنسي وتبريد بين كل طوية. بيتخبز على دفعات طول الصبح عشان تلاقي واحد سخن.",
    detailEn: "Three folds of French butter with a rest between each. Baked in batches through the morning so there is always a warm one.",
  },
  {
    slug: "focaccia", group: "bakery", icon: "focaccia", price: 75, kind: "savoury",
    nameAr: "فوكاتشيا بالزيتون", nameEn: "Olive focaccia",
    descAr: "زعتر وليمون", descEn: "Thyme and lemon",
    detailAr: "فوكاتشيا بزيت زيتون وزعتر وشرايط ليمون. بتتقطع مربعات، ومناسبة لو هتاخد حاجة مع القهوة على الطريق.",
    detailEn: "Focaccia with olive oil, thyme and strips of lemon. Cut into squares, and easy to take with a coffee on the way out.",
  },
  {
    slug: "cinnamon-roll", group: "bakery", icon: "roll", price: 65, kind: "sweet",
    nameAr: "سينامون رول", nameEn: "Cinnamon roll",
    descAr: "قرفة وسكر بني", descEn: "Cinnamon and brown sugar",
    detailAr: "لفة قرفة بسكر بني وجلاس خفيف، بتتخبز في نفس صينية الفرن. أحلى حاجة مع فلتر مش مع إسبريسو.",
    detailEn: "A cinnamon roll with brown sugar and a thin glaze, baked in the same tray. It goes better with a filter than with an espresso.",
  },
  {
    slug: "basbousa-cheesecake", group: "sweet", icon: "cake", price: 95, kind: "sweet",
    nameAr: "تشيز كيك بسبوسة", nameEn: "Basbousa cheesecake",
    descAr: "بسبوسة وجبنة كريمي", descEn: "Basbousa and cream cheese",
    detailAr: "قاعدة بسبوسة بالسميد وجبنة كريمي فوقها، من غير سيرب زيادة. بتتحفظ في التلاجة وبتتقدّم باردة.",
    detailEn: "A semolina basbousa base with cream cheese over it, no extra syrup. Kept cold and served cold.",
  },
  {
    slug: "date-cake", group: "sweet", icon: "slice", price: 85, kind: "sweet",
    nameAr: "كيك بلح وقهوة", nameEn: "Date and coffee cake",
    descAr: "بلح سيوي وبن محمص", descEn: "Siwa dates and roasted coffee",
    detailAr: "كيك ببلح سيوي وبن محمص مطحون في العجين. حلاوته كلها من البلح، والسكر فيه قليل.",
    detailEn: "A cake with Siwa dates and ground roasted coffee in the batter. The sweetness comes from the dates, with little sugar added.",
  },
  {
    slug: "pistachio-cookie", group: "sweet", icon: "cookie", price: 45, kind: "sweet",
    nameAr: "كوكيز فستق", nameEn: "Pistachio cookie",
    descAr: "فستق حلبي مفروم", descEn: "Crushed Aleppo pistachio",
    detailAr: "كوكيز طري من جوه بفستق حلبي مفروم ورشة ملح. أصغر قطعة على الكاونتر، وأول حاجة بتخلص.",
    detailEn: "A soft cookie with crushed Aleppo pistachio and a pinch of salt. The smallest thing on the counter, and the first to run out.",
  },
  {
    slug: "dark-brownie", group: "sweet", icon: "brownie", price: 80, kind: "sweet",
    nameAr: "براوني شوكولاتة داكنة", nameEn: "Dark chocolate brownie",
    descAr: "70% كاكاو وملح بحري", descEn: "70% cocoa and sea salt",
    detailAr: "شوكولاتة 70% وملح بحري على الوش. بيتقطع سخن سيكا وبيرتاح قبل التقديم، عشان يبقى طري من جوه.",
    detailEn: "Seventy percent chocolate with sea salt on top. Cut while warm and rested before serving, so the middle stays soft.",
  },
];

export const groups = ["coffee", "bakery", "sweet"];
export const findItem = (slug) => items.find((i) => i.slug === slug);
export const itemsInGroup = (group) => items.filter((i) => i.group === group);
