// ملف بيانات معرض الأطباق المميزة (Signature Dishes Gallery)
// يحتوي على مصفوفة dishesData المنظمة لتسهيل التصفية وإضافة أطباق جديدة مستقبلاً
// تم ربط جميع صور الأطباق المرفقة مع عناوين ثنائية اللغة ووصف شهي وتصنيف مطبخي دقيق

// التصنيفات الأربعة للمأكولات بالإضافة إلى خيار عرض الكل
export const dishCategories = [
  { id: 'all', label: { ar: 'الكل', en: 'All' } },
  { id: 'international', label: { ar: 'عالمي', en: 'International' } },
  { id: 'italian', label: { ar: 'إيطالي', en: 'Italian' } },
  { id: 'oriental', label: { ar: 'شرقي', en: 'Oriental' } },
  { id: 'western', label: { ar: 'غربي', en: 'Western' } },
];

// مصفوفة بيانات الأطباق المميزة للشيف عمرو أحمد مراد (٢٠ طبقاً باستخدام جميع الصور المرفقة)
export const dishesData = [
  {
    id: 'lobster-caviar-gold',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.07.36 AM.jpeg`,
    category: 'international',
    title: {
      ar: 'لوبستر مطهو بالزبدة مع الكافيار وأوراق الذهب',
      en: 'Butter-Poached Lobster with Caviar & Gold Leaf',
    },
    description: {
      ar: 'ذيل لوبستر بحري فاخر مطهو ببطء في الزبدة المتبلة، مزين بالكافيار وأوراق الذهب الصالحة للأكل مع صلصة الحمضيات الدافئة والليمون المشوي.',
      en: 'Succulent butter-poached lobster tail crowned with Oscietra caviar, edible gold leaf, coral tuile, and charred citrus reduction.',
    },
  },
  {
    id: 'octopus-coral-tuile',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.07.31 AM.jpeg`,
    category: 'international',
    title: {
      ar: 'أخطبوط مشوي فاخر مع رقاقة التويل المقرمشة',
      en: 'Haute Cuisine Grilled Octopus & Coral Tuile',
    },
    description: {
      ar: 'ذراع أخطبوط طرية مشوية على اللهب، تقدم فوق كريمة ناعمة مع زيت الأعشاب، أعشاب البحر، ورقاقة تويل ذهبية مقرمشة.',
      en: 'Flame-charred tender octopus tentacle plated over silky cauliflower purée with herb oil, sea samphire, and crisp golden tuile.',
    },
  },
  {
    id: 'truffle-tagliatelle-porcini',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.09.47 AM.jpeg`,
    category: 'italian',
    title: {
      ar: 'تاجلياتيلي الكمأة السوداء والفطر البري',
      en: 'Black Truffle & Wild Porcini Tagliatelle',
    },
    description: {
      ar: 'شرائط تاجلياتيلي إيطالية طازجة مغمورة بصلصة الكريمة الغنية، تعلوها شرائح الكمأة السوداء الفاخرة والفطر البري المحمص.',
      en: 'Fresh artisanal tagliatelle folded in velvety cream emulsion, crowned with shaved black winter truffle and roasted wild mushrooms.',
    },
  },
  {
    id: 'oriental-spiced-lamb-rack',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.06.21 AM.jpeg`,
    category: 'oriental',
    title: {
      ar: 'ريش ضأن مشوية بالتوابل الشرقية والأعشاب',
      en: 'Spiced Lamb Rack with Aromatic Herb Jus',
    },
    description: {
      ar: 'ريش ضأن منتقاة متبلة بتوليفة بهارات شرقية فاخرة وإكليل الجبل، مشوية باحتراف مع صلصة اللحم المركزة وزيت الأعشاب.',
      en: 'French-trimmed rack of lamb crusted with aromatic Oriental spices and rosemary, served with rich jus and herb-infused oil.',
    },
  },
  {
    id: 'burrata-sourdough-pizza',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.10.46 AM.jpeg`,
    category: 'italian',
    title: {
      ar: 'بيتزا العجين المخمر بجبنة البوراتا الطازجة',
      en: 'Sourdough Pizza con Burrata Fresca',
    },
    description: {
      ar: 'عجينة مخمرة مخبوزة على الحجر بصلصة طماطم سان مارزانو، تتوسطها كرة بوراتا إيطالية كريمية طازجة وأوراق الريحان وزيت الزيتون البكر.',
      en: 'Blistered artisan sourdough crust topped with San Marzano tomato sauce, whole creamy burrata, fresh basil, and extra-virgin olive oil.',
    },
  },
  {
    id: 'duck-breast-saffron-bearnaise',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.06.10 AM.jpeg`,
    category: 'western',
    title: {
      ar: 'شرائح لحم متبلة بصلصة الزعفران والكلاسيك البيرنيز',
      en: 'Crusted Seared Medallions & Saffron Béarnaise',
    },
    description: {
      ar: 'شرائح محمرة بقشرة الفلفل والتوابل العطرية مع قلب طري مثالي، تقدم مع صلصة البيرنيز الذهبية بالزعفران وباستا جانبية.',
      en: 'Peppercorn-crusted seared tender medallions sliced medium-rare, draped in rich saffron béarnaise sauce with artisan side pasta.',
    },
  },
  {
    id: 'mediterranean-octopus-saffron',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.07.16 AM.jpeg`,
    category: 'international',
    title: {
      ar: 'أخطبوط مشوي على الطريقة المتوسطية بصلصة الزعفران',
      en: 'Mediterranean Charred Octopus & Saffron Aioli',
    },
    description: {
      ar: 'أخطبوط البحر المتوسط المشوي مع بطاطس صغيرة محمرة، طماطم كرزية مشوية، وقاعدة غنية من أيولي الزعفران وملح البحر.',
      en: 'Grilled coastal octopus served with roasted baby potatoes, blistered cherry tomatoes, taragon, and vibrant saffron aioli.',
    },
  },
  {
    id: 'levantine-burrata-pomegranate-crostini',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.17.03 AM.jpeg`,
    category: 'oriental',
    title: {
      ar: 'توست مقرمش باللبنة الكريمية والرمان والزعتر',
      en: 'Artisan Crostini with Creamy Cheese, Pomegranate & Spices',
    },
    description: {
      ar: 'خبز محمص بالزيت الذهبي تعلوه جبنة كريمية غنية مع طماطم كرزية مشوية، حبات الرمان اللامعة، الزعتر البري، وزيت الزيتون المتبل.',
      en: 'Charred artisan sourdough topped with whipped cheese, roasted cherry tomatoes, jewel-like pomegranate seeds, herbs, and spiced olive oil.',
    },
  },
  {
    id: 'fine-dining-mushroom-tagliolini',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.09.00 AM.jpeg`,
    category: 'international',
    title: {
      ar: 'تاجليوليني الفطر الفاخر مع رقاقة البارميزان',
      en: 'Truffle Mushroom Tagliolini & Parmesan Tuile',
    },
    description: {
      ar: 'باستا ملفوفة بعناية فندقية مع الفطر المحمص، رقاقة بارميزان مقرمشة، لمسة ثوم أسود ممسوحة على الطبق، وقطرات زيت الريحان.',
      en: 'Elegantly coiled tagliolini with sautéed wild mushrooms, crisp parmesan lace tuile, black garlic brushstroke, and micro herbs.',
    },
  },
  {
    id: 'spiced-golden-veloute-soup',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.08.08 AM.jpeg`,
    category: 'oriental',
    title: {
      ar: 'شوربة العدس واليقطين الذهبية بالتوابل الشرقية',
      en: 'Spiced Golden Lentil & Roasted Pumpkin Velouté',
    },
    description: {
      ar: 'حساء مخملي دافئ محضر من اليقطين المحمص والعدس الأصفر بالتوابل الشرقية العطرية، مزين بالكريمة ومكعبات الخبز المحمص.',
      en: 'Velvety slow-simmered golden soup infused with warm Oriental spices, swirled with fresh cream, crispy croutons, and herbs.',
    },
  },
  {
    id: 'wood-fired-margherita-pizza',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.10.42 AM.jpeg`,
    category: 'italian',
    title: {
      ar: 'بيتزا مارغريتا نابوليتانا في فرن الحطب',
      en: 'Wood-Fired Neapolitan Margherita',
    },
    description: {
      ar: 'البيتزا الإيطالية الكلاسيكية المخبوزة أمام لهب فرن الحطب بصلصة الطماطم الطبيعية، جبن الموزاريلا الطازج، وأوراق الريحان العطرية.',
      en: 'Authentic Neapolitan pizza baked over open wood fire with crushed plum tomatoes, fior di latte mozzarella, and sweet basil leaves.',
    },
  },
  {
    id: 'provencal-ratatouille-tian',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.15.30 AM.jpeg`,
    category: 'western',
    title: {
      ar: 'راتاتوي بروفنسال على الطريقة الفرنسية الكلاسيكية',
      en: 'Provençal Ratatouille Tian & Roasted Coulis',
    },
    description: {
      ar: 'طبقات دقيقة من الكوسة الخضراء والصفراء والباذنجان والطماطم المشوية بالزعتر البري، تقدم في برج أنيق مع صلصة الطماطم المحمصة.',
      en: 'Sculpted tower of thinly sliced zucchini, yellow squash, eggplant, and vine tomatoes roasted with fresh thyme and savory tomato coulis.',
    },
  },
  {
    id: 'fettuccine-alfredo-parmesan',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.08.45 AM.jpeg`,
    category: 'italian',
    title: {
      ar: 'فيتوتشيني ألفريدو المصنوعة يدوياً مع البارميزان',
      en: 'Artisanal Fettuccine Alfredo & Aged Parmesan',
    },
    description: {
      ar: 'فيتوتشيني طازجة غنية بصلصة الزبدة والبارميجانو ريجيانو المعتق، تقدم ساخنة مع رشات الجبن المبشور الطازج والبقدونس.',
      en: 'Silky homemade fettuccine tossed in emulsified butter and aged Parmigiano-Reggiano, finished with freshly grated cheese and parsley.',
    },
  },
  {
    id: 'mushroom-ravioli-sage-butter',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.09.12 AM.jpeg`,
    category: 'italian',
    title: {
      ar: 'رافيولي الفطر المحضّر يدوياً بزبدة المريمية',
      en: 'Handmade Mushroom Ravioli in Golden Sage Butter',
    },
    description: {
      ar: 'عجينة رافيولي محشوة بخلطة الأجبان والأعشاب، تغمرها زبدة ذهبية منكهة وشرائح فطر مشوح مع جبن البارميزان المبشور.',
      en: 'Delicate hand-crimped ravioli parcels bathed in golden herb butter, sautéed crimini mushrooms, and freshly grated parmesan.',
    },
  },
  {
    id: 'roasted-potatoes-whipped-cream',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.05.38 AM.jpeg`,
    category: 'western',
    title: {
      ar: 'بطاطس مشوية مكرملة مع كريمة الأعشاب المخفوقة',
      en: 'Caramelized Herb-Roasted Potatoes & Whipped Cream',
    },
    description: {
      ar: 'بطاطس صغيرة محمرة بالكراميل المالح والزعتر تقدم بجانب كريمة مخفوقة متبلة وصلصة البصل المكرمل في تقديم احتفالي فاخر.',
      en: 'Glazed roasted baby potatoes and caramelized shallots paired with airy spiced whipped cream and rich reduction.',
    },
  },
  {
    id: 'lasagna-alla-bolognese',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.11.34 AM.jpeg`,
    category: 'italian',
    title: {
      ar: 'لازانيا بولونيز الكلاسيكية بصلصة البشاميل',
      en: 'Classic Lasagna alla Bolognese',
    },
    description: {
      ar: 'طبقات متناغمة من شرائح الباستا وصلصة اللحم البولونيز المطهوة ببطء مع البشاميل الكريمي والجبن الذهبي المحمر في الفرن.',
      en: 'Golden oven-baked layers of slow-simmered beef ragù, velvety béchamel, handmade pasta sheets, and bubbling mozzarella.',
    },
  },
  {
    id: 'ricotta-spinach-cannelloni',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.12.45 AM.jpeg`,
    category: 'italian',
    title: {
      ar: 'كانيلوني الريكوتا والسبانخ بصلصة الطماطم',
      en: 'Ricotta & Spinach Cannelloni al Pomodoro',
    },
    description: {
      ar: 'أسطوانات باستا محشوة بجبن الريكوتا الطازج والسبانخ المتبلة، مخبوزة في صلصة الطماطم الإيطالية ومزينة بالريحان والبارميزان.',
      en: 'Tender pasta tubes filled with creamy ricotta and sautéed spinach, baked in rich tomato basil sauce and topped with parmesan.',
    },
  },
  {
    id: 'pizza-bianca-wild-mushrooms',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.11.06 AM.jpeg`,
    category: 'italian',
    title: {
      ar: 'بيتزا بيانكا بالفطر البري والزعتر الأخضر',
      en: 'Pizza Bianca ai Funghi & Fresh Thyme',
    },
    description: {
      ar: 'بيتزا إيطالية بيضاء بقاعدة الكريمة وجبن الموزاريلا الذائب، مزينة بشرائح الفطر البري والزعتر الطازج والفلفل الأسود المجروش.',
      en: 'Artisan white pizza layered with creamy mozzarella, roasted woodland mushrooms, thyme sprigs, and cracked black pepper.',
    },
  },
  {
    id: 'rosemary-tomato-focaccia',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.16.38 AM.jpeg`,
    category: 'italian',
    title: {
      ar: 'خبز الفوكاشيا بالروزماري والطماطم الكرزية',
      en: 'Rosemary & Roasted Cherry Tomato Focaccia',
    },
    description: {
      ar: 'خبز فوكاشيا إيطالي هوائي ذهبي القشرة بزيت الزيتون البكر، مرصع بالطماطم الكرزية المشوية وأغصان إكليل الجبل والثوم المشوي.',
      en: 'Golden olive-oil artisanal focaccia dimpled with blistered cherry tomatoes, fresh rosemary needles, and sweet roasted garlic.',
    },
  },
  {
    id: 'heirloom-tomato-bruschetta',
    image: `${import.meta.env.BASE_URL}images/WhatsApp Image 2026-12-08 at 10.16.45 AM.jpeg`,
    category: 'italian',
    title: {
      ar: 'بروسكيتا الطماطم الطازجة والريحان والبلسمك',
      en: 'Heirloom Tomato & Basil Bruschetta',
    },
    description: {
      ar: 'شرائح خبز محمص مقرمش مغطاة بمكعبات الطماطم الناضجة والريحان المفروم ورذاذ خل البلسمك المعتق وزيت الزيتون.',
      en: 'Toasted country bread rubbed with garlic and crowned with vine-ripened tomato concassé, sweet basil ribbons, and aged balsamic.',
    },
  },
];
