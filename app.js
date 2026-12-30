const translations = {
  tr: {
    eyebrow: "Akıllı market asistanı",
    brand: "Eksik Sepet",
    welcomeLead: "Haftanın her günü için market listeni hazırla, kategorilerden ürün seç ve eksik malzemeleri AI ile tamamla.",
    nameLabel: "Adın",
    namePlaceholder: "Örnek: Yıldıray",
    startButton: "Başla",
    greeting: "Merhaba",

    viewHome: "Ana Ekran",
    viewList: "Market Listem",
    viewCategory: "Kategoriler",
    viewAi: "AI Asistan",
    navHome: "Ana Ekran",
    navList: "Liste",
    navCategory: "Kategori",
    navAi: "AI",

    dayPlanTitle: "Günlük plan",
    categoriesTitle: "Kategoriler",
    shoppingListTitle: "Alacaklarım",
    homeListTitle: "Market listem",
    today: "Bugün",
    seeAll: "Tümünü gör",
    openAi: "Asistana sor",
    homeAiHint: "Aklındaki yemeği seç ya da yaz; eksik malzemeleri birlikte bulalım.",
    homeProgress: "alındı",
    homeEmptyList: "Bu gün için liste boş. Kategorilerden ürün ekleyebilirsin.",
    moreItems: "+{n} ürün daha",
    backToCategories: "Kategoriler",
    addingTo: "{day} listesine ekleniyor",

    addPlaceholder: "Elle ürün ekle",
    addButton: "Ekle",
    resetButton: "Günü sıfırla",
    resetTitle: "Seçili günün listesini sıfırla",
    deleteLabel: "sil",
    itemCount: "ürün",
    emptyList: "Bu gün için henüz ürün yok",
    manualCategory: "Elle",
    aiCategory: "AI önerisi",
    selectedMark: "eklendi",

    aiTitle: "AI asistan",
    aiSubtitle: "Eksik tamamla",
    aiPlaceholder: "Tarif sor veya ürün yaz",
    aiButton: "Öneri al",
    aiEmpty: "Tarif veya istek yaz; AI o yemek için eksik ürünleri listeye eklemeyi önersin.",
    aiCompared: "{day} listesi için tarif malzemelerini karşılaştırdım.",
    ownedTitle: "Listende olanlar",
    missingTitle: "Eksik görünenler",
    noOwned: "Bu tariften ürün yok",
    complete: "Bu tarif için temel liste tamam görünüyor.",
    addAll: "Eksikleri ekle",
    smartTitle: "Akıllı öneriler",

    settingsTitle: "Ayarlar",
    close: "Kapat",
    appearanceTitle: "Görünüm",
    modeLight: "Açık",
    modeDark: "Koyu",
    modeSystem: "Sistem",
    modeBlack: "Siyah",
    modeSepia: "Sepya",
    tapHint: "Eklemek için dokun, çıkarmak için tekrar dokun.",
    micTitle: "Sesli konuş",
    micListening: "Dinliyorum…",
    micUnsupported: "Bu tarayıcı sesli girişi desteklemiyor. Android'de Chrome, iPhone'da Safari dene.",
    micDenied: "Mikrofon izni verilmedi. Tarayıcı ayarlarından mikrofona izin ver.",
    micError: "Sesi anlayamadım, tekrar dener misin?",
    voiceLang: "tr-TR",
    unitPiece: "adet",
    minutes: "dk",
    servings: "kişilik",
    ingredientsTitle: "Malzemeler",
    stepsTitle: "Yapılışı",
    groupVeg: "Sebze",
    groupFruit: "Meyve",
    homeMicTitle: "Sesle ürün ekle",
    homeMicHint: "Ürünleri söyle, listeye kendiliğinden yazılsın.",
    scanTitle: "Liste fotoğrafı",
    scanLoading: "Okuma motoru hazırlanıyor…",
    scanReading: "Yazılar okunuyor…",
    scanAdded: "{n} ürün {day} listesine eklendi.",
    scanNothing: "Fotoğrafta ürün bulamadım. Listeyi daha yakından, düz ve aydınlık çek.",
    scanFail: "Yazı okuma motoru yüklenemedi. İnternete bağlı olduğundan ve sayfayı GitHub adresinden açtığından emin ol.",
    scanUndo: "Geri al",
    scanDone: "Tamam",
    scanNav: "Liste fotoğrafı çek",
    scanSuggestTitle: "Okundu ama katalogda yok, eklemek için dokun:",
    scanNoMatch: "Katalogdaki ürünlerle eşleşen satır bulunamadı.",
    pickTitle: "Fotoğraf ekle",
    pickCamera: "Kamerayla çek",
    pickGallery: "Galeriden seç",
    recipeCam: "Fotoğraftan tarif bul",
    recipeScanTitle: "Fotoğraftan tarif",
    recipeScanFound: "Fotoğraftaki yazıdan {recipe} tarifini buldum.",
    recipeScanNone: "Fotoğraftan bir tarif çıkaramadım. Yemeğin adı yazılı bir menü, kart ya da not çekersen bulurum; ya da adını yazman yeterli.",
    vAdded: "{items} listene eklendi ({day}).",
    vRemoved: "{items} listeden çıkarıldı ({day}).",
    vExists: "{items} zaten listede.",
    vNotFound: "Listende böyle bir ürün bulamadım.",
    vNothing: "Ne eklemek istediğini anlayamadım. Örneğin: yumurta, süt ve domates ekle.",
    vRecipe: "{recipe} için eksikler: {missing}. Listeye ekleyeyim mi?",
    vRecipeDone: "{recipe} için gereken her şey listende var.",
    vNoRecipe: "Bu yemeğin tarifini bulamadım. Menemen, makarna, çorba gibi bir şey dene.",
    vYes: "Tamam, eksikleri ekledim: {items}.",
    accentTitle: "Renk teması",
  },
  en: {
    eyebrow: "Smart grocery assistant",
    brand: "Missing Basket",
    welcomeLead: "Plan groceries for every day of the week, choose products by category, and complete missing ingredients with AI.",
    nameLabel: "Your name",
    namePlaceholder: "Example: Alex",
    startButton: "Start",
    greeting: "Hi",

    viewHome: "Home",
    viewList: "My Grocery List",
    viewCategory: "Categories",
    viewAi: "AI Assistant",
    navHome: "Home",
    navList: "List",
    navCategory: "Category",
    navAi: "AI",

    dayPlanTitle: "Daily plan",
    categoriesTitle: "Categories",
    shoppingListTitle: "Things to buy",
    homeListTitle: "My list",
    today: "Today",
    seeAll: "See all",
    openAi: "Ask assistant",
    homeAiHint: "Pick or type a dish and we will find the missing ingredients together.",
    homeProgress: "done",
    homeEmptyList: "Your list is empty for this day. Add items from the categories.",
    moreItems: "+{n} more",
    backToCategories: "Categories",
    addingTo: "Adding to {day}'s list",

    addPlaceholder: "Add custom item",
    addButton: "Add",
    resetButton: "Clear day",
    resetTitle: "Clear selected day",
    deleteLabel: "delete",
    itemCount: "items",
    emptyList: "No items for this day yet",
    manualCategory: "Manual",
    aiCategory: "AI suggestion",
    selectedMark: "added",

    aiTitle: "AI assistant",
    aiSubtitle: "Complete missing items",
    aiPlaceholder: "Ask a recipe or add items",
    aiButton: "Get suggestions",
    aiEmpty: "Type a recipe or craving; AI will suggest missing products to add to your list.",
    aiCompared: "I compared the recipe ingredients with your {day} list.",
    ownedTitle: "Already on your list",
    missingTitle: "Missing items",
    noOwned: "No matching items from this recipe yet",
    complete: "The basic list for this recipe looks complete.",
    addAll: "Add missing",
    smartTitle: "Smart suggestions",

    settingsTitle: "Settings",
    close: "Close",
    appearanceTitle: "Appearance",
    modeLight: "Light",
    modeDark: "Dark",
    modeSystem: "System",
    modeBlack: "Black",
    modeSepia: "Sepia",
    tapHint: "Tap to add, tap again to remove.",
    micTitle: "Speak",
    micListening: "Listening…",
    micUnsupported: "This browser does not support voice input. Try Chrome on Android or Safari on iPhone.",
    micDenied: "Microphone permission was denied. Allow the microphone in your browser settings.",
    micError: "I could not understand that, please try again.",
    voiceLang: "en-US",
    unitPiece: "pcs",
    minutes: "min",
    servings: "servings",
    ingredientsTitle: "Ingredients",
    stepsTitle: "Method",
    groupVeg: "Vegetables",
    groupFruit: "Fruits",
    homeMicTitle: "Add by voice",
    homeMicHint: "Say the items and they are written to your list automatically.",
    scanTitle: "List photo",
    scanLoading: "Preparing the text reader…",
    scanReading: "Reading the text…",
    scanAdded: "{n} items added to your {day} list.",
    scanNothing: "I could not find items in the photo. Take it closer, flat and well lit.",
    scanFail: "The text reader could not load. Make sure you are online and open the page from the GitHub address.",
    scanUndo: "Undo",
    scanDone: "Done",
    scanNav: "Photograph a list",
    scanSuggestTitle: "Read but not in the catalog, tap to add:",
    scanNoMatch: "No lines matched the catalog products.",
    pickTitle: "Add a photo",
    pickCamera: "Take a photo",
    pickGallery: "Choose from gallery",
    recipeCam: "Find recipe from photo",
    recipeScanTitle: "Recipe from photo",
    recipeScanFound: "I found the recipe for {recipe} from the text in the photo.",
    recipeScanNone: "I could not find a recipe in the photo. Photograph a menu, card or note with the dish name, or just type the name.",
    vAdded: "Added to your {day} list: {items}.",
    vRemoved: "Removed from your {day} list: {items}.",
    vExists: "Already on the list: {items}.",
    vNotFound: "I could not find that item on your list.",
    vNothing: "I did not catch what to add. For example: add eggs, milk and tomatoes.",
    vRecipe: "For {recipe} you are missing: {missing}. Should I add them to your list?",
    vRecipeDone: "You already have everything for {recipe}.",
    vNoRecipe: "I could not find that recipe. Try menemen, pasta or soup.",
    vYes: "Done, I added the missing items: {items}.",
    accentTitle: "Color theme",
  },
};

const days = [
  { id: "monday", tr: "Pazartesi", en: "Monday" },
  { id: "tuesday", tr: "Salı", en: "Tuesday" },
  { id: "wednesday", tr: "Çarşamba", en: "Wednesday" },
  { id: "thursday", tr: "Perşembe", en: "Thursday" },
  { id: "friday", tr: "Cuma", en: "Friday" },
  { id: "saturday", tr: "Cumartesi", en: "Saturday" },
  { id: "sunday", tr: "Pazar", en: "Sunday" },
];

const months = {
  tr: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

const accents = [
  { id: "green", color: "#1f8a5b", tr: "Yeşil", en: "Green" },
  { id: "blue", color: "#2563eb", tr: "Mavi", en: "Blue" },
  { id: "purple", color: "#7c3aed", tr: "Mor", en: "Purple" },
  { id: "orange", color: "#c2410c", tr: "Turuncu", en: "Orange" },
  { id: "pink", color: "#be185d", tr: "Pembe", en: "Pink" },
  { id: "slate", color: "#475569", tr: "Gri", en: "Slate" },
  { id: "teal", color: "#0f766e", tr: "Turkuaz", en: "Teal" },
  { id: "red", color: "#b91c1c", tr: "Kırmızı", en: "Red" },
  { id: "indigo", color: "#4338ca", tr: "Çivit", en: "Indigo" },
  { id: "amber", color: "#b45309", tr: "Amber", en: "Amber" },
  { id: "cyan", color: "#0e7490", tr: "Camgöbeği", en: "Cyan" },
  { id: "brown", color: "#7c4a2d", tr: "Kahve", en: "Brown" },
];

const modes = ["light", "dark", "black", "sepia", "system"];
const views = ["home", "list", "category", "ai"];
const viewTitleKeys = { home: "viewHome", list: "viewList", category: "viewCategory", ai: "viewAi" };

const categoryData = [
  ["breakfast", "Kahvaltılık", "Breakfast", "Yumurta|Eggs,Peynir|Cheese,Zeytin|Olives,Siyah zeytin|Black olives,Bal|Honey,Reçel|Jam,Sucuk|Turkish sausage,Tahin|Tahini,Pekmez|Molasses,Tahin pekmez|Tahini molasses,Fıstık ezmesi|Peanut butter,Çikolatalı krem|Chocolate spread,Mısır gevreği|Corn flakes,Müsli|Muesli,Granola|Granola,Zeytin ezmesi|Olive paste"],
  ["produce", "Sebze-Meyve", "Vegetables & Fruits", "Soğan|Onion,Patates|Potato,Domates|Tomato,Salatalık|Cucumber,Sarımsak|Garlic,Nane|Mint,Marul|Lettuce,Lahana|Cabbage,Pırasa|Leek,Karnabahar|Cauliflower,Kabak|Zucchini,Biber|Pepper,Patlıcan|Eggplant,Havuç|Carrot,Maydanoz|Parsley,Dereotu|Dill,Ispanak|Spinach,Brokoli|Broccoli,Mantar|Mushroom,Turp|Radish", "Elma|Apple,Armut|Pear,Mandalina|Tangerine,Karpuz|Watermelon,Kavun|Melon,Portakal|Orange,Şeftali|Peach,Erik|Plum,Muz|Banana,Çilek|Strawberry,Üzüm|Grapes,Limon|Lemon,Kiraz|Cherry,Vişne|Sour cherry,Kayısı|Apricot,Nar|Pomegranate,Kivi|Kiwi,Ananas|Pineapple,İncir|Fig,Avokado|Avocado"],
  ["meat", "Et-Tavuk-Balık", "Meat, Chicken & Fish", "Tavuk|Chicken,Tavuk göğsü|Chicken breast,Tavuk but|Chicken thighs,Tavuk kanat|Chicken wings,Bütün tavuk|Whole chicken,Kıyma|Ground beef,Kuşbaşı et|Diced beef,Biftek|Steak,Antrikot|Entrecote,Kuzu eti|Lamb,Pirzola|Lamb chops,Hindi|Turkey,Köfte|Meatballs,Sosis|Sausage,Salam|Salami,Jambon|Ham,Ciğer|Liver,Balık|Fish,Somon|Salmon,Levrek|Sea bass,Çipura|Sea bream,Hamsi|Anchovy,Karides|Shrimp"],
  ["dairy", "Süt Ürünleri", "Dairy", "Süt|Milk,Laktozsuz süt|Lactose-free milk,Yoğurt|Yogurt,Süzme yoğurt|Strained yogurt,Ayran|Ayran,Kefir|Kefir,Kaşar|Kashar cheese,Beyaz peynir|Feta cheese,Tulum peyniri|Tulum cheese,Lor peyniri|Cottage cheese,Krem peynir|Cream cheese,Mozzarella|Mozzarella,Dil peyniri|String cheese,Tereyağı|Butter,Krema|Cream,Labne|Labneh,Kaymak|Clotted cream"],
  ["bakery", "Fırın", "Bakery", "Ekmek|Bread,Tost ekmeği|Sandwich bread,Çavdar ekmeği|Rye bread,Lavaş|Lavash,Tortilla|Tortilla,Pide|Pide,Simit|Simit,Poğaça|Pogaca,Börek|Borek,Kruvasan|Croissant,Pasta|Cake,Kurabiye|Cookies,Galeta|Rusk,Bazlama|Bazlama"],
  ["frozen", "Dondurulmuş", "Frozen", "Dondurma|Ice cream,Dondurulmuş sebze|Frozen vegetables,Dondurulmuş bezelye|Frozen peas,Dondurulmuş ıspanak|Frozen spinach,Dondurulmuş meyve|Frozen fruit,Patates kızartması|French fries,Dondurulmuş pizza|Frozen pizza,Dondurulmuş mantı|Frozen dumplings,Dondurulmuş börek|Frozen pastry,Tavuk nugget|Chicken nuggets,Dondurulmuş hamur|Frozen dough,Buz|Ice"],
  ["legumes", "Bakliyat-Tahıl", "Legumes & Grains", "Mercimek|Red lentils,Yeşil mercimek|Green lentils,Nohut|Chickpeas,Fasulye|White beans,Barbunya|Borlotti beans,Börülce|Black-eyed peas,Kuru bezelye|Dried peas,Bulgur|Bulgur,Pirinç|Rice,Baldo pirinç|Baldo rice,Yulaf|Oats,Arpa|Barley,Kinoa|Quinoa,Karabuğday|Buckwheat,Chia tohumu|Chia seeds,Keten tohumu|Flaxseed"],
  ["pasta", "Makarna-Un", "Pasta & Flour", "Makarna|Pasta,Spagetti|Spaghetti,Penne|Penne,Burgu makarna|Fusilli,Erişte|Egg noodles,Şehriye|Vermicelli,Arpa şehriye|Orzo,Noodle|Instant noodles,Kuskus|Couscous,Un|Flour,Mısır unu|Corn flour,Galeta unu|Breadcrumbs,İrmik|Semolina,Yufka|Yufka"],
  ["canned", "Konserve-Turşu", "Canned & Pickles", "Ton balığı|Tuna,Sardalya|Sardines,Konserve mısır|Canned corn,Konserve bezelye|Canned peas,Konserve nohut|Canned chickpeas,Konserve fasulye|Canned beans,Konserve domates|Canned tomatoes,Konserve mantar|Canned mushrooms,Yaprak sarma|Stuffed grape leaves,Közlenmiş biber|Roasted peppers,Turşu|Pickles,Salatalık turşusu|Pickled cucumbers,Biber turşusu|Pickled peppers,Kornişon|Gherkins,Hazır çorba|Instant soup"],
  ["sauces", "Yağ-Sos", "Oils & Sauces", "Zeytinyağı|Olive oil,Ayçiçek yağı|Sunflower oil,Mısırözü yağı|Corn oil,Margarin|Margarine,Salça|Tomato paste,Biber salçası|Pepper paste,Domates sosu|Tomato sauce,Ketçap|Ketchup,Mayonez|Mayonnaise,Hardal|Mustard,Sirke|Vinegar,Nar ekşisi|Pomegranate molasses,Limon sosu|Lemon juice,Soya sosu|Soy sauce,Acı sos|Hot sauce,Barbekü sos|BBQ sauce,Pesto|Pesto"],
  ["spices", "Baharat", "Spices", "Tuz|Salt,Karabiber|Black pepper,Pul biber|Chili flakes,Toz biber|Paprika,Kimyon|Cumin,Kekik|Thyme,Kuru nane|Dried mint,Tarçın|Cinnamon,Zerdeçal|Turmeric,Köri|Curry,Karanfil|Cloves,Yenibahar|Allspice,Zencefil|Ginger,Sumak|Sumac,Biberiye|Rosemary,Defne yaprağı|Bay leaves,Çörek otu|Nigella seeds,Susam|Sesame,Muskat|Nutmeg,Kişniş|Coriander,Baharat|Mixed spices"],
  ["snacks", "Atıştırmalık", "Snacks & Nuts", "Cips|Chips,Kraker|Crackers,Bisküvi|Biscuits,Gofret|Wafer,Çikolata|Chocolate,Patlamış mısır|Popcorn,Kuruyemiş|Mixed nuts,Fındık|Hazelnuts,Fıstık|Peanuts,Badem|Almonds,Ceviz|Walnuts,Antep fıstığı|Pistachios,Leblebi|Roasted chickpeas,Çekirdek|Sunflower seeds,Kuru meyve|Dried fruit,Kuru kayısı|Dried apricots,Protein bar|Protein bar,Lokum|Turkish delight,Sakız|Gum,Jelibon|Gummy candy"],
  ["sweets", "Tatlı-Pastacılık", "Sweets & Baking", "Şeker|Sugar,Pudra şekeri|Powdered sugar,Esmer şeker|Brown sugar,Küp şeker|Sugar cubes,Kakao|Cocoa,Puding|Pudding,Çikolata sosu|Chocolate sauce,Damla çikolata|Chocolate chips,Vanilin|Vanilla,Kabartma tozu|Baking powder,Karbonat|Baking soda,Maya|Yeast,Nişasta|Starch,Jelatin|Gelatin,Hindistan cevizi|Coconut,Krem şanti|Whipped cream"],
  ["drinks", "İçecek", "Drinks", "Su|Water,Maden suyu|Mineral water,Soda|Soda,Gazoz|Lemon soda,Meyve suyu|Juice,Portakal suyu|Orange juice,Vişne suyu|Sour cherry juice,Limonata|Lemonade,Kola|Cola,Gazlı içecek|Soft drink,Soğuk çay|Iced tea,Şalgam|Turnip juice,Enerji içeceği|Energy drink,İzotonik içecek|Sports drink"],
  ["hotdrinks", "Çay-Kahve", "Tea & Coffee", "Çay|Tea,Siyah çay|Black tea,Yeşil çay|Green tea,Bitki çayı|Herbal tea,Ihlamur|Linden tea,Ada çayı|Sage tea,Papatya çayı|Chamomile tea,Türk kahvesi|Turkish coffee,Filtre kahve|Filter coffee,Hazır kahve|Instant coffee,Üçü bir arada kahve|3-in-1 coffee,Sıcak çikolata|Hot chocolate,Salep|Salep,Kahve kreması|Coffee creamer"],
  ["cleaning", "Temizlik", "Cleaning", "Bulaşık deterjanı|Dish soap,Bulaşık makinesi tableti|Dishwasher tablets,Çamaşır deterjanı|Laundry detergent,Yumuşatıcı|Fabric softener,Çamaşır suyu|Bleach,Yüzey temizleyici|Surface cleaner,Cam temizleyici|Glass cleaner,Yer temizleyici|Floor cleaner,Banyo temizleyici|Bathroom cleaner,Kireç çözücü|Descaler,Çöp torbası|Trash bags,Kağıt havlu|Paper towels,Tuvalet kağıdı|Toilet paper,Sünger|Sponge,Bulaşık bezi|Dishcloth,Temizlik eldiveni|Cleaning gloves"],
  ["care", "Kişisel Bakım", "Personal Care", "Şampuan|Shampoo,Saç kremi|Conditioner,Sabun|Soap,Sıvı sabun|Liquid soap,Duş jeli|Shower gel,Diş macunu|Toothpaste,Diş fırçası|Toothbrush,Ağız gargarası|Mouthwash,Deodorant|Deodorant,Kolonya|Cologne,Islak mendil|Wet wipes,Tıraş köpüğü|Shaving foam,Tıraş bıçağı|Razor,Yüz kremi|Face cream,El kremi|Hand cream,Güneş kremi|Sunscreen,Hijyenik ped|Sanitary pads,Pamuk|Cotton,Kulak çubuğu|Cotton swabs"],
  ["baby", "Bebek", "Baby", "Bebek bezi|Diapers,Bebek maması|Baby food,Devam sütü|Formula,Bebek bisküvisi|Baby biscuits,Bebek şampuanı|Baby shampoo,Bebek sabunu|Baby soap,Bebek ıslak mendil|Baby wipes,Pişik kremi|Diaper cream,Bebek yağı|Baby oil,Bebek pudrası|Baby powder,Biberon|Baby bottle,Emzik|Pacifier"],
  ["pet", "Evcil Hayvan", "Pets", "Kedi maması|Cat food,Kedi konservesi|Wet cat food,Kedi kumu|Cat litter,Kedi ödülü|Cat treats,Köpek maması|Dog food,Köpek ödülü|Dog treats,Kuş yemi|Bird seed,Balık yemi|Fish food,Mama kabı|Pet bowl,Tasma|Leash"],
  ["home", "Ev ve Yaşam", "Home", "Pil|Batteries,Ampul|Light bulb,Mum|Candle,Çakmak|Lighter,Kibrit|Matches,Alüminyum folyo|Aluminum foil,Streç film|Plastic wrap,Pişirme kağıdı|Baking paper,Peçete|Napkins,Buzdolabı poşeti|Freezer bags,Saklama kabı|Food container,Tek kullanımlık bardak|Disposable cups,Tek kullanımlık tabak|Disposable plates,Kürdan|Toothpicks,Uzatma kablosu|Extension cord"],
];

const parseProducts = (list, group) =>
  list.split(",").map((entry) => {
    const [productTr, productEn] = entry.split("|");
    return group ? { tr: productTr, en: productEn, group } : { tr: productTr, en: productEn };
  });

const categories = categoryData.map(([id, tr, en, list, fruits]) => ({
  id,
  tr,
  en,
  products: fruits ? [...parseProducts(list, "veg"), ...parseProducts(fruits, "fruit")] : parseProducts(list),
}));

// Tarif: [id, anahtar kelimeler, TR, EN, dakika, kisi, malzemeler, TR adimlar, EN adimlar]
// Malzeme: "Ad/Alternatif:miktar"; alternatiflerden biri yeterlidir (herhangi bir yag gibi)
const recipeData = [
  ["menemen", "menemen", "Menemen", "Menemen", 20, 2,
    "Yumurta:4 adet,Domates:3 adet,Biber:2 adet,Soğan:1 adet,Tereyağı/Ayçiçek yağı/Zeytinyağı:1 yk,Tuz:1 tk",
    "Soğanı ve biberi küçük doğrayıp yağda kavur.|Rendelenmiş domatesi ekle, suyunu çekene kadar pişir.|Yumurtaları kırıp hafifçe karıştır, tuzunu ekle.|Yumurtalar kıvamını alınca ocaktan al ve sıcak servis et.",
    "Dice the onion and peppers and sauté them in the fat.|Add grated tomatoes and cook until the juice reduces.|Crack in the eggs, stir gently and add salt.|Take off the heat once the eggs set and serve hot."],
  ["breakfast", "kahvaltı,kahvalti,breakfast,serpme", "Kahvaltı tabağı", "Breakfast plate", 15, 2,
    "Yumurta:2 adet,Peynir:100 g,Zeytin:10 adet,Domates:1 adet,Salatalık:1 adet,Ekmek:4 dilim,Bal/Reçel:2 yk",
    "Yumurtaları 7 dakika haşlayıp soğuk suda kabuğunu soy.|Domates ve salatalığı dilimle.|Peynir, zeytin ve bal ya da reçeli tabağa dizip ekmekle servis et.",
    "Boil the eggs for 7 minutes and peel them under cold water.|Slice the tomato and cucumber.|Arrange the cheese, olives and honey or jam on a plate and serve with bread."],
  ["pasta", "makarna,spagetti,spaghetti,pasta", "Domatesli makarna", "Tomato pasta", 25, 2,
    "Makarna:250 g,Domates:4 adet,Sarımsak:2 diş,Zeytinyağı/Ayçiçek yağı:2 yk,Kaşar:50 g,Tuz:1 tk,Karabiber:1 tutam",
    "Makarnayı bol tuzlu suda haşlayıp süz.|Sarımsağı yağda hafifçe kavur, rendelenmiş domatesi ekleyip 10 dakika pişir.|Makarnayı sosla karıştır, üzerine kaşar rendele.",
    "Boil the pasta in plenty of salted water and drain.|Lightly fry the garlic in oil, add grated tomatoes and cook for 10 minutes.|Toss the pasta with the sauce and grate cheese on top."],
  ["rice", "tavuklu pilav,pilav,chicken rice", "Tavuklu pilav", "Chicken rice", 40, 3,
    "Tavuk:300 g,Pirinç:1.5 sb,Soğan:1 adet,Tereyağı/Ayçiçek yağı:2 yk,Tuz:1 tk,Karabiber:1 tk",
    "Tavuğu küp doğrayıp yağda soteleyerek pişir.|Doğranmış soğanı ve yıkanmış pirinci ekle, 3 dakika kavur.|Sıcak su, tuz ve karabiberi ekleyip kısık ateşte 15 dakika pişir.|Kapağı açmadan 10 dakika demlendir.",
    "Dice the chicken and cook it in the fat.|Add chopped onion and washed rice and fry for 3 minutes.|Add hot water, salt and pepper and cook on low heat for 15 minutes.|Let it rest covered for 10 minutes."],
  ["cake", "kek,cake,kakaolu", "Kakaolu kek", "Cocoa cake", 50, 8,
    "Yumurta:3 adet,Şeker:1 sb,Un:2 sb,Süt:1 sb,Ayçiçek yağı/Tereyağı:0.5 sb,Kakao:2 yk,Kabartma tozu:1 pk",
    "Yumurta ve şekeri köpürene kadar çırp.|Süt ve yağı ekle; un, kakao ve kabartma tozunu eleyerek karıştır.|Yağlanmış kalıba dökerek 175 derecede 35 dakika pişir.",
    "Whisk the eggs and sugar until foamy.|Add milk and oil; sift in flour, cocoa and baking powder and mix.|Pour into a greased pan and bake at 175 C for 35 minutes."],
  ["salad", "salata,salad", "Mevsim salata", "Seasonal salad", 10, 2,
    "Marul:1 adet,Domates:2 adet,Salatalık:2 adet,Limon:1 adet,Zeytinyağı:3 yk,Tuz:1 tk",
    "Marul, domates ve salatalığı yıkayıp doğra.|Limon suyu, zeytinyağı ve tuzla sosu hazırla.|Sosu salatanın üzerine gezdirip hemen servis et.",
    "Wash and chop the lettuce, tomatoes and cucumbers.|Mix lemon juice, olive oil and salt for the dressing.|Pour over the salad and serve right away."],
  ["omelette", "omlet,omelette,omelet", "Peynirli omlet", "Cheese omelette", 10, 1,
    "Yumurta:3 adet,Süt:3 yk,Kaşar:50 g,Biber:1 adet,Tereyağı/Ayçiçek yağı:1 yk,Tuz:1 tutam",
    "Yumurta, süt ve tuzu çırp.|Tavada yağı ısıtıp doğranmış biberi 1 dakika kavur.|Yumurtayı dökün, üzerine kaşarı serpip kapağı kapat ve kısık ateşte pişir.|Ortadan katlayıp servis et.",
    "Beat the eggs, milk and salt.|Heat the fat in a pan and fry the chopped pepper for 1 minute.|Pour in the eggs, sprinkle the cheese, cover and cook on low heat.|Fold in half and serve."],
  ["soup", "çorba,corba,soup", "Mercimek çorbası", "Lentil soup", 35, 4,
    "Mercimek:1 sb,Soğan:1 adet,Havuç:1 adet,Patates:1 adet,Tereyağı/Ayçiçek yağı:1 yk,Limon:1 adet,Tuz:1 tk",
    "Soğan, havuç ve patatesi doğrayıp yağda kavur.|Yıkanmış mercimeği ve 6 su bardağı suyu ekleyip 25 dakika pişir.|Blenderdan geçirip tuzunu ayarla, limonla servis et.",
    "Chop the onion, carrot and potato and sauté in the fat.|Add washed lentils and 6 cups of water and cook for 25 minutes.|Blend smooth, adjust the salt and serve with lemon."],
  ["meatballs", "köfte,kofte,meatball", "Izgara köfte", "Grilled meatballs", 40, 4,
    "Kıyma:500 g,Soğan:1 adet,Galeta unu:3 yk,Yumurta:1 adet,Maydanoz:1 dem,Tuz:1 tk,Karabiber:1 tk",
    "Soğanı rendeleyip suyunu sık; tüm malzemeleri yoğur.|Yarım saat buzdolabında dinlendir.|Şekil verip ızgarada ya da tavada iki yüzünü pişir.",
    "Grate the onion, squeeze out the juice and knead everything together.|Rest in the fridge for 30 minutes.|Shape and cook on a grill or pan, turning once."],
  ["pizza", "pizza", "Ev yapımı pizza", "Homemade pizza", 60, 3,
    "Un:3 sb,Maya:1 pk,Zeytinyağı/Ayçiçek yağı:3 yk,Salça:2 yk,Kaşar:150 g,Sucuk:100 g,Mantar:100 g,Tuz:1 tk",
    "Un, maya, yağ, tuz ve ılık suyla hamuru yoğur, 30 dakika dinlendir.|Hamuru açıp salçayı sür; kaşar, sucuk ve mantarı diz.|220 derece fırında 15 dakika pişir.",
    "Knead flour, yeast, oil, salt and warm water into a dough and rest 30 minutes.|Roll it out, spread the paste and add cheese, sausage and mushrooms.|Bake at 220 C for 15 minutes."],
  ["pancake", "krep,pankek,pancake,crepe", "Krep", "Pancakes", 25, 3,
    "Un:1.5 sb,Süt:2 sb,Yumurta:2 adet,Şeker:1 yk,Tereyağı/Ayçiçek yağı:1 yk,Bal/Çikolatalı krem/Reçel:3 yk,Tuz:1 tutam",
    "Un, süt, yumurta, şeker ve tuzu pürüzsüz çırp.|Yağlanmış tavaya bir kepçe dök, iki yüzünü pişir.|Bal, reçel ya da çikolatalı kremle servis et.",
    "Whisk flour, milk, eggs, sugar and salt until smooth.|Pour a ladle into a greased pan and cook both sides.|Serve with honey, jam or chocolate spread."],
  ["fish", "fırında balık,firinda balik,baked fish,fish dinner", "Fırında balık", "Baked fish", 35, 2,
    "Balık:2 adet,Limon:1 adet,Zeytinyağı/Ayçiçek yağı:2 yk,Domates:1 adet,Marul:1 adet,Tuz:1 tk,Karabiber:1 tk",
    "Balığı yıkayıp tuz, karabiber ve yağla marine et.|200 derece fırında 20 dakika pişir.|Limon ve marul-domates salatasıyla servis et.",
    "Wash the fish and marinate with salt, pepper and oil.|Bake at 200 C for 20 minutes.|Serve with lemon and a lettuce and tomato salad."],
  ["beans", "kuru fasulye,white bean", "Kuru fasulye", "White bean stew", 60, 4,
    "Fasulye:2 sb,Soğan:1 adet,Salça:1 yk,Tereyağı/Ayçiçek yağı:2 yk,Tuz:1 tk,Pirinç:1 sb",
    "Fasulyeyi gece suda beklet, süz.|Soğanı yağda kavurup salçayı ekle.|Fasulyeyi ve sıcak suyu ekleyip düdüklü tencerede 25 dakika pişir.|Pilavla servis et.",
    "Soak the beans overnight and drain.|Fry the onion in the fat and add the paste.|Add beans and hot water and pressure-cook for 25 minutes.|Serve with rice."],
  ["toast", "tost,sandviç,sandvic,sandwich,toast", "Karışık tost", "Toasted sandwich", 10, 2,
    "Ekmek:4 dilim,Kaşar:100 g,Sucuk:50 g,Domates:1 adet,Tereyağı:1 yk",
    "Ekmeklerin arasına kaşar, sucuk ve domatesi koy.|Tost makinesini ya da tavayı tereyağıyla ısıt.|İki yüzü kızarana kadar pişir.",
    "Layer cheese, sausage and tomato between the bread slices.|Heat the toaster or pan with butter.|Cook until golden on both sides."],
  ["potato", "fırın patates,firin patates,roasted potato", "Fırın patates", "Roasted potatoes", 50, 3,
    "Patates:4 adet,Zeytinyağı/Ayçiçek yağı:3 yk,Sarımsak:3 diş,Baharat:1 tk,Tuz:1 tk",
    "Patatesleri dilimleyip yağ, baharat, tuz ve ezilmiş sarımsakla karıştır.|Tepsiye dizip 200 derece fırında 40 dakika, ara sıra çevirerek pişir.",
    "Slice the potatoes and mix with oil, spices, salt and crushed garlic.|Spread on a tray and bake at 200 C for 40 minutes, turning now and then."],
  ["cacik", "cacık,cacik,tzatziki", "Cacık", "Tzatziki", 10, 3,
    "Yoğurt:2 sb,Salatalık:2 adet,Sarımsak:1 diş,Nane:1 tk,Zeytinyağı:1 yk,Tuz:1 tk",
    "Salatalığı rendeleyip suyunu hafifçe sık.|Yoğurt, ezilmiş sarımsak, tuz ve nane ile karıştır.|Üzerine zeytinyağı gezdirip soğuk servis et.",
    "Grate the cucumber and squeeze out a little juice.|Mix with yogurt, crushed garlic, salt and mint.|Drizzle with olive oil and serve cold."],
  ["smoothie", "smoothie,milkshake,shake", "Muzlu smoothie", "Banana smoothie", 5, 2,
    "Muz:2 adet,Süt:1 sb,Yoğurt:3 yk,Bal:1 yk,Yulaf:2 yk",
    "Tüm malzemeleri blendera koy.|Pürüzsüz olana kadar çekip soğuk servis et.",
    "Put everything in a blender.|Blend until smooth and serve cold."],
  ["manti", "mantı,manti,dumpling", "Mantı", "Turkish dumplings", 90, 4,
    "Un:2 sb,Yumurta:1 adet,Kıyma:150 g,Soğan:1 adet,Yoğurt:1 sb,Sarımsak:1 diş,Salça:1 yk,Tereyağı:2 yk,Tuz:1 tk",
    "Un, yumurta, tuz ve suyla sert hamur yoğurup ince aç.|Küçük kareler kesip rendelenmiş soğan ve kıymalı harçla doldur.|Fırında kızartıp kaynar suda haşla.|Sarımsaklı yoğurt ve tereyağlı salça sosuyla servis et.",
    "Knead flour, egg, salt and water into a firm dough and roll thin.|Cut into small squares and fill with onion and minced meat.|Bake until golden, then boil in hot water.|Serve with garlic yogurt and butter-paste sauce."],
  ["sote", "tavuk sote,sote,stir fry", "Tavuk sote", "Chicken stir-fry", 30, 3,
    "Tavuk:400 g,Biber:2 adet,Domates:2 adet,Soğan:1 adet,Zeytinyağı/Ayçiçek yağı:2 yk,Tuz:1 tk,Karabiber:1 tk",
    "Tavuğu küp doğrayıp yağda yüksek ateşte mühürle.|Soğan ve biberi ekleyip 5 dakika kavur.|Domatesi ekle, baharatla ve kapağı kapatıp 10 dakika pişir.",
    "Dice the chicken and sear in the oil on high heat.|Add the onion and peppers and fry for 5 minutes.|Add tomato, season, cover and cook for 10 minutes."],
  ["sutlac", "sütlaç,sutlac,rice pudding", "Sütlaç", "Rice pudding", 45, 4,
    "Süt:1 lt,Pirinç:0.5 sb,Şeker:1 sb,Nişasta:1 yk,Vanilin:1 pk",
    "Pirinci az suda yumuşayana kadar haşla.|Sütü ve şekeri ekleyip kısık ateşte 20 dakika pişir.|Bir kase sütle açılmış nişastayı ve vanilini ekleyip 5 dakika kaynat.|Kaselere paylaştır, soğuyunca servis et.",
    "Boil the rice in a little water until soft.|Add milk and sugar and simmer for 20 minutes.|Stir in the starch mixed with cold milk and the vanilla, boil 5 minutes.|Divide into bowls and serve chilled."],
  ["brownie", "brownie", "Brownie", "Brownie", 40, 8,
    "Çikolata:200 g,Tereyağı:100 g,Şeker:1 sb,Yumurta:3 adet,Un:1 sb,Kakao:2 yk",
    "Çikolata ve tereyağını benmaride eritip biraz soğut.|Yumurta ve şekeri çırpıp çikolatalı karışımla birleştir.|Un ve kakaoyu ekleyip 180 derecede 25 dakika pişir.",
    "Melt the chocolate and butter over a water bath and let cool slightly.|Whisk eggs and sugar and combine with the chocolate mixture.|Fold in flour and cocoa and bake at 180 C for 25 minutes."],
  ["karniyarik", "karnıyarık,karniyarik", "Karnıyarık", "Stuffed eggplant", 70, 4,
    "Patlıcan:4 adet,Kıyma:250 g,Soğan:1 adet,Domates:2 adet,Biber:2 adet,Sarımsak:2 diş,Salça:1 yk,Ayçiçek yağı/Zeytinyağı:5 yk",
    "Patlıcanları alaca soyup yağda kızart.|Kıymayı soğan, sarımsak ve salçayla kavurup iç harcı hazırla.|Patlıcanları yarıp harçla doldur, üzerine domates ve biber koy.|Tepsiye dizip 180 derecede 25 dakika pişir.",
    "Peel the eggplants in stripes and fry in oil.|Cook the mince with onion, garlic and paste for the filling.|Slit the eggplants, fill them and top with tomato and pepper.|Arrange on a tray and bake at 180 C for 25 minutes."],
  ["mucver", "mücver,mucver,zucchini fritters", "Mücver", "Zucchini fritters", 35, 3,
    "Kabak:3 adet,Yumurta:2 adet,Un:4 yk,Beyaz peynir:100 g,Dereotu/Maydanoz:1 dem,Ayçiçek yağı/Zeytinyağı:4 yk,Tuz:1 tk",
    "Kabakları rendeleyip suyunu iyice sık.|Yumurta, un, ezilmiş peynir, dereotu ve tuzla karıştır.|Kızgın yağda kaşıkla dökerek iki yüzünü kızart.",
    "Grate the zucchini and squeeze out the water well.|Mix with eggs, flour, crumbled cheese, dill and salt.|Spoon into hot oil and fry both sides until golden."],
];

const unitNames = {
  adet: ["adet", "pcs"], yk: ["yemek kaşığı", "tbsp"], tk: ["çay kaşığı", "tsp"], sb: ["su bardağı", "cup"],
  g: ["g", "g"], lt: ["litre", "L"], diş: ["diş", "cloves"], dem: ["demet", "bunch"], pk: ["paket", "pack"],
  tutam: ["tutam", "pinch"], dilim: ["dilim", "slices"],
};

const recipes = recipeData.map(([id, keywords, tr, en, minutes, servings, ingredients, stepsTr, stepsEn]) => ({
  id,
  tr,
  en,
  minutes,
  servings,
  keywords: keywords.split(","),
  items: ingredients.split(",").map((entry) => {
    const [names, amount] = entry.split(":");
    return { alts: names.split("/"), amount };
  }),
  steps: { tr: stepsTr.split("|"), en: stepsEn.split("|") },
}));

/* ============ DURUM ============ */
function readStored(key, fallback, allowed) {
  const value = localStorage.getItem(key);
  if (value && (!allowed || allowed.includes(value))) return value;
  return fallback;
}

function loadItems() {
  try {
    const parsed = JSON.parse(localStorage.getItem("eksikSepetItemsByDay") || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function todayDayId() {
  return days[(new Date().getDay() + 6) % 7].id;
}

let state = {
  lang: readStored("eksikSepetLang", "tr", ["tr", "en"]),
  name: localStorage.getItem("eksikSepetName") || "",
  activeDay: readStored("eksikSepetDay", todayDayId(), days.map((day) => day.id)),
  activeCategory: readStored("eksikSepetCategory", categories[0].id, categories.map((category) => category.id)),
  items: loadItems(),
  view: readStored("eksikSepetView", "home", views),
  categoryOpen: false,
  aiMessage: "",
  homeNote: "",
  pending: null,
  mode: readStored("eksikSepetMode", "light", modes),
  accent: readStored("eksikSepetAccent", "green", accents.map((accent) => accent.id)),
};

/* ============ ELEMANLAR ============ */
const $ = (selector) => document.querySelector(selector);

const welcomeScreen = $("#welcomeScreen");
const appScreen = $("#appScreen");
const nameForm = $("#nameForm");
const nameInput = $("#nameInput");
const greetingText = $("#greetingText");
const viewTitle = $("#viewTitle");
const daySection = $("#daySection");
const dayTabs = $("#dayTabs");
const dayLabel = $("#dayLabel");

const homeDay = $("#homeDay");
const homeDate = $("#homeDate");
const homeToday = $("#homeToday");
const homeCount = $("#homeCount");
const homeProgressBar = $("#homeProgressBar");
const homePreview = $("#homePreview");
const homeCategories = $("#homeCategories");
const homeQuickRecipes = $("#homeQuickRecipes");

const listDayName = $("#listDayName");
const listDate = $("#listDate");
const todayChip = $("#todayChip");
const itemCount = $("#itemCount");
const addForm = $("#addForm");
const itemInput = $("#itemInput");
const shoppingList = $("#shoppingList");
const resetButton = $("#resetButton");

const categoryGridSection = $("#categoryGridSection");
const categoryGrid = $("#categoryGrid");
const categoryTotal = $("#categoryTotal");
const productSection = $("#productSection");
const backButton = $("#backButton");
const categoryLabel = $("#categoryLabel");
const productHint = $("#productHint");
const productGrid = $("#productGrid");

const quickRecipes = $("#quickRecipes");
const aiPanel = $("#aiPanel");
const aiForm = $("#aiForm");
const aiInput = $("#aiInput");
const aiSend = $("#aiSend");

const settingsBackdrop = $("#settingsBackdrop");
const settingsClose = $("#settingsClose");
const modeSwitch = $("#modeSwitch");
const accentSwatches = $("#accentSwatches");
const accentName = $("#accentName");

const languageSwitches = document.querySelectorAll(".language-switch");
const settingsButtons = document.querySelectorAll("[data-open-settings]");
const navButtons = document.querySelectorAll(".bottom-nav [data-go]");
const viewPanels = {};
document.querySelectorAll(".view").forEach((panel) => {
  viewPanels[panel.dataset.view] = panel;
});

/* ============ YARDIMCILAR ============ */
function t(key) {
  return translations[state.lang][key];
}

function tf(key, values) {
  return t(key).replace(/\{(\w+)\}/g, (match, name) => (values[name] !== undefined ? values[name] : ""));
}

function saveState() {
  localStorage.setItem("eksikSepetLang", state.lang);
  localStorage.setItem("eksikSepetName", state.name);
  localStorage.setItem("eksikSepetDay", state.activeDay);
  localStorage.setItem("eksikSepetCategory", state.activeCategory);
  localStorage.setItem("eksikSepetItemsByDay", JSON.stringify(state.items));
  localStorage.setItem("eksikSepetView", state.view);
  localStorage.setItem("eksikSepetMode", state.mode);
  localStorage.setItem("eksikSepetAccent", state.accent);
}

// Kucuk harfe cevirir ve Turkce karakterleri sadelestirir: "Soğan" ve "Sogan" ayni sayilir
function normalize(text) {
  return text
    .trim()
    .toLocaleLowerCase("tr")
    .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o")
    .replace(/ş/g, "s").replace(/ü/g, "u").replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u");
}

function activeDayName() {
  return days.find((day) => day.id === state.activeDay)[state.lang];
}

function activeCategoryName() {
  return categories.find((category) => category.id === state.activeCategory)[state.lang];
}

// Secili gunun bu haftaki tarihi (hafta Pazartesi ile baslar)
function dateForDay(dayId) {
  const now = new Date();
  const todayIndex = (now.getDay() + 6) % 7;
  const targetIndex = days.findIndex((day) => day.id === dayId);
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + (targetIndex - todayIndex));
}

function formatDate(date) {
  const month = months[state.lang][date.getMonth()];
  if (state.lang === "en") return `${month} ${date.getDate()}, ${date.getFullYear()}`;
  return `${date.getDate()} ${month} ${date.getFullYear()}`;
}

function itemLabel(item) {
  if (typeof item === "string") return item;
  return item[state.lang] || item.tr;
}

function productByTurkishName(name) {
  for (const category of categories) {
    const product = category.products.find((item) => normalize(item.tr) === normalize(name));
    if (product) return product;
  }
  return { tr: name, en: name };
}

function ingredientLabel(name) {
  return productByTurkishName(name)[state.lang] || name;
}

function itemMatchesIngredient(item, ingredient) {
  const product = productByTurkishName(ingredient);
  return normalize(item.name) === normalize(product.tr) || normalize(item.name) === normalize(product.en);
}

function dayItems() {
  return state.items.filter((item) => item.day === state.activeDay);
}

function selectedInCategory(category) {
  const current = dayItems().map((item) => normalize(item.name));
  return category.products.filter((product) => current.includes(normalize(product.tr)) || current.includes(normalize(product.en))).length;
}

function makeElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* ============ TEMA ============ */
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

function resolvedMode() {
  if (state.mode === "system") return darkQuery.matches ? "dark" : "light";
  return state.mode;
}

function applyTheme() {
  const root = document.documentElement;
  root.dataset.mode = resolvedMode();
  root.dataset.accent = state.accent;
  const themeMeta = $('meta[name="theme-color"]');
  if (themeMeta) themeMeta.content = getComputedStyle(root).getPropertyValue("--bg").trim() || "#f5f7f4";
}

function setMode(mode) {
  state.mode = mode;
  saveState();
  applyTheme();
  renderSettings();
}

function setAccent(accentId) {
  state.accent = accentId;
  saveState();
  applyTheme();
  renderSettings();
}

darkQuery.addEventListener("change", () => {
  if (state.mode === "system") applyTheme();
});

function buildSwatches() {
  accentSwatches.innerHTML = "";
  accents.forEach((accent) => {
    const button = makeElement("button", "swatch");
    button.type = "button";
    button.dataset.accent = accent.id;
    button.style.setProperty("--swatch", accent.color);
    button.addEventListener("click", () => setAccent(accent.id));
    accentSwatches.appendChild(button);
  });
}

function renderSettings() {
  modeSwitch.querySelectorAll("[data-mode-option]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.modeOption === state.mode));
  });
  accentSwatches.querySelectorAll(".swatch").forEach((button) => {
    const accent = accents.find((item) => item.id === button.dataset.accent);
    button.setAttribute("aria-label", accent[state.lang]);
    button.title = accent[state.lang];
    button.setAttribute("aria-pressed", String(accent.id === state.accent));
  });
  accentName.textContent = accents.find((item) => item.id === state.accent)[state.lang];
}

let lastFocused = null;

function openSettings() {
  lastFocused = document.activeElement;
  renderSettings();
  settingsBackdrop.classList.remove("hidden");
  document.body.classList.add("no-scroll");
  settingsClose.focus();
}

function closeSettings() {
  settingsBackdrop.classList.add("hidden");
  document.body.classList.remove("no-scroll");
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}

/* ============ CEVIRI / GORUNUM ============ */
function applyTranslations() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  nameInput.placeholder = t("namePlaceholder");
  itemInput.placeholder = t("addPlaceholder");
  aiInput.placeholder = t("aiPlaceholder");
  aiSend.title = t("aiButton");
  aiSend.setAttribute("aria-label", t("aiButton"));
  micButton.title = t("micTitle");
  micButton.setAttribute("aria-label", t("micTitle"));
  scanFab.title = t("scanNav");
  scanFab.setAttribute("aria-label", t("scanNav"));
  recipeCam.title = t("recipeCam");
  recipeCam.setAttribute("aria-label", t("recipeCam"));
  resetButton.title = t("resetTitle");
  resetButton.setAttribute("aria-label", t("resetTitle"));
  settingsClose.setAttribute("aria-label", t("close"));
  settingsButtons.forEach((button) => {
    button.title = t("settingsTitle");
    button.setAttribute("aria-label", t("settingsTitle"));
  });
  languageSwitches.forEach((switcher) => {
    switcher.querySelectorAll("button").forEach((button) => {
      button.classList.toggle("active", button.dataset.lang === state.lang);
    });
  });
  greetingText.textContent = `${t("greeting")}, ${state.name || ""}`.trim();
  viewTitle.textContent = t(viewTitleKeys[state.view]);
  renderSettings();
}

function updateComposerHeight() {
  // Bos alan CSS min-height ile kalir; sadece yazi varsa icerige gore buyur (en fazla 120px)
  aiInput.style.height = "";
  if (aiInput.value) aiInput.style.height = `${Math.min(aiInput.scrollHeight + 2, 120)}px`;
  appScreen.style.setProperty("--composer-h", `${aiForm.offsetHeight}px`);
}

function applyView() {
  views.forEach((view) => {
    viewPanels[view].classList.toggle("hidden", view !== state.view);
  });
  daySection.classList.toggle("hidden", state.view === "ai");
  appScreen.classList.toggle("is-ai", state.view === "ai");
  navButtons.forEach((button) => {
    const active = button.dataset.go === state.view;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  viewTitle.textContent = t(viewTitleKeys[state.view]);
  if (state.view === "ai") updateComposerHeight();
}

function goTo(view, options = {}) {
  if (!views.includes(view)) return;
  if (view === "category") state.categoryOpen = Boolean(options.open);
  state.view = view;
  saveState();
  renderAll();
  window.scrollTo(0, 0);
}

function openCategory(categoryId) {
  state.activeCategory = categoryId;
  goTo("category", { open: true });
}

function showApp() {
  if (!state.name) return;
  welcomeScreen.classList.add("hidden");
  appScreen.classList.remove("hidden");
  renderAll();
}

/* ============ LISTE ISLEMLERI ============ */
function addItem(name, category = t("manualCategory"), day = state.activeDay, silent = false) {
  const cleanName = name.trim();
  if (!cleanName) return;

  const exists = state.items.some((item) => item.day === day && normalize(item.name) === normalize(cleanName));
  if (exists) return;

  state.items.push({ name: cleanName, category, day, done: false });
  saveState();
  if (!silent) renderAll();
}

/* ============ CIZIMLER ============ */
function renderDays() {
  dayLabel.textContent = activeDayName();
  dayTabs.innerHTML = "";

  days.forEach((day) => {
    const count = state.items.filter((item) => item.day === day.id).length;
    const button = makeElement("button");
    button.type = "button";
    button.className = day.id === state.activeDay ? "active" : "";
    button.appendChild(makeElement("span", "", day[state.lang]));
    button.appendChild(makeElement("small", "", String(count)));
    button.addEventListener("click", () => {
      state.activeDay = day.id;
      saveState();
      renderAll();
    });
    dayTabs.appendChild(button);
  });

  const active = dayTabs.querySelector(".active");
  if (active && dayTabs.clientWidth) {
    dayTabs.scrollLeft = active.offsetLeft - (dayTabs.clientWidth - active.offsetWidth) / 2;
  }
}

function buildCategoryButton(category, compact) {
  const selected = selectedInCategory(category);
  const button = makeElement("button", selected ? "has-badge" : "");
  button.type = "button";
  button.appendChild(makeElement("span", "cat-name", category[state.lang]));
  if (!compact) button.appendChild(makeElement("small", "", `${category.products.length} ${t("itemCount")}`));
  if (selected) button.appendChild(makeElement("span", "badge", String(selected)));
  button.addEventListener("click", () => openCategory(category.id));
  return button;
}

function renderHome() {
  const items = dayItems();
  const done = items.filter((item) => item.done).length;

  homeNote.textContent = state.homeNote || t("homeMicHint");
  homeDay.textContent = activeDayName();
  homeDate.textContent = formatDate(dateForDay(state.activeDay));
  homeToday.classList.toggle("hidden", state.activeDay !== todayDayId());
  homeCount.textContent = items.length ? `${done}/${items.length} ${t("homeProgress")}` : t("emptyList");
  homeProgressBar.style.width = items.length ? `${Math.round((done / items.length) * 100)}%` : "0%";

  homePreview.innerHTML = "";
  if (!items.length) {
    homePreview.appendChild(makeElement("li", "empty-row", t("homeEmptyList")));
  } else {
    items.slice(0, 4).forEach((item) => {
      const row = makeElement("li", item.done ? "done" : "");
      const check = makeElement("input");
      check.type = "checkbox";
      check.checked = item.done;
      check.setAttribute("aria-label", item.name);
      check.addEventListener("change", () => {
        item.done = check.checked;
        saveState();
        renderHome();
      });
      const copy = makeElement("div", "preview-copy");
      copy.appendChild(makeElement("strong", "", displayName(item)));
      copy.appendChild(makeElement("small", "", item.category));
      row.appendChild(check);
      row.appendChild(copy);
      homePreview.appendChild(row);
    });
    if (items.length > 4) {
      homePreview.appendChild(makeElement("li", "more-row", tf("moreItems", { n: items.length - 4 })));
    }
  }

  homeCategories.innerHTML = "";
  categories.slice(0, 9).forEach((category) => homeCategories.appendChild(buildCategoryButton(category, true)));

  buildQuickRecipes(homeQuickRecipes);
}

function displayName(item) {
  if (!item.qty) return item.name;
  return item.unit === "kg" ? `${item.name} ${item.qty} kg` : `${item.qty} ${item.name}`;
}

// adet: 1'er, kg: 0.5'er artar; en alt degerin altina inince miktar silinir
function stepQty(item, direction) {
  const step = item.unit === "kg" ? 0.5 : 1;
  const next = Math.round(((item.qty || 0) + direction * step) * 10) / 10;
  item.qty = next < step ? null : next;
  if (!item.unit) item.unit = "adet";
}

function buildQtyRow(item) {
  const row = makeElement("div", "qty-row");
  const units = makeElement("div", "unit-toggle");
  ["adet", "kg"].forEach((unit) => {
    const button = makeElement("button", (item.unit || "adet") === unit ? "active" : "", unit === "adet" ? t("unitPiece") : "kg");
    button.type = "button";
    button.addEventListener("click", () => {
      item.unit = unit;
      if (unit === "adet" && item.qty) item.qty = Math.max(1, Math.round(item.qty));
      saveState();
      renderList();
    });
    units.appendChild(button);
  });
  const stepper = makeElement("div", "stepper");
  const minus = makeElement("button", "", "−");
  const plus = makeElement("button", "", "+");
  const value = makeElement("span", "", item.qty ? String(item.qty) : "—");
  [[minus, -1], [plus, 1]].forEach(([button, direction]) => {
    button.type = "button";
    button.setAttribute("aria-label", `${item.name} ${direction > 0 ? "+" : "−"}`);
    button.addEventListener("click", () => {
      stepQty(item, direction);
      saveState();
      renderList();
    });
  });
  stepper.append(minus, value, plus);
  row.append(units, stepper);
  return row;
}

function renderList() {
  const currentItems = dayItems();
  listDayName.textContent = activeDayName();
  listDate.textContent = formatDate(dateForDay(state.activeDay));
  todayChip.classList.toggle("hidden", state.activeDay !== todayDayId());

  shoppingList.innerHTML = "";
  itemCount.textContent = `${currentItems.length} ${t("itemCount")}`;

  if (currentItems.length === 0) {
    shoppingList.appendChild(makeElement("li", "empty-row", t("emptyList")));
    return;
  }

  currentItems.forEach((item) => {
    const row = makeElement("li", item.done ? "done" : "");

    const check = makeElement("input");
    check.type = "checkbox";
    check.checked = item.done;
    check.setAttribute("aria-label", item.name);
    check.addEventListener("change", () => {
      item.done = check.checked;
      saveState();
      renderList();
    });

    const copy = makeElement("div", "item-copy");
    const main = makeElement("div", "item-main");
    if (item.qty && item.unit !== "kg") main.appendChild(makeElement("span", "qty-badge", String(item.qty)));
    const nameField = makeElement("input", "item-name");
    nameField.value = item.name;
    nameField.setAttribute("aria-label", item.name);
    nameField.addEventListener("input", () => {
      item.name = nameField.value;
      saveState();
    });
    main.appendChild(nameField);
    if (item.qty && item.unit === "kg") main.appendChild(makeElement("span", "qty-badge kg", `${item.qty} kg`));
    copy.appendChild(main);
    copy.appendChild(makeElement("small", "", item.category));
    copy.appendChild(buildQtyRow(item));

    const remove = makeElement("button", "delete-button", "x");
    remove.type = "button";
    remove.setAttribute("aria-label", `${item.name} ${t("deleteLabel")}`);
    remove.addEventListener("click", () => {
      const index = state.items.indexOf(item);
      if (index > -1) state.items.splice(index, 1);
      saveState();
      renderAll();
    });

    row.appendChild(check);
    row.appendChild(copy);
    row.appendChild(remove);
    shoppingList.appendChild(row);
  });
}

function makeProductButton(product, category, current) {
  const label = itemLabel(product);
  const selected = current.includes(normalize(product.tr)) || current.includes(normalize(product.en));
  const button = makeElement("button", selected ? "selected" : "");
  button.type = "button";
  button.appendChild(makeElement("span", "pname", label));
  if (selected) button.appendChild(makeElement("small", "", `✓ ${t("selectedMark")}`));
  button.addEventListener("click", () => (selected ? removeProduct(product) : addItem(label, category[state.lang])));
  return button;
}

function renderCategoryView() {
  categoryGridSection.classList.toggle("hidden", state.categoryOpen);
  productSection.classList.toggle("hidden", !state.categoryOpen);

  if (!state.categoryOpen) {
    categoryTotal.textContent = `${categories.length} ${t("categoriesTitle").toLocaleLowerCase(state.lang)}`;
    categoryGrid.innerHTML = "";
    categories.forEach((category) => categoryGrid.appendChild(buildCategoryButton(category, false)));
    return;
  }

  const category = categories.find((item) => item.id === state.activeCategory) || categories[0];
  const current = dayItems().map((item) => normalize(item.name));

  categoryLabel.textContent = activeCategoryName();
  productHint.textContent = `${tf("addingTo", { day: activeDayName() })}. ${t("tapHint")}`;
  productGrid.innerHTML = "";

  if (category.products.some((product) => product.group)) {
    // Sebze-Meyve: sol sutun sebze, sag sutun meyve
    productGrid.className = "produce-split";
    ["veg", "fruit"].forEach((group) => {
      const column = makeElement("div", "produce-col");
      column.appendChild(makeElement("h3", "", t(group === "veg" ? "groupVeg" : "groupFruit")));
      category.products
        .filter((product) => product.group === group)
        .forEach((product) => column.appendChild(makeProductButton(product, category, current)));
      productGrid.appendChild(column);
    });
  } else {
    productGrid.className = "product-grid";
    category.products.forEach((product) => productGrid.appendChild(makeProductButton(product, category, current)));
  }
}

function findRecipe(input) {
  const cleanInput = normalize(input);
  return recipes.find((recipe) => recipe.keywords.some((keyword) => cleanInput.includes(normalize(keyword)))) || recipes[1];
}

function buildQuickRecipes(container, limit = 6) {
  container.innerHTML = "";
  recipes.slice(0, limit).forEach((recipe) => {
    const button = makeElement("button", "", recipe[state.lang]);
    button.type = "button";
    button.addEventListener("click", () => {
      aiInput.value = recipe[state.lang];
      state.aiMessage = "";
      state.pending = null;
      if (state.view !== "ai") goTo("ai");
      updateComposerHeight();
      renderAi(recipe);
    });
    container.appendChild(button);
  });
}

function recipeStatus(recipe, day = state.activeDay) {
  const current = state.items.filter((item) => item.day === day);
  const owned = [];
  const missing = [];
  recipe.items.forEach((ingredient) => {
    const has = ingredient.alts.some((alt) => current.some((listItem) => itemMatchesIngredient(listItem, alt)));
    (has ? owned : missing).push(ingredient);
  });
  return { owned, missing };
}

const ingredientName = (ingredient) => ingredient.alts.map(ingredientLabel).join(" / ");
const spokenName = (ingredient) => ingredient.alts.slice(0, 2).map(ingredientLabel).join(state.lang === "tr" ? " ya da " : " or ");

function amountLabel(amount) {
  const [count, unit] = amount.split(" ");
  const names = unitNames[unit] || [unit, unit];
  return `${count} ${names[state.lang === "en" ? 1 : 0]}`;
}

function renderAi(recipe = null) {
  if (state.aiMessage && !recipe) {
    aiPanel.innerHTML = `<p class="ai-message">${esc(state.aiMessage)}</p>`;
    return;
  }
  if (!aiInput.value.trim() && dayItems().length === 0 && !recipe) {
    aiPanel.innerHTML = `<p>${t("aiEmpty")}</p>`;
    return;
  }

  const selectedRecipe = recipe || findRecipe(aiInput.value || "breakfast");
  const { owned, missing } = recipeStatus(selectedRecipe);
  const chips = missing
    .flatMap((ingredient) => ingredient.alts)
    .map((alt) => `<button type="button" data-suggestion="${esc(alt)}">+ ${esc(ingredientLabel(alt))}</button>`)
    .join("");

  aiPanel.innerHTML = `
    ${state.aiMessage ? `<p class="ai-message">${esc(state.aiMessage)}</p>` : ""}
    <h3>${esc(selectedRecipe[state.lang])}</h3>
    <p class="recipe-meta">${selectedRecipe.minutes} ${t("minutes")} · ${selectedRecipe.servings} ${t("servings")}</p>
    <div class="ai-summary">
      <strong>${t("ownedTitle")}</strong>
      <span>${owned.length ? owned.map((ingredient) => esc(ingredientName(ingredient))).join(", ") : t("noOwned")}</span>
    </div>
    <div class="ai-summary">
      <strong>${t("missingTitle")}</strong>
      <span>${missing.length ? missing.map((ingredient) => esc(ingredientName(ingredient))).join(", ") : t("complete")}</span>
    </div>
    ${missing.length ? `<button class="add-all-button" type="button" id="addAllMissing">${t("addAll")}</button>` : ""}
    <div class="suggestion-chips">${chips}</div>
    <h4>${t("ingredientsTitle")}</h4>
    <ul class="recipe-list">
      ${selectedRecipe.items.map((ingredient) => `<li><span>${esc(ingredientName(ingredient))}</span><b>${esc(amountLabel(ingredient.amount))}</b></li>`).join("")}
    </ul>
    <h4>${t("stepsTitle")}</h4>
    <ol class="recipe-steps">${selectedRecipe.steps[state.lang].map((step) => `<li>${esc(step)}</li>`).join("")}</ol>
  `;

  aiPanel.querySelectorAll("[data-suggestion]").forEach((button) => {
    button.addEventListener("click", () => addItem(ingredientLabel(button.dataset.suggestion), t("aiCategory")));
  });

  const addAllButton = $("#addAllMissing");
  if (addAllButton) {
    addAllButton.addEventListener("click", () => {
      missing.forEach((ingredient) => addItem(ingredientLabel(ingredient.alts[0]), t("aiCategory"), state.activeDay, true));
      renderAll();
    });
  }
}

function renderAll() {
  applyTranslations();
  applyView();
  renderDays();
  renderHome();
  renderList();
  renderCategoryView();
  buildQuickRecipes(quickRecipes, 12);
  renderAi();
}

/* ============ SESLI ASISTAN VE KOMUTLAR ============ */
const micButton = $("#micButton");
const SpeechRecognitionApi = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let listening = false;

function esc(text) {
  return String(text).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function hasProduct(day, product) {
  return state.items.some((item) => item.day === day && [normalize(product.tr), normalize(product.en)].includes(normalize(item.name)));
}

function removeProduct(product) {
  state.items = state.items.filter(
    (item) => !(item.day === state.activeDay && [normalize(product.tr), normalize(product.en)].includes(normalize(item.name)))
  );
  saveState();
  renderAll();
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = t("voiceLang");
  window.speechSynthesis.speak(utterance);
}

let commandTarget = "ai";

function finish(message, voice) {
  if (commandTarget === "home") state.homeNote = message;
  else state.aiMessage = message;
  if (voice) speak(message);
  saveState();
  renderAll();
}

const reSafe = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Konusmadaki katalog urunlerini bulur (TR ve EN adlari, Turkce karakterli/karaktersiz)
function findProducts(text) {
  let rest = ` ${normalize(text)} `;
  const entries = [];
  categories.forEach((category) =>
    category.products.forEach((product) =>
      [product.tr, product.en].forEach((name) => entries.push([normalize(name), product, category]))
    )
  );
  entries.sort((a, b) => b[0].length - a[0].length);
  const found = [];
  entries.forEach(([name, product, category]) => {
    const base = name.length > 4 ? name.replace(/s$/, "") : name;
    const pattern =
      base.length <= 3
        ? new RegExp(`(^|[^a-z0-9])${reSafe(base)}[a-z]{0,2}(?![a-z0-9])`)
        : new RegExp(`(^|[^a-z0-9])${reSafe(base)}[a-z0-9]*`);
    if (pattern.test(rest) && !found.some((entry) => entry.product === product)) {
      found.push({ product, category });
      // eslesen kismi ayni uzunlukta bosluga cevir (konumlar korunur)
      rest = rest.replace(pattern, (match, before) => before + " ".repeat(match.length - before.length));
    }
  });
  found.rest = rest;
  return found;
}

// Katalogda eslesmeyen kelimeleri (nutella gibi) ardisik gruplar halinde dondurur
function leftoverPhrases(text, rest) {
  const skip = new Set(
    ("ve ile and ekle ekler misin listeye lutfen please add to my list the bana icin for lazim gerek bitti kalmadi eksik koy al alsana sil cikar yarin bugun tomorrow today need buy put " +
      days.map((day) => `${normalize(day.tr)} ${normalize(day.en)}`).join(" ")).split(" ")
  );
  const phrases = [];
  let current = [];
  const flush = () => {
    if (current.length) phrases.push(current.join(" "));
    current = [];
  };
  const pattern = /\S+/g;
  let match;
  while ((match = pattern.exec(text))) {
    const token = match[0];
    const masked = rest.slice(match.index + 1, match.index + 1 + token.length);
    const word = token.replace(/[.,;:!?]+$/, "");
    const letters = (word.match(/\p{L}/gu) || []).length;
    if (masked.trim().length === token.length && letters >= 3 && !skip.has(normalize(word))) current.push(word);
    else flush();
    if (/[,;]$/.test(token)) flush();
  }
  flush();
  return phrases;
}

const capitalize = (text) => text.charAt(0).toLocaleUpperCase(state.lang) + text.slice(1);

function detectDay(text) {
  const folded = normalize(text);
  const todayIndex = (new Date().getDay() + 6) % 7;
  if (/yarin|tomorrow/.test(folded)) return days[(todayIndex + 1) % 7].id;
  if (/bugun|today/.test(folded)) return days[todayIndex].id;
  const byLength = [...days].sort((a, b) => b.tr.length - a.tr.length);
  const hit = byLength.find((day) => folded.includes(normalize(day.tr)) || folded.includes(day.en.toLowerCase()));
  return hit ? hit.id : state.activeDay;
}

// Yazilan veya konusulan komutu anlar: urun ekle/cikar, tarif sor, eksikleri onayla
function processCommand(text, voice, listMode = false) {
  commandTarget = listMode ? "home" : "ai";
  const clean = text.trim();
  if (!clean) return;
  const folded = normalize(clean);
  const day = detectDay(clean);
  const dayName = days.find((item) => item.id === day)[state.lang];
  const products = findProducts(clean);
  const wantsRemove = /cikar|(^|\s)sil(\s|$)|kaldir|vazgec|remove|delete|take off|drop/.test(folded);
  const wantsAdd = /ekle|koy|lazim|gerek|bitti|kalmadi|eksik|alsana|add|need|buy|put|ran out|out of/.test(folded);
  const wantsRecipe = /tarif|yapmak|yapayim|yapsam|pisir|recipe|make|cook|how to/.test(folded);
  const recipe = recipes.find((item) => item.keywords.some((keyword) => folded.includes(normalize(keyword))));
  if (listMode) state.homeNote = "";
  else state.aiMessage = "";

  // Onay: "evet / ekle / yes" -> bekleyen eksikleri ekle
  if (!listMode && state.pending && !products.length && !recipe && /(^|\s)(evet|ekle|tamam|olur|yes|add|ok|okay|sure)(\s|$)/.test(folded)) {
    const { names, day: pendingDay } = state.pending;
    state.pending = null;
    names.forEach((name) => addItem(ingredientLabel(name), t("aiCategory"), pendingDay, true));
    state.activeDay = pendingDay;
    return finish(tf("vYes", { items: names.map(ingredientLabel).join(", ") }), voice);
  }

  if (wantsRemove) {
    const removed = [];
    products.forEach(({ product }) => {
      const before = state.items.length;
      state.items = state.items.filter(
        (item) => !(item.day === day && [normalize(product.tr), normalize(product.en)].includes(normalize(item.name)))
      );
      if (state.items.length < before) removed.push(product[state.lang]);
    });
    state.activeDay = day;
    return finish(removed.length ? tf("vRemoved", { items: removed.join(", "), day: dayName }) : t("vNotFound"), voice);
  }

  if (recipe && !listMode && (wantsRecipe || (!wantsAdd && products.length <= 1))) {
    state.activeDay = day;
    const { missing } = recipeStatus(recipe, day);
    state.pending = missing.length ? { names: missing.map((ingredient) => ingredient.alts[0]), day } : null;
    const message = missing.length
      ? tf("vRecipe", { recipe: recipe[state.lang], missing: missing.map(spokenName).join(", ") })
      : tf("vRecipeDone", { recipe: recipe[state.lang] });
    state.aiMessage = message;
    if (voice) speak(message);
    saveState();
    renderAll();
    renderAi(recipe);
    return;
  }
  if (wantsRecipe && !recipe && !listMode) return finish(t("vNoRecipe"), voice);

  if (products.length) {
    const added = [];
    const existing = [];
    products.forEach(({ product, category }) => {
      if (hasProduct(day, product)) {
        existing.push(product[state.lang]);
      } else {
        state.items.push({ name: product[state.lang], category: category[state.lang], day, done: false });
        added.push(product[state.lang]);
      }
    });
    if (listMode) {
      leftoverPhrases(clean, products.rest).forEach((phrase) => {
        const name = capitalize(phrase);
        if (state.items.some((item) => item.day === day && normalize(item.name) === normalize(name))) return;
        state.items.push({ name, category: t("manualCategory"), day, done: false });
        added.push(name);
      });
    }
    state.activeDay = day;
    const parts = [];
    if (added.length) parts.push(tf("vAdded", { items: added.join(", "), day: dayName }));
    if (existing.length) parts.push(tf("vExists", { items: existing.join(", ") }));
    return finish(parts.join(" "), voice);
  }

  // Katalogda olmayan urunler: "nutella ekle" gibi
  if (wantsAdd || listMode) {
    const names = leftoverPhrases(clean, ` ${normalize(clean)} `).map(capitalize);
    if (names.length) {
      names.forEach((name) => addItem(name, t("manualCategory"), day, true));
      state.activeDay = day;
      return finish(tf("vAdded", { items: names.join(", "), day: dayName }), voice);
    }
  }
  finish(t("vNothing"), voice);
}

function startListening(button, mode) {
  const target = (message) => {
    if (mode === "list") {
      state.homeNote = message;
      renderHome();
    } else {
      state.aiMessage = message;
      renderAi();
    }
  };
  if (!SpeechRecognitionApi) return target(t("micUnsupported"));
  if (listening && recognition) {
    recognition.stop();
    return;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  recognition = new SpeechRecognitionApi();
  recognition.lang = t("voiceLang");
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  let finalText = "";
  recognition.onstart = () => {
    listening = true;
    button.classList.add("listening");
    if (mode === "list") homeNote.textContent = t("micListening");
    else aiInput.placeholder = t("micListening");
  };
  recognition.onresult = (event) => {
    let text = "";
    for (let i = 0; i < event.results.length; i += 1) text += event.results[i][0].transcript;
    finalText = text;
    if (mode === "list") {
      homeNote.textContent = text;
    } else {
      aiInput.value = text;
      updateComposerHeight();
    }
  };
  recognition.onerror = (event) => {
    target(["not-allowed", "service-not-allowed"].includes(event.error) ? t("micDenied") : t("micError"));
  };
  recognition.onend = () => {
    listening = false;
    button.classList.remove("listening");
    aiInput.placeholder = t("aiPlaceholder");
    if (finalText.trim()) {
      processCommand(finalText, true, mode === "list");
      if (mode !== "list") {
        aiInput.value = "";
        updateComposerHeight();
      }
    }
  };
  recognition.start();
}

const homeMic = $("#homeMic");
const homeNote = $("#homeNote");
micButton.addEventListener("click", () => startListening(micButton, "ai"));
homeMic.addEventListener("click", () => startListening(homeMic, "list"));

/* ============ KAMERA: LISTE FOTOGRAFI VE TARIF FOTOGRAFI ============ */
const scanFab = $("#scanFab");
const scanInput = $("#scanInput");
const recipeCam = $("#recipeCam");
const recipeScanInput = $("#recipeScanInput");
const scanBackdrop = $("#scanBackdrop");
const scanTitleEl = $("#scanTitle");
const scanStatus = $("#scanStatus");
const scanProgress = $("#scanProgress");
const scanResult = $("#scanResult");
const scanActions = $("#scanActions");
const scanUndo = $("#scanUndo");
const scanSuggest = $("#scanSuggest");
const scanSuggestTitle = $("#scanSuggestTitle");

// Yazi okuma (Tesseract.js) ilk kullanimda internetten yuklenir
const TESS = Object.assign(
  {
    script: "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js",
    worker: "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js",
    core: "https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1",
    lang: (code) => `https://cdn.jsdelivr.net/npm/@tesseract.js-data/${code}@1.0.0/4.0.0_best_int`,
  },
  window.TESS_OVERRIDE || {}
);
const ocrWorkers = {};
let ocrLogger = null;
let scanToken = 0;
let lastScanItems = [];

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error("script"));
    document.head.appendChild(script);
  });
}

async function getOcrWorker(code) {
  if (!window.Tesseract) await loadScript(TESS.script);
  if (!ocrWorkers[code]) {
    ocrWorkers[code] = await window.Tesseract.createWorker(code, 1, {
      workerPath: TESS.worker,
      corePath: TESS.core,
      langPath: TESS.lang(code),
      logger: (message) => ocrLogger && ocrLogger(message),
    });
  }
  return ocrWorkers[code];
}

async function loadBitmap(file) {
  try {
    return await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch (error) {
    return createImageBitmap(file);
  }
}

// Fotografta en buyuk parlak alani (kagit) bulur; arkadaki alakasiz yazilari disarida birakir
function findPaperBox(canvas) {
  const scale = 480 / Math.max(canvas.width, canvas.height);
  const w = Math.max(8, Math.round(canvas.width * scale));
  const h = Math.max(8, Math.round(canvas.height * scale));
  const small = document.createElement("canvas");
  small.width = w;
  small.height = h;
  const context = small.getContext("2d");
  context.drawImage(canvas, 0, 0, w, h);
  const data = context.getImageData(0, 0, w, h).data;
  const gray = new Uint8Array(w * h);
  const histogram = new Array(256).fill(0);
  for (let i = 0, p = 0; i < data.length; i += 4, p += 1) {
    const value = ((data[i] * 299 + data[i + 1] * 587 + data[i + 2] * 114) / 1000) | 0;
    gray[p] = value;
    histogram[value] += 1;
  }
  // Otsu esigi
  const total = w * h;
  let sumAll = 0;
  for (let i = 0; i < 256; i += 1) sumAll += i * histogram[i];
  let sumB = 0;
  let weightB = 0;
  let bestVariance = 0;
  let threshold = 128;
  for (let i = 0; i < 256; i += 1) {
    weightB += histogram[i];
    if (!weightB) continue;
    const weightF = total - weightB;
    if (!weightF) break;
    sumB += i * histogram[i];
    const meanB = sumB / weightB;
    const meanF = (sumAll - sumB) / weightF;
    const variance = weightB * weightF * (meanB - meanF) * (meanB - meanF);
    if (variance > bestVariance) {
      bestVariance = variance;
      threshold = i;
    }
  }
  // en buyuk parlak bilesen
  const seen = new Uint8Array(w * h);
  const stack = [];
  let bestBox = null;
  let bestSize = 0;
  for (let start = 0; start < w * h; start += 1) {
    if (seen[start] || gray[start] <= threshold) continue;
    let size = 0;
    let x0 = w;
    let y0 = h;
    let x1 = 0;
    let y1 = 0;
    stack.push(start);
    seen[start] = 1;
    while (stack.length) {
      const p = stack.pop();
      const x = p % w;
      const y = (p / w) | 0;
      size += 1;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
      if (x > 0 && !seen[p - 1] && gray[p - 1] > threshold) { seen[p - 1] = 1; stack.push(p - 1); }
      if (x < w - 1 && !seen[p + 1] && gray[p + 1] > threshold) { seen[p + 1] = 1; stack.push(p + 1); }
      if (y > 0 && !seen[p - w] && gray[p - w] > threshold) { seen[p - w] = 1; stack.push(p - w); }
      if (y < h - 1 && !seen[p + w] && gray[p + w] > threshold) { seen[p + w] = 1; stack.push(p + w); }
    }
    if (size > bestSize) {
      bestSize = size;
      bestBox = [x0, y0, x1, y1];
    }
  }
  if (!bestBox) return null;
  const boxFraction = ((bestBox[2] - bestBox[0] + 1) * (bestBox[3] - bestBox[1] + 1)) / total;
  if (bestSize / total < 0.12 || boxFraction > 0.93) return null; // kagit bulunamadi ya da zaten tam kadraj
  const marginX = 0.03 * w;
  const marginY = 0.03 * h;
  const left = Math.max(0, bestBox[0] - marginX);
  const top = Math.max(0, bestBox[1] - marginY);
  const right = Math.min(w, bestBox[2] + marginX);
  const bottom = Math.min(h, bestBox[3] + marginY);
  return { x: left / w, y: top / h, w: (right - left) / w, h: (bottom - top) / h };
}

// Golge ve isik farkina dayanikli yerel esikleme (siyah yazi, beyaz zemin)
function binarize(canvas) {
  const { width: w, height: h } = canvas;
  const context = canvas.getContext("2d");
  const image = context.getImageData(0, 0, w, h);
  const data = image.data;
  const gray = new Uint8ClampedArray(w * h);
  for (let i = 0, p = 0; i < data.length; i += 4, p += 1) gray[p] = (data[i] * 299 + data[i + 1] * 587 + data[i + 2] * 114) / 1000;
  const integral = new Float64Array((w + 1) * (h + 1));
  for (let y = 1; y <= h; y += 1) {
    let rowSum = 0;
    for (let x = 1; x <= w; x += 1) {
      rowSum += gray[(y - 1) * w + (x - 1)];
      integral[y * (w + 1) + x] = integral[(y - 1) * (w + 1) + x] + rowSum;
    }
  }
  const radius = Math.max(15, Math.round(w / 16));
  for (let y = 0; y < h; y += 1) {
    const y0 = Math.max(0, y - radius);
    const y1 = Math.min(h - 1, y + radius);
    for (let x = 0; x < w; x += 1) {
      const x0 = Math.max(0, x - radius);
      const x1 = Math.min(w - 1, x + radius);
      const area = (x1 - x0 + 1) * (y1 - y0 + 1);
      const sum = integral[(y1 + 1) * (w + 1) + (x1 + 1)] - integral[y0 * (w + 1) + (x1 + 1)] - integral[(y1 + 1) * (w + 1) + x0] + integral[y0 * (w + 1) + x0];
      const value = gray[y * w + x] < (sum / area) * 0.86 ? 0 : 255;
      const offset = (y * w + x) * 4;
      data[offset] = value;
      data[offset + 1] = value;
      data[offset + 2] = value;
      data[offset + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
}

// Yazi satirlari en duz hale gelen aciyi (derece) bulur
function estimateSkew(canvas) {
  const scale = 500 / Math.max(canvas.width, canvas.height);
  const small = document.createElement("canvas");
  small.width = Math.max(8, Math.round(canvas.width * scale));
  small.height = Math.max(8, Math.round(canvas.height * scale));
  small.getContext("2d").drawImage(canvas, 0, 0, small.width, small.height);
  binarize(small);
  const { data } = small.getContext("2d").getImageData(0, 0, small.width, small.height);
  const xs = [];
  const ys = [];
  for (let y = 0; y < small.height; y += 1) {
    for (let x = 0; x < small.width; x += 1) {
      if (data[(y * small.width + x) * 4] === 0) {
        xs.push(x);
        ys.push(y);
      }
    }
  }
  if (xs.length < 50) return 0;
  const bins = new Float64Array(small.width + small.height + 8);
  let bestAngle = 0;
  let bestScore = -1;
  for (let degrees = -12; degrees <= 12; degrees += 0.5) {
    const radians = (degrees * Math.PI) / 180;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    bins.fill(0);
    for (let i = 0; i < xs.length; i += 1) bins[Math.round(ys[i] * cos - xs[i] * sin + small.width)] += 1;
    let score = 0;
    for (let i = 0; i < bins.length; i += 1) score += bins[i] * bins[i];
    if (score > bestScore) {
      bestScore = score;
      bestAngle = degrees;
    }
  }
  return bestAngle;
}

function rotateCanvas(canvas, degrees) {
  const pad = Math.round(0.12 * Math.max(canvas.width, canvas.height));
  const out = document.createElement("canvas");
  out.width = canvas.width + pad * 2;
  out.height = canvas.height + pad * 2;
  const context = out.getContext("2d");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, out.width, out.height);
  context.translate(out.width / 2, out.height / 2);
  context.rotate((-degrees * Math.PI) / 180);
  context.drawImage(canvas, -canvas.width / 2, -canvas.height / 2);
  return out;
}

async function prepareImage(file, binary = true) {
  const bitmap = await loadBitmap(file);
  const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
  let canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  if (bitmap.close) bitmap.close();
  const box = findPaperBox(canvas);
  if (box) {
    const crop = document.createElement("canvas");
    crop.width = Math.max(1, Math.round(box.w * canvas.width));
    crop.height = Math.max(1, Math.round(box.h * canvas.height));
    crop.getContext("2d").drawImage(canvas, box.x * canvas.width, box.y * canvas.height, crop.width, crop.height, 0, 0, crop.width, crop.height);
    canvas = crop;
  }
  const skew = estimateSkew(canvas);
  if (Math.abs(skew) >= 1) canvas = rotateCanvas(canvas, skew);
  if (binary) {
    binarize(canvas);
  } else {
    const context = canvas.getContext("2d");
    const copy = document.createElement("canvas");
    copy.width = canvas.width;
    copy.height = canvas.height;
    const copyContext = copy.getContext("2d");
    copyContext.filter = "grayscale(1) contrast(1.35)";
    copyContext.drawImage(canvas, 0, 0);
    context.drawImage(copy, 0, 0);
  }
  return canvas;
}

function setScan(status, progress) {
  scanStatus.textContent = status;
  scanProgress.style.width = `${Math.round(progress * 100)}%`;
}

function openScan(title) {
  scanTitleEl.textContent = title;
  scanResult.innerHTML = "";
  scanSuggest.innerHTML = "";
  scanSuggestTitle.classList.add("hidden");
  scanActions.classList.add("hidden");
  setScan(t("scanLoading"), 0);
  ocrLogger = (message) => {
    if (typeof message.progress !== "number") return;
    setScan(/recogniz/.test(message.status) ? t("scanReading") : t("scanLoading"), message.progress);
  };
  scanBackdrop.classList.remove("hidden");
  document.body.classList.add("no-scroll");
}

function closeScan() {
  scanToken += 1;
  scanBackdrop.classList.add("hidden");
  document.body.classList.remove("no-scroll");
}

// Fotograftaki satirlari ve okuma guvenlerini dondurur
async function readLines(file) {
  const worker = await getOcrWorker(state.lang === "en" ? "eng" : "tur");
  await worker.setParameters({ tessedit_pageseg_mode: "6", preserve_interword_spaces: "1" });
  for (const binary of [true, false]) {
    const canvas = await prepareImage(file, binary);
    const { data } = await worker.recognize(canvas);
    const lines = (data.lines && data.lines.length
      ? data.lines.map((line) => ({ text: line.text, confidence: line.confidence }))
      : (data.text || "").split(/\r?\n/).map((text) => ({ text, confidence: 60 }))
    )
      .map((line) => ({ text: line.text.replace(/\s+/g, " ").trim(), confidence: line.confidence }))
      .filter((line) => line.text);
    if (lines.some((line) => (line.text.match(/\p{L}/gu) || []).length >= 3)) return lines;
  }
  return [];
}

// "2 kg domates", "3 yumurta", "Sut 2" gibi satirlari ayirir
function parseListLine(raw) {
  let line = raw.replace(/^[\s\-–—•*·|\\\[\]()☐□✓✔☑]+/, "").replace(/^\d+[.)]\s+/, "").replace(/[\s|]+$/, "").trim();
  let qty = null;
  let unit = "";
  let match = line.match(/^(\d+(?:[.,]\d+)?)\s*(kg|kilo|adet|tane|x)?\s+(\S.*)$/i);
  if (match) {
    qty = match[1];
    unit = match[2] || "";
    line = match[3];
  } else if ((match = line.match(/^(.*\S)\s+(\d+(?:[.,]\d+)?)\s*(kg|kilo|adet|tane|x)?$/i))) {
    line = match[1];
    qty = match[2];
    unit = match[3] || "";
  }
  line = line.replace(/[.,;:!?]+$/, "").trim();
  const value = qty ? parseFloat(String(qty).replace(",", ".")) : null;
  return { name: line, qty: value > 0 && value <= 99 ? value : null, unit: /^(kg|kilo)$/i.test(unit) ? "kg" : "adet", explicit: Boolean(unit) };
}

function looksLikeWord(line) {
  const letters = (line.match(/[a-zçğıöşüâîû]/gi) || []).length;
  return letters >= 3 && letters / line.length >= 0.6 && line.length <= 40 && !/^(alisveris|market|shopping|grocery|liste|list)/.test(normalize(line));
}

const cleanOcrText = (text) => text.replace(/[^\p{L}\p{N}\s.,-]/gu, " ").replace(/\s+/g, " ").trim();

function isCleanName(name) {
  const words = name.split(" ");
  const letters = (name.match(/\p{L}/gu) || []).length;
  return words.length <= 3 && words.every((word) => /^\p{L}{3,}$/u.test(word.replace(/[.,-]+$/, ""))) && letters / name.length >= 0.9;
}

// Katalogdaki urunler otomatik eklenir; emin olunan ama katalogda olmayan satirlar "oneri" olur
function importLines(lines) {
  const added = [];
  const suggestions = [];
  lines.forEach(({ text, confidence }) => {
    const { name, qty, unit, explicit } = parseListLine(cleanOcrText(text));
    if (!name || name.split(" ").length > 5) return;
    const words = name.split(" ").length;
    const found = findProducts(name).filter(({ product }) => {
      const shortest = Math.min(normalize(product.tr).length, normalize(product.en).length);
      return !(shortest <= 3 && words > 2) && !(shortest <= 4 && confidence < 50);
    });
    if (found.length) {
      if (confidence < 12) return;
      found.forEach(({ product, category }) => {
        if (hasProduct(state.activeDay, product) || added.some((item) => normalize(item.name) === normalize(product[state.lang]))) return;
        const item = { name: product[state.lang], category: category[state.lang], day: state.activeDay, done: false };
        if (qty && found.length === 1 && (explicit || confidence >= 75)) {
          item.qty = qty;
          item.unit = unit;
        }
        state.items.push(item);
        added.push(item);
      });
    } else if (confidence >= 70 && isCleanName(name) && !/^(alisveris|market|shopping|grocery|liste|list)/.test(normalize(name))) {
      const label = capitalize(name);
      const exists = state.items.some((item) => item.day === state.activeDay && normalize(item.name) === normalize(label));
      if (!exists && !suggestions.some((item) => normalize(item.name) === normalize(label))) suggestions.push({ name: label, qty, unit });
    }
  });
  saveState();
  return { added, suggestions };
}

function showSuggestions(suggestions) {
  scanSuggest.innerHTML = "";
  scanSuggestTitle.classList.toggle("hidden", !suggestions.length);
  scanSuggestTitle.textContent = t("scanSuggestTitle");
  suggestions.forEach((suggestion) => {
    const chip = makeElement("button", "", `+ ${suggestion.name}`);
    chip.type = "button";
    chip.addEventListener("click", () => {
      const item = { name: suggestion.name, category: t("manualCategory"), day: state.activeDay, done: false };
      if (suggestion.qty) {
        item.qty = suggestion.qty;
        item.unit = suggestion.unit;
      }
      state.items.push(item);
      lastScanItems.push(item);
      saveState();
      scanResult.appendChild(makeElement("li", "", displayName(item)));
      chip.remove();
      scanUndo.classList.remove("hidden");
      scanSuggestTitle.classList.toggle("hidden", !scanSuggest.children.length);
      renderAll();
    });
    scanSuggest.appendChild(chip);
  });
}

async function scanList(file) {
  scanToken += 1;
  const token = scanToken;
  openScan(t("scanTitle"));
  try {
    const lines = await readLines(file);
    if (token !== scanToken) return;
    const { added, suggestions } = importLines(lines);
    lastScanItems = added;
    scanActions.classList.remove("hidden");
    scanUndo.classList.toggle("hidden", !added.length);
    if (!added.length && !suggestions.length) return setScan(t("scanNothing"), 1);
    setScan(added.length ? tf("scanAdded", { n: added.length, day: activeDayName() }) : t("scanNoMatch"), 1);
    added.forEach((item) => scanResult.appendChild(makeElement("li", "", displayName(item))));
    showSuggestions(suggestions);
    renderAll();
  } catch (error) {
    if (token !== scanToken) return;
    setScan(t("scanFail"), 0);
    scanActions.classList.remove("hidden");
    scanUndo.classList.add("hidden");
  }
}

async function scanRecipe(file) {
  scanToken += 1;
  const token = scanToken;
  openScan(t("recipeScanTitle"));
  try {
    const lines = await readLines(file);
    if (token !== scanToken) return;
    const text = normalize(lines.filter((line) => line.confidence >= 50).map((line) => line.text).join(" "));
    const recipe = recipes.find((item) => item.keywords.some((keyword) => text.includes(normalize(keyword))));
    closeScan();
    state.aiMessage = recipe ? tf("recipeScanFound", { recipe: recipe[state.lang] }) : t("recipeScanNone");
    if (state.view !== "ai") goTo("ai");
    else renderAll();
    if (recipe) renderAi(recipe);
  } catch (error) {
    if (token !== scanToken) return;
    setScan(t("scanFail"), 0);
    scanActions.classList.remove("hidden");
    scanUndo.classList.add("hidden");
  }
}

// scanInput = kamera (capture), recipeScanInput = galeri
const pickBackdrop = $("#pickBackdrop");
let pickTarget = "list";
const openPick = (target) => {
  pickTarget = target;
  pickBackdrop.classList.remove("hidden");
};
const closePick = () => pickBackdrop.classList.add("hidden");
scanFab.addEventListener("click", () => openPick("list"));
recipeCam.addEventListener("click", () => openPick("recipe"));
$("#pickCamera").addEventListener("click", () => {
  closePick();
  scanInput.click();
});
$("#pickGallery").addEventListener("click", () => {
  closePick();
  recipeScanInput.click();
});
$("#pickClose").addEventListener("click", closePick);
pickBackdrop.addEventListener("click", (event) => {
  if (event.target === pickBackdrop) closePick();
});
[scanInput, recipeScanInput].forEach((input) =>
  input.addEventListener("change", () => {
    const file = input.files[0];
    input.value = "";
    if (!file) return;
    if (pickTarget === "recipe") scanRecipe(file);
    else scanList(file);
  })
);
$("#scanClose").addEventListener("click", closeScan);
$("#scanDone").addEventListener("click", closeScan);
scanBackdrop.addEventListener("click", (event) => {
  if (event.target === scanBackdrop) closeScan();
});
scanUndo.addEventListener("click", () => {
  state.items = state.items.filter((item) => !lastScanItems.includes(item));
  lastScanItems = [];
  saveState();
  closeScan();
  renderAll();
});

/* ============ OLAYLAR ============ */
languageSwitches.forEach((switcher) => {
  switcher.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    state.lang = button.dataset.lang;
    saveState();
    renderAll();
  });
});

nameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.name = nameInput.value.trim();
  saveState();
  showApp();
});

// Alt menu ve "Tümünü gör" gibi yonlendirme dugmeleri
appScreen.addEventListener("click", (event) => {
  const target = event.target.closest("[data-go]");
  if (!target) return;
  goTo(target.dataset.go);
});

backButton.addEventListener("click", () => {
  state.categoryOpen = false;
  renderAll();
  window.scrollTo(0, 0);
});

addForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addItem(itemInput.value);
  itemInput.value = "";
});

aiForm.addEventListener("submit", (event) => {
  event.preventDefault();
  processCommand(aiInput.value, false);
  aiInput.value = "";
  updateComposerHeight();
  aiInput.blur();
});

// Enter gonderir, Shift+Enter yeni satir ekler
aiInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    aiForm.requestSubmit();
  }
});

aiInput.addEventListener("input", updateComposerHeight);

resetButton.addEventListener("click", () => {
  state.items = state.items.filter((item) => item.day !== state.activeDay);
  saveState();
  renderAll();
});

settingsButtons.forEach((button) => button.addEventListener("click", openSettings));
settingsClose.addEventListener("click", closeSettings);
settingsBackdrop.addEventListener("click", (event) => {
  if (event.target === settingsBackdrop) closeSettings();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !settingsBackdrop.classList.contains("hidden")) closeSettings();
});
modeSwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-mode-option]");
  if (button) setMode(button.dataset.modeOption);
});

/* ============ BASLAT ============ */
buildSwatches();
applyTheme();
applyTranslations();

if (state.name) {
  showApp();
} else {
  nameInput.focus();
}
