import { useEffect, useRef, useState } from 'react';
import logo from './assets/logo.png';


const TRANSLATIONS = {
    ar: {
        dir: 'rtl',
        font: "'Cairo', sans-serif",
        nav: { fleet: 'الأسطول', services: 'الخدمات', reviews: 'الآراء', contact: 'اتصل بنا', bookNow: '📲 احجز الآن' },
        hero: {
            badge: '⭐⭐⭐⭐⭐ &nbsp;وكالة تأجير سيارات VIP · طنجة، المغرب',
            title1: 'استأجر ببساطة.',
            title2: 'عِش تجربة VIP.',
            desc: 'رينج روفر، أودي، فولكس فاجن والمزيد — أفضل السيارات في طنجة، نقوم بتوصيلها وتسليمها إليك مباشرة بسلاسة وبلا تعقيدات.',
            ctaBook: '📲 احجز الآن عبر واتساب',
            ctaFleet: 'عرض أسطولنا ←',
            stat1: 'سيارة متوفرة',
            stat2: 'خدمة 24/7',
            stat3: 'تقييم 5.0',
            stat4: 'توصيل للمطار',
            promoBadge: 'عروض حصرية 🔥',
            available: 'متوفر:',
            fuel: 'الوقود:',
            diesel: 'ديزل',
            petrol: 'بنزين'
        },

        promo: {
            banner: '🎁 عرض خاص: انقر لرؤية العروض ({cars}) للإيجار بخصومات تصل إلى 50%!',
            modalTitle: 'سيارات العرض الترويجي',
            modalDesc: 'تستفيد هذه السيارات من خصم خاص يصل إلى 50% عند استئجارها لمدة تزيد عن 5 أيام. اغتنم الفرصة الآن!',
            badge: '🎁 عرض خاص',
            ribbon: 'سيارة يشملها العرض الترويجي! انقر للحجز المخفض.',
        },
        fleet: {
            title: 'أسطولنا',
            subtitle1: 'اختر سيارتك ',
            subtitle2: 'المثالية',
            desc: 'تشكيلة واسعة من أكثر من 50 سيارة متوفرة من علامات متميزة كـ (أودي، رينج روفر، سيات، بيجو، داسيا والمزيد)، مجهزة لضمان الراحة التامة على شوارع طنجة.',
            priceFrom: 'ابتداءً من',
            perDay: 'درهم / يوم',
            book: '📲 احجز السيارة',
            photos: '📷 صور',
            stock: 'متوفر',
            outOfStock: 'نفدت الكمية',
            beforeDiscount: 'درهم / يوم (قبل الخصم)',
            available: 'متوفر:',
            fuelDiesel: 'ديزل',
            fuelPetrol: 'بنزين'
        },

        whyUs: {
            title: 'لماذا نحن؟',
            subtitle1: 'تجربة VIP',
            subtitle2: 'بحق وبدون أي تنازلات',
            desc: 'في نور كوتشيس، نحن لا نؤجر لك سيارة فقط، بل نصنع لك ذكريات لا تُنسى. يتم تنظيف وصيانة وتجهيز كل سيارة في أسطولنا الضخم بعناية فائقة قبل تسليمها إلى عملائنا الكرام.',
            cta: 'تواصل معنا 📞',
            cars: 'سيارة متاحة',
            clients: 'عميل سعيد',
            support: 'دعم العملاء',
            rating: 'التقييم العام'
        },
        services: { title: 'خدماتنا', subtitle1: 'خدمة ', subtitle2: 'استثنائية' },
        process: { title: 'كيف تعمل؟', subtitle1: 'عملية بسيطة في ', subtitle2: '3 خطوات' },
        faq: { title: 'الأسئلة الشائعة', subtitle1: 'لديك سؤال؟ ', subtitle2: 'إليك الإجابات' },
        footer: {
            about: 'وكالة نور كوتشيس الرائدة في تأجير السيارات الفاخرة والاقتصادية في طنجة. نلتزم بتقديم أفضل تجربة لعملائنا منذ عام 2015.',
            quickLinks: 'روابط سريعة',
            contact: 'معلومات الاتصال',
            rights: 'جميع الحقوق محفوظة'
        },
        cta: {
            title1: 'هل أنت جاهز لتجربة ',
            title2: 'سيارتك',
            title3: '؟',
            desc: 'احجز من خلال الواتساب بضغطة زر. نضمن لك السرعة في الاستجابة والتوصيل المجاني داخل طنجة.',
        },
        contact: {
            title: 'مقرنا',
            subtitle: 'وكالتنا في طنجة',
            address: '📍 طنجة، الجيراري 1'

        },
        booking: {
            title: 'حجز سيارة',
            name: 'الاسم الكامل',
            namePlh: 'مثلاً: محمد العربي',
            phone: 'رقم الهاتف (واتساب)',
            phonePlh: 'مثلاً: 0612345678',
            days: 'عدد أيام الإيجار',
            total: 'المبلغ الإجمالي التقريبي',
            submit: 'إرسال الطلب عبر واتساب 🚀',
            error: 'يرجى ملء جميع الخانات',
            whatsapp: "مرحباً نور كوتشيس!\n\nأود حجز سيارة: {car}\nالاسم الكامل: {name}\nرقم الهاتف: {phone}\nمدة الإيجار: {days} يوم\nالمبلغ الإجمالي: {price} درهم\n\nبانتظار تأكيدكم.",
            generic: 'طلب حجز عام (تواصل معي)'
        }
    },

    fr: {
        dir: 'ltr',
        font: "'Inter', sans-serif",
        nav: { fleet: 'Flotte', services: 'Services', reviews: 'Avis', contact: 'Contact', bookNow: '📲 Réserver' },
        hero: {
            badge: '⭐⭐⭐⭐⭐ &nbsp;Location de voitures VIP · Tanger, Maroc',
            title1: 'Louez simplement.',
            title2: 'Vivez l\'expérience VIP.',
            desc: 'Range Rover, Audi, VW et plus — Les meilleures voitures à Tanger, livrées directement chez vous sans complications.',
            ctaBook: '📲 Réserver via WhatsApp',
            ctaFleet: 'Voir notre flotte ←',
            stat1: 'Voitures dispos',
            stat2: 'Service 24/7',
            stat3: 'Note 5.0 ⭐',
            stat4: 'Livraison Aéroport',
            promoBadge: 'OFFRES EXCLUSIVES 🔥',
            available: 'Dispo:',
            fuel: 'Carburant:',
            diesel: 'Diesel',
            petrol: 'Essence'
        },

        promo: {
            banner: '🎁 Offre spéciale: Cliquez pour voir les offres ({cars}) avec jusqu\'à 50% de réduction!',
            modalTitle: 'Véhicules en Promotion',
            modalDesc: 'Ces véhicules bénéficient d\'une réduction spéciale allant jusqu\'à 50% pour les locations de plus d\'une semaine.',
            badge: '🎁 OFFRE SPÉCIALE',
            ribbon: 'Véhicule en promotion! Cliquez pour réserver à prix réduit.',
        },
        fleet: {
            title: 'NOTRE FLOTTE',
            subtitle1: 'Choisissez votre voiture ',
            subtitle2: 'Idéale',
            desc: 'Large choix de plus de 50 véhicules disponibles parmi des marques premium (Audi, Range Rover, Seat, Peugeot, Dacia...).',
            priceFrom: 'À partir de',
            perDay: 'DH / Jour',
            book: '📲 Réserver',
            photos: '📷 Photos',
            stock: 'Dispo',
            outOfStock: 'Épuisé',
            beforeDiscount: 'DH / Jour (Avant remise)',
            available: 'Dispo:',
            fuelDiesel: 'Diesel',
            fuelPetrol: 'Essence'
        },
        whyUs: {
            title: 'POURQUOI NOUS?',
            subtitle1: 'Expérience VIP',
            subtitle2: 'Sans compromis',
            desc: 'Chez Nour Coches, nous ne louons pas seulement des voitures, nous créons des souvenirs. Chaque véhicule est minutieusement préparé.',
            cta: 'Contactez-nous 📞',
            cars: 'Voitures dispos',
            clients: 'Clients satisfaits',
            support: 'Support 24/7',
            rating: 'Note globale'
        },
        services: { title: 'NOS SERVICES', subtitle1: 'Service ', subtitle2: 'Exceptionnel' },
        process: { title: 'COMMENT ÇA MARCHE?', subtitle1: 'Processus simple en ', subtitle2: '3 Étapes' },
        faq: { title: 'FAQ', subtitle1: 'Une question? ', subtitle2: 'Nos réponses' },
        footer: {
            about: 'Nour Coches, leader de la location de voitures à Tanger. Engagement qualité depuis 2015.',
            quickLinks: 'Liens Rapides',
            contact: 'Informations',
            rights: 'Tous droits réservés'
        },
        cta: {
            title1: 'Prêt à choisir votre ',
            title2: 'véhicule',
            title3: ' ?',
            desc: 'Réservez via WhatsApp en un clic. Réponse rapide et livraison gratuite sur Tanger.',
        },
        contact: {
            title: 'NOTRE SIÈGE',
            subtitle: 'Agence à Tanger',
            address: '📍 Tanger, El Jirari 1'

        },
        booking: {
            title: 'Réserver un véhicule',
            name: 'Nom complet',
            namePlh: 'Ex: Jean Dupont',
            phone: 'Téléphone (WhatsApp)',
            phonePlh: 'Ex: +212 6...',
            days: 'Durée (jours)',
            total: 'Montant total estimé',
            submit: 'Envoyer via WhatsApp 🚀',
            error: 'Veuillez remplir tous les champs',
            whatsapp: "Bonjour Nour Coches !\n\nJe souhaite réserver : {car}\nNom : {name}\nTéléphone : {phone}\nDurée : {days} jours\nTotal : {price} DH\n\nEn attente de confirmation.",
            generic: 'Demande de réservation'
        }
    },

    en: {
        dir: 'ltr',
        font: "'Inter', sans-serif",
        nav: { fleet: 'Fleet', services: 'Services', reviews: 'Reviews', contact: 'Contact', bookNow: '📲 Book Now' },
        hero: {
            badge: '⭐⭐⭐⭐⭐ &nbsp;VIP Car Rental · Tangier, Morocco',
            title1: 'Rent simply.',
            title2: 'Live the VIP experience.',
            desc: 'Range Rover, Audi, VW and more — The best cars in Tangier, delivered directly to you with no complications.',
            ctaBook: '📲 Book via WhatsApp',
            ctaFleet: 'View our fleet ←',
            stat1: 'Cars available',
            stat2: 'Always available',
            stat3: 'Client reviews',
            stat4: 'Airport'
        },
        promo: {
            banner: '🎁 Special Offer: Click to see deals ({cars}) with up to 50% discount!',
            modalTitle: 'Promotional Vehicles',
            modalDesc: 'These vehicles benefit from a special discount of up to 50% for rentals longer than 5 days.',
            badge: '🎁 SPECIAL OFFER',
            ribbon: 'Promotional vehicle! Click for discounted booking.',
        },
        fleet: {
            title: 'OUR FLEET',
            subtitle1: 'Choose your ',
            subtitle2: 'Perfect car',
            desc: 'Wide selection of over 50 vehicles from premium brands (Audi, Range Rover, Seat, Peugeot, Dacia...).',
            priceFrom: 'Starting at',
            perDay: 'DH / Day',
            book: '📲 Book Now',
            photos: '📷 Photos',
            stock: 'In Stock',
            outOfStock: 'Sold Out',
            beforeDiscount: 'DH / Day (Before disc.)'
        },
        whyUs: {
            title: 'WHY US?',
            subtitle1: 'VIP Experience',
            subtitle2: 'No compromises',
            desc: 'At Nour Coches, we don\'t just rent cars, we create memories. Every vehicle is meticulously prepared.',
            cta: 'Contact Us 📞',
            cars: 'Available cars',
            clients: 'Happy clients',
            support: '24/7 Support',
            rating: 'Overall rating'
        },
        services: { title: 'OUR SERVICES', subtitle1: 'Exceptional ', subtitle2: 'Service' },
        process: { title: 'HOW IT WORKS', subtitle1: 'Simple process in ', subtitle2: '3 Steps' },
        faq: { title: 'FAQ', subtitle1: 'Any questions? ', subtitle2: 'Our answers' },
        footer: {
            about: 'Nour Coches, the leading luxury and economy car rental agency in Tangier. Committed to excellence since 2015.',
            quickLinks: 'Quick Links',
            contact: 'Contact Info',
            rights: 'All rights reserved'
        },
        cta: {
            title1: 'Ready to drive away in your ',
            title2: 'perfect car',
            title3: '?',
            desc: 'Book via WhatsApp in one click. Fast response and free delivery in Tangier.',
        },
        contact: {
            title: 'OUR OFFICE',
            subtitle: 'Agency in Tangier',
            address: '📍 Tangier, Jirrari 1'

        },
        booking: {
            title: 'Book a Car',
            name: 'Full Name',
            namePlh: 'Ex: John Doe',
            phone: 'Phone Number (WhatsApp)',
            phonePlh: 'Ex: +212 6...',
            days: 'Rental days',
            total: 'Estimated total',
            submit: 'Send Request via WhatsApp 🚀',
            error: 'Please fill in all fields',
            whatsapp: "Hello Nour Coches!\n\nI want to book: {car}\nName: {name}\nPhone: {phone}\nDuration: {days} days\nTotal: {price} DH\n\nWaiting for confirmation.",
            generic: 'General Reservation Inquiry'
        }
    }
};


const SERVICES = [
    {
        icon: '🛫',
        title: { ar: 'توصيل للمطار', fr: 'Transfert Aéroport', en: 'Airport Transfer' },
        desc: { ar: 'سيارتك تنتظرك بمجرد وصولك إلى مطار طنجة ابن بطوطة الدولي.', fr: 'Votre voiture vous attend dès votre arrivée à l\'aéroport Tanger Ibn Battuta.', en: 'Your car awaits you as soon as you arrive at Tangier Ibn Battuta Airport.' }
    },
    {
        icon: '🏠',
        title: { ar: 'توصيل للمنزل أو الفندق', fr: 'Livraison à Domicile', en: 'Home Delivery' },
        desc: { ar: 'نحن نقوم بتوصيل واستلام السيارة من مكانك مباشرة، مجانًا.', fr: 'Nous livrons et récupérons le véhicule directement chez vous, gratuitement.', en: 'We deliver and pick up the vehicle directly at your location, for free.' }
    },
    {
        icon: '📞',
        title: { ar: 'دعم على مدار الساعة 24/7', fr: 'Support 24/7', en: '24/7 Support' },
        desc: { ar: 'فريق متخصص متاح في أي وقت للرد على جميع استفساراتك واحتياجاتك.', fr: 'Une équipe dédiée disponible à tout moment pour répondre à vos besoins.', en: 'A dedicated team available at any time to answer your needs.' }
    },
    {
        icon: '🛡️',
        title: { ar: 'تأمين شامل', fr: 'Assurance Tous Risques', en: 'Full Insurance' },
        desc: { ar: 'جميع سياراتنا مغطاة بتأمين شامل يضمن لك الانطلاق براحة بال وموثوقية.', fr: 'Tous nos véhicules sont couverts par une assurance tous risques pour votre sérénité.', en: 'All our vehicles are covered by full insurance for your peace of mind.' }
    },
    {
        icon: '🧳',
        title: { ar: 'باقات للإيجار الممتد', fr: 'Location Longue Durée', en: 'Long Term Rental' },
        desc: { ar: 'أسعار مميزة وخصومات كبيرة لأي إيجار يتجاوز الأسبوع لتوفير أكبر.', fr: 'Tarifs spéciaux et remises importantes pour les locations de plus d\'une semaine.', en: 'Special rates and significant discounts for rentals over one week.' }
    },
    {
        icon: '🌟',
        title: { ar: 'خدمة كبار الشخصيات VIP', fr: 'Service VIP', en: 'VIP Service' },
        desc: { ar: 'استقبال شخصي استثنائي، سائق خاص، ورحلات نقل عند الطلب لراحة مطلقة.', fr: 'Accueil personnalisé, chauffeur privé et transferts sur demande.', en: 'Personalized welcome, private driver, and transfers on request.' }
    },
];

const TESTIMONIALS = [
    {
        name: { ar: 'كريم ب.', fr: 'Karim B.', en: 'Karim B.' },
        city: { ar: 'الدار البيضاء', fr: 'Casablanca', en: 'Casablanca' },
        stars: 5,
        text: { ar: 'خدمة لا تشوبها شائبة، سيارة الداسيا كانت في حالة ممتازة. التسليم للفندق خلال 20 دقيقة.', fr: 'Service impeccable, la Dacia était en excellent état. Livraison à l\'hôtel en 20 min.', en: 'Impeccable service, the Dacia was in excellent condition. Delivery to the hotel in 20 min.' }
    },
    {
        name: { ar: 'صوفيا م.', fr: 'Sofia M.', en: 'Sofia M.' },
        city: { ar: 'الرباط', fr: 'Rabat', en: 'Rabat' },
        stars: 5,
        text: { ar: 'رينج روفر كانت مذهلة! الأسعار معقولة جداً بالنسبة لجودة الخدمة. نور كوتشيس وكالة موثوقة حقاً.', fr: 'La Range Rover était magnifique! Prix très corrects pour la qualité.', en: 'The Range Rover was amazing! Prices are very reasonable for the quality.' }
    },
];

const PROCESS = [
    {
        step: '01',
        title: { ar: 'اختر سيارتك', fr: 'Choisissez', en: 'Choose' },
        desc: { ar: 'استكشف أسطولنا المتميز واختر سيارة أحلامك من بين أكثر من 50 سيارة.', fr: 'Explorez notre flotte et choisissez votre voiture de rêve.', en: 'Explore our fleet and choose your dream car.' }
    },
    {
        step: '02',
        title: { ar: 'تواصل معنا', fr: 'Contactez-nous', en: 'Contact Us' },
        desc: { ar: 'راسلنا عبر واتساب لتأكيد التواريخ وحجز سيارتك.', fr: 'Contactez-nous sur WhatsApp pour confirmer les dates.', en: 'Message us on WhatsApp to confirm dates.' }
    },
    {
        step: '03',
        title: { ar: 'استلم المفاتيح', fr: 'Récupérez', en: 'Collect' },
        desc: { ar: 'سنسلمك المفاتيح في المطار أو الفندق. عِش تجربة VIP.', fr: 'Clés remises à l\'aéroport ou à l\'hôtel. Vivez l\'expérience VIP.', en: 'Keys delivered at the airport or hotel. Live the VIP experience.' }
    },
];

const FAQS = [
    {
        q: { ar: 'هل التأمين مشمول في السعر؟', fr: 'L\'assurance est-elle incluse?', en: 'Is insurance included?' },
        a: { ar: 'نعم، جميع أسعارنا تشمل تأميناً شاملاً لضمان راحة بالك التامة.', fr: 'Oui, tous nos prix incluent une assurance tous risques.', en: 'Yes, all our prices include full insurance.' }
    },
    {
        q: { ar: 'هل هناك حد أدنى للعمر للإيجار؟', fr: 'Quel est l\'âge minimum?', en: 'What is the minimum age?' },
        a: { ar: 'الحد الأدنى هو 21 عاماً، مع رخصة قيادة صالحة لمدة عامين على الأقل.', fr: 'L\'âge minimum est de 21 ans avec 2 ans de permis.', en: 'Minimum age is 21 with 2 years of driving license.' }
    },
];

/* ─── SCROLL EVENTS & DATA FETCHING ─── */
function CarImageSlider({ mainImg, extraImages }: { mainImg: string, extraImages?: string[] }) {
    const allImages = [mainImg, ...(extraImages || [])].filter(Boolean);
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (allImages.length <= 1) return;
        const itv = setInterval(() => {
            setIndex(prev => (prev + 1) % allImages.length);
        }, 3000); // cycle every 3 seconds
        return () => clearInterval(itv);
    }, [allImages.length]);

    return (
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            {allImages.map((src, i) => (
                <img
                    key={src}
                    src={src}
                    alt="car"
                    style={{
                        position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
                        opacity: i === index ? 1 : 0,
                        transition: 'opacity 1s ease-in-out',
                    }}
                />
            ))}
        </div>
    );
}

const NC_API = window.location.hostname === 'localhost' ? 'http://localhost:3001/api' : '/api';

export default function NourCoches() {
    const [scrollY, setScrollY] = useState(0);
    const [navSolid, setNavSolid] = useState(false);
    const [hovered, setHovered] = useState<number | null>(null);
    const [showPromoModal, setShowPromoModal] = useState(false);
    const [galleryCar, setGalleryCar] = useState<any>(null);
    const [bookingCar, setBookingCar] = useState<any>(null);
    const [customerName, setCustomerName] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [bookingDays, setBookingDays] = useState(1);
    const [currentImgIndex, setCurrentImgIndex] = useState(0);
    const [db, setDb] = useState<any>(null);
    const [lang, setLang] = useState<'ar' | 'fr' | 'en'>(() => (localStorage.getItem('nc_lang') as any) || 'ar');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const heroRef = useRef<HTMLDivElement>(null);


    const t = (path: string) => {
        const keys = path.split('.');
        let current: any = TRANSLATIONS[lang];
        for (const key of keys) {
            if (current[key] === undefined) return path;
            current = current[key];
        }
        return current;
    };

    // Common translations map for auto-localizing specs
    const SPEC_MAP: any = {
        "الناقل": { ar: "الناقل", fr: "Boîte", en: "Gearbox" },
        "المحرك": { ar: "المحرك", fr: "Moteur", en: "Engine" },
        "الأمان": { ar: "الأمان", fr: "Sécurité", en: "Safety" },
        "أوتو/يدوي": { ar: "أوتو/يدوي", fr: "Manuelle/Auto", en: "Manual/Auto" },
        "أوتوماتيك": { ar: "أوتوماتيك", fr: "Automatique", en: "Automatic" },
        "يدوي": { ar: "يدوي", fr: "Manuelle", en: "Manual" },
        "ديزل": { ar: "ديزل", fr: "Diesel", en: "Diesel" },
        "بنزين": { ar: "بنزين", fr: "Essence", en: "Petrol" },
        "ABS/ESP": { ar: "ABS/ESP", fr: "ABS/ESP", en: "ABS/ESP" },
        "كامل الخصائص": { ar: "كامل الخصائص", fr: "Toutes Options", en: "Full Specs" },
        "VIP": { ar: "VIP", fr: "VIP", en: "VIP" }
    };

    // Helper to get localized string from car objects (name/subtitle/specs)
    const L = (val: any) => {
        if (!val) return '';
        // If it's a string (Admin put just Arabic), try to find it in the common map
        if (typeof val === 'string') {
            const mapped = SPEC_MAP[val];
            if (mapped) return mapped[lang] || val;
            return val; // Fallback to raw string
        }
        // If it's already an object (multilingual)
        return val[lang] || val['en'] || val['fr'] || val['ar'] || '';
    };



    useEffect(() => {
        localStorage.setItem('nc_lang', lang);
    }, [lang]);

    useEffect(() => {
        // Fetch Admin Data
        fetch(`${NC_API}/data?_t=${Date.now()}`)
            .then(res => res.json())
            .then(data => setDb(data))
            .catch(err => console.error('Failed to load DB:', err));
    }, []);
    useEffect(() => {
        // Scroll logic
        const onScroll = () => { setScrollY(window.scrollY); setNavSolid(window.scrollY > 80); };
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Loader if backend data hasn't arrived
    if (!db) return (
        <div style={{
            background: '#050505',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#d4af37',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Grain/Stars effect */}
            <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '40px 40px' }} />

            <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', animation: 'fadeIn 1s ease' }}>
                <div style={{
                    width: 100, height: 100, margin: '0 auto 2rem',
                    padding: '10px', background: 'rgba(212,175,55,0.05)',
                    borderRadius: '24px', border: '1px solid rgba(212,175,55,0.2)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                    position: 'relative'
                }}>
                    <div style={{ position: 'absolute', inset: -5, borderRadius: '28px', border: '1px solid rgba(212,175,55,0.1)', animation: 'pulse 2s infinite' }} />
                    <img src={logo} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 0 10px rgba(212,175,55,0.4))' }} />
                </div>

                <h1 style={{
                    fontWeight: 900,
                    fontSize: '2.2rem',
                    letterSpacing: '1px',
                    marginBottom: '0.4rem',
                    lineHeight: 1.2,
                    textTransform: 'uppercase'
                }}>
                    {lang === 'ar' ? 'نور كوتشيس' : 'Nour Coches'}
                </h1>

                <div style={{
                    fontSize: '0.7rem',
                    letterSpacing: '4px',
                    color: 'rgba(255,255,255,0.4)',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    marginBottom: '2.5rem'
                }}>
                    Luxury Car Rental - Tanger
                </div>

                <div style={{
                    width: 40, height: 2,
                    background: 'linear-gradient(90deg, transparent, #d4af37, transparent)',
                    margin: '0 auto 1.5rem',
                    animation: 'shimmer 2s infinite'
                }} />

                <div style={{
                    fontWeight: 700,
                    fontSize: '0.65rem',
                    letterSpacing: '2px',
                    color: 'rgba(212,175,55,0.6)',
                    textTransform: 'uppercase'
                }}>
                    Chargement...
                </div>
            </div>
        </div>
    );

    // Dynamic WhatsApp Function
    const WA_MSG = encodeURIComponent(lang === 'ar' ? "مرحباً نور كوتشيس! أود حجز سيارة. ما هي المواعيد المتاحة؟" : "Bonjour Nour Coches ! Je souhaite réserver une voiture. Quelles sont vos disponibilités ?");
    const WA = (phone = db.phones.phone1) => `https://wa.me/${phone}?text=${WA_MSG}`;
    const IG = 'https://www.instagram.com/nour_coches/?hl=fr';
    const FB = 'https://web.facebook.com/nour.coches.2025';

    return (
        <div dir={t('dir')} style={{ background: '#0a0a0a', color: '#fff', fontFamily: t('font'), overflowX: 'hidden' }}>
            {/* ═══════════════════ NAVBAR ═══════════════════ */}
            <nav style={{
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999,
                background: navSolid ? 'rgba(8,8,8,0.97)' : 'transparent',
                backdropFilter: navSolid ? 'blur(24px)' : 'none',
                borderBottom: navSolid ? '1px solid rgba(212,175,55,0.12)' : 'none',
                transition: 'all 0.45s ease',
            }}>
                {/* PROMOTION BANNER */}
                {db?.promoCars?.length > 0 && (
                    <div onClick={() => setShowPromoModal(true)} style={{
                        background: 'linear-gradient(90deg, #b8860b, #e5c05c, #d4af37, #e5c05c, #b8860b)',
                        backgroundSize: '200%', animation: 'shimmer 4s linear infinite',
                        color: '#000', textAlign: 'center',
                        padding: '0.8rem 1rem',
                        fontSize: '1rem', fontWeight: 900,
                        cursor: 'pointer',
                        position: 'relative',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '1rem',
                        boxShadow: '0 4px 30px rgba(212,175,55,0.3)',
                    }}>
                        <div style={{
                            background: '#000', color: '#d4af37',
                            padding: '0.2rem 0.6rem', borderRadius: '4px',
                            fontSize: '0.7rem', textTransform: 'uppercase',
                            animation: 'glow 1.5s ease-in-out infinite',
                            whiteSpace: 'nowrap'
                        }}>
                            {lang === 'ar' ? 'عروض حصرية' : 'OFFRES EXCLUSIVES'}
                        </div>

                        <div style={{
                            display: 'flex',
                            whiteSpace: 'nowrap',
                            animation: t('dir') === 'rtl' ? 'marquee 8s ease-in-out infinite alternate' : 'marquee 8s ease-in-out infinite alternate'
                        }}>
                            {t('promo.banner').replace('{cars}', db.promoCars.map((c: any) => `🎁 ${L(c.name).split(' ')[0]}`).join(' ، '))}
                        </div>


                        <div style={{ fontSize: '1.2rem', animation: 'bounceSmall 2s infinite' }}>
                            {t('dir') === 'rtl' ? '←' : '→'}
                        </div>
                    </div>
                )}


                <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 2rem', height: navSolid ? '70px' : '88px', transition: 'all 0.45s ease' }}>
                    {/* Logo */}
                    <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            position: 'relative',
                            width: navSolid ? 45 : 60,
                            height: navSolid ? 45 : 60,
                            transition: 'all 0.45s cubic-bezier(0.4, 0, 0.2, 1)',
                            flexShrink: 0,
                            borderRadius: '12px',
                            padding: '2px',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(212,175,55,0.2)',
                            boxShadow: navSolid ? '0 4px 15px rgba(0,0,0,0.4)' : 'none',
                            overflow: 'hidden'

                        }}>
                            <img
                                src={logo}
                                alt="Nour Coches Logo"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'contain',
                                    filter: 'drop-shadow(0 4px 12px rgba(212,175,55,0.3))',
                                    transition: 'transform 0.3s ease'
                                }}
                                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                            />
                        </div>
                        {/* Brand Name - Hidden on mobile if logo is too big */}
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <div style={{ fontWeight: 900, fontSize: '1.25rem', letterSpacing: '0.5px', color: '#d4af37', lineHeight: 1.2 }}>{lang === 'ar' ? 'نور كوتشيس' : 'Nour Coches'}</div>
                            <div style={{ fontSize: '0.52rem', letterSpacing: '2px', color: 'rgba(255,255,255,0.4)', marginTop: 1, fontWeight: 700, textTransform: 'uppercase' }}>Luxury Car Rental - Tanger</div>
                        </div>
                    </a>

                    {/* Desktop Nav */}
                    <div className="desktop-nav" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                        {[
                            [t('nav.fleet'), '#flotte'],
                            [t('nav.services'), '#services'],
                            [t('nav.reviews'), '#avis'],
                            [t('nav.contact'), '#contact']
                        ].map(([label, href]) => (
                            <a key={label} href={href} style={{
                                color: 'rgba(255,255,255,0.6)', textDecoration: 'none',
                                fontSize: '0.9rem', fontWeight: 600, transition: 'color 0.3s',
                            }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#d4af37')}
                                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>
                                {label}
                            </a>
                        ))}

                        {/* Language Switcher */}
                        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', padding: '4px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            {(['ar', 'fr', 'en'] as const).map((l) => (
                                <button
                                    key={l}
                                    onClick={() => setLang(l)}
                                    style={{
                                        background: lang === l ? '#d4af37' : 'transparent',
                                        color: lang === l ? '#000' : '#fff',
                                        border: 'none',
                                        padding: '4px 8px',
                                        borderRadius: '8px',
                                        fontSize: '0.75rem',
                                        fontWeight: 800,
                                        cursor: 'pointer',
                                        transition: 'all 0.3s',
                                        textTransform: 'uppercase'
                                    }}
                                >
                                    {l}
                                </button>
                            ))}
                        </div>

                        <button onClick={() => { setBookingCar({ name: t('booking.generic'), price: 0 }); setBookingDays(1); setCustomerName(''); setCustomerPhone(''); }} style={{
                            background: 'linear-gradient(45deg,#b8860b,#d4af37)',
                            color: '#000', padding: '0.6rem 1.4rem',
                            borderRadius: '8px', border: 'none',
                            fontWeight: 800, fontSize: '0.82rem',
                            cursor: 'pointer',
                            transition: 'all 0.3s', whiteSpace: 'nowrap',
                        }}
                            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(-2px)'; el.style.boxShadow = '0 8px 24px rgba(212,175,55,0.4)'; }}
                            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = ''; el.style.boxShadow = ''; }}>
                            {t('nav.bookNow')}
                        </button>

                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="mobile-toggle"
                        onClick={() => setMobileMenuOpen(true)}
                        style={{
                            display: 'none', background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)',
                            width: 50, height: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
                        }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: 24 }}>
                            <div style={{ height: 2, background: '#d4af37', width: '100%' }} />
                            <div style={{ height: 2, background: '#d4af37', width: '80%', alignSelf: t('dir') === 'rtl' ? 'flex-start' : 'flex-end' }} />
                            <div style={{ height: 2, background: '#d4af37', width: '100%' }} />
                        </div>
                    </button>

                    {/* Mobile Menu Drawer */}
                    {mobileMenuOpen && (
                        <div style={{
                            position: 'fixed', inset: 0, zIndex: 1000,
                            background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(15px)',
                            padding: '2.5rem', display: 'flex', flexDirection: 'column',
                            animation: 'fadeIn 0.3s ease'
                        }}>
                            <button onClick={() => setMobileMenuOpen(false)} style={{
                                alignSelf: t('dir') === 'rtl' ? 'flex-start' : 'flex-end',
                                background: 'rgba(255,255,255,0.1)', border: 'none',
                                width: 44, height: 44, borderRadius: '50%', color: '#fff', fontSize: '1.2rem', cursor: 'pointer'
                            }}>✕</button>

                            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
                                {[
                                    [t('nav.fleet'), '#flotte'],
                                    [t('nav.services'), '#services'],
                                    [t('nav.reviews'), '#avis'],
                                    [t('nav.contact'), '#contact']
                                ].map(([label, href]) => (
                                    <a key={label} href={href} onClick={() => setMobileMenuOpen(false)} style={{
                                        color: '#fff', textDecoration: 'none', fontSize: '1.8rem', fontWeight: 900,
                                        borderBottom: '1px solid rgba(212,175,55,0.1)', paddingBottom: '0.8rem'
                                    }}>
                                        {label}
                                    </a>
                                ))}

                                {/* Language Switcher Mobile */}
                                <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1rem' }}>
                                    {(['ar', 'fr', 'en'] as const).map((l) => (
                                        <button
                                            key={l}
                                            onClick={() => setLang(l)}
                                            style={{
                                                flex: 1, background: lang === l ? '#d4af37' : 'rgba(255,255,255,0.05)',
                                                color: lang === l ? '#000' : '#fff', border: 'none',
                                                padding: '1rem', borderRadius: 12, fontWeight: 800, textTransform: 'uppercase'
                                            }}>
                                            {l === 'ar' ? 'العربية' : l === 'fr' ? 'Français' : 'English'}
                                        </button>
                                    ))}
                                </div>

                                <button onClick={() => { setBookingCar({ name: t('booking.generic'), price: 0 }); setBookingDays(1); setCustomerName(''); setCustomerPhone(''); setMobileMenuOpen(false); }} style={{
                                    marginTop: '1rem', background: 'linear-gradient(45deg,#b8860b,#d4af37)',
                                    color: '#000', padding: '1.2rem', borderRadius: 12, border: 'none',
                                    fontWeight: 900, fontSize: '1.1rem', textAlign: 'center', boxShadow: '0 10px 30px rgba(212,175,55,0.3)',
                                    cursor: 'pointer'
                                }}>
                                    {t('nav.bookNow')}
                                </button>

                            </div>
                        </div>
                    )}

                </div>
            </nav>

            {/* ═══════════════════ HERO ═══════════════════ */}
            <section ref={heroRef} className="hero-section" style={{ minHeight: '100vh', height: 'auto', position: 'relative', display: 'flex', alignItems: 'center', transition: 'all 0.3s' }}>
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url(https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80)`,
                    backgroundSize: 'cover', backgroundPosition: 'center 30%',
                    transform: `translateY(${scrollY * 0.3}px)`,
                    filter: 'brightness(0.28) saturate(0.8)',
                    willChange: 'transform',
                }} />
                {/* Background Stars/Grain layer */}
                <div style={{ position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '60px 60px', zIndex: 1 }} />
                <div style={{ position: 'absolute', inset: 0, background: t('dir') === 'rtl' ? 'linear-gradient(to left, rgba(0,0,0,0.85) 50%, transparent)' : 'linear-gradient(to right, rgba(0,0,0,0.85) 50%, transparent)', zIndex: 1 }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(transparent, #0a0a0a)', zIndex: 1 }} />

                <div className="hero-content" style={{
                    position: 'relative', zIndex: 2,
                    paddingTop: 'clamp(100px, 15vh, 180px)',
                    paddingBottom: '60px',
                    paddingRight: t('dir') === 'rtl' ? 'clamp(1.5rem,8vw,8rem)' : '1.5rem',
                    paddingLeft: t('dir') === 'rtl' ? '1.5rem' : 'clamp(1.5rem,8vw,8rem)',
                    maxWidth: 900
                }}>


                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.3)',
                        borderRadius: 30, padding: '0.4rem 1.2rem',
                        fontSize: '0.8rem', color: '#d4af37', fontWeight: 700,
                        marginBottom: '1.8rem',
                        animation: 'fadeInDown 0.8s ease both',
                    }} dangerouslySetInnerHTML={{ __html: t('hero.badge') }} />

                    <h1 style={{
                        fontWeight: 900, fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                        lineHeight: 1.2, marginBottom: '2rem',
                        animation: t('dir') === 'rtl' ? 'fadeInRight 0.9s 0.1s ease both' : 'fadeInLeft 0.9s 0.1s ease both',
                        textShadow: '0 10px 30px rgba(0,0,0,0.5)'
                    }}>
                        <span style={{ display: 'block', color: '#fff', marginBottom: '0.8rem', lineHeight: '1.2' }}>{t('hero.title1')}</span>
                        <span style={{ display: 'block', paddingBottom: '0.6rem', background: 'linear-gradient(90deg,#b8860b,#f7ef8a,#b8860b)', backgroundSize: '200%', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', animation: 'shimmer 3s linear infinite', lineHeight: '1.3' }}>
                            {t('hero.title2')}
                        </span>

                    </h1>


                    <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.55)', maxWidth: 480, lineHeight: 1.8, marginBottom: '2.4rem', animation: 'fadeIn 1s 0.3s ease both' }}>
                        {t('hero.desc')}
                    </p>

                    <div className="flex-container" style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap', animation: 'fadeInUp 1s 0.5s ease both' }}>
                        <button onClick={() => { setBookingCar({ name: t('booking.generic'), price: 0 }); setBookingDays(1); setCustomerName(''); setCustomerPhone(''); }} style={{
                            background: 'linear-gradient(45deg,#b8860b,#d4af37)',
                            color: '#000', padding: '1rem 2.5rem', borderRadius: 10,
                            border: 'none', fontWeight: 800, fontSize: '0.95rem',
                            boxShadow: '0 4px 20px rgba(212,175,55,0.25)', cursor: 'pointer',
                            transition: 'all 0.3s',
                        }}
                            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(-3px)'; el.style.boxShadow = '0 12px 32px rgba(212,175,55,0.45)'; }}
                            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = ''; el.style.boxShadow = '0 4px 20px rgba(212,175,55,0.25)'; }}>
                            {t('hero.ctaBook')}
                        </button>

                        <a href="#flotte" style={{
                            color: '#fff', padding: '1rem 2.5rem', borderRadius: 10,
                            textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem',
                            border: '1px solid rgba(255,255,255,0.17)',
                            transition: 'all 0.3s',
                        }}
                            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = '#d4af37'; el.style.color = '#d4af37'; }}
                            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(255,255,255,0.17)'; el.style.color = '#fff'; }}>
                            {t('hero.ctaFleet')}
                        </a>

                        {db?.promoCars?.length > 0 && (
                            <div
                                onClick={() => setShowPromoModal(true)}
                                style={{
                                    background: '#000',
                                    color: '#d4af37',
                                    padding: '0.6rem 1.2rem',
                                    borderRadius: '12px',
                                    fontSize: '0.9rem',
                                    fontWeight: 900,
                                    border: '1px solid #d4af37',
                                    cursor: 'pointer',
                                    animation: 'glow 1.5s infinite, bounceSmall 2s infinite',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    boxShadow: '0 0 20px rgba(212,175,55,0.15)'
                                }}
                            >
                                <span style={{ width: 8, height: 8, background: '#d4af37', borderRadius: '50%', boxShadow: '0 0 10px #d4af37' }}></span>
                                {t('hero.promoBadge')}
                            </div>
                        )}
                    </div>


                    <div className="hero-stats" style={{ display: 'flex', gap: '3rem', marginTop: '3rem', flexWrap: 'wrap', animation: 'fadeIn 1s 0.7s ease both' }}>
                        {[
                            ['+56', t('hero.stat1')],
                            ['24/7', t('hero.stat2')],
                            ['5.0 ⭐', t('hero.stat3')],
                            ['🛫', t('hero.stat4')]
                        ].map(([v, l]) => (
                            <div key={l}>
                                <div style={{ fontWeight: 900, fontSize: '1.5rem', color: '#d4af37' }}>{v}</div>
                                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', marginTop: 3 }}>{l}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)', zIndex: 3 }}>
                    <div style={{ width: 1, height: 56, background: 'linear-gradient(transparent,#d4af37)', margin: '0 auto', animation: 'pulse 2s ease-in-out infinite' }} />
                </div>
            </section>

            {/* ═══════════════════ FLEET ═══════════════════ */}
            <section id="flotte" style={{ padding: '7rem 2rem' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    {/* Heading */}
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <div style={{ color: '#d4af37', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem' }}>— {t('fleet.title')} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,5vw,3.2rem)', marginBottom: '1rem' }}>
                            {t('fleet.subtitle1')}{' '}
                            <span style={{ background: 'linear-gradient(90deg,#b8860b,#d4af37)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{t('fleet.subtitle2')}</span>
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.4)', maxWidth: 600, margin: '0 auto', lineHeight: 1.7, fontSize: '1.05rem' }}>
                            {t('fleet.desc')}
                        </p>
                    </div>

                    {/* Grid */}
                    <div className="fleet-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                        {[...db.fleet].sort((a: any, b: any) => {
                            const aIsPromo = db.promoCars.some((p: any) => p.name === a.name);
                            const bIsPromo = db.promoCars.some((p: any) => p.name === b.name);
                            if (aIsPromo && !bIsPromo) return -1;
                            if (!aIsPromo && bIsPromo) return 1;
                            return a.price - b.price;
                        }).map((car: any) => (
                            <div key={car.id}
                                style={{
                                    background: '#121212', borderRadius: 22,
                                    border: `1px solid ${hovered === car.id ? car.color + '55' : 'rgba(255,255,255,0.06)'}`,
                                    overflow: 'hidden', cursor: 'pointer',
                                    transform: hovered === car.id ? 'translateY(-6px)' : 'none',
                                    boxShadow: hovered === car.id ? `0 20px 48px rgba(0,0,0,0.5), 0 0 0 1px ${car.color}33` : 'none',
                                    transition: 'all 0.4s cubic-bezier(0.175,0.885,0.32,1.275)',
                                }}
                                onMouseEnter={() => setHovered(car.id)}
                                onMouseLeave={() => setHovered(null)}
                            >
                                {/* Image */}
                                <div style={{ position: 'relative', height: 180, overflow: 'hidden' }}>
                                    <div style={{
                                        width: '100%', height: '100%',
                                        transform: hovered === car.id ? 'scale(1.08)' : 'scale(1)',
                                        transition: 'transform 0.7s ease',
                                    }}>
                                        <CarImageSlider mainImg={car.img} extraImages={car.images} />
                                    </div>
                                    {/* gradient */}
                                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #121212 0%, transparent 60%)' }} />
                                    {/* color accent line */}
                                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(270deg, ${car.color}, transparent)` }} />
                                    {/* badges */}
                                    <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(10px)', padding: '0.3rem 0.75rem', borderRadius: 30, fontSize: '0.8rem', fontWeight: 700, color: '#d4af37', border: '1px solid rgba(212,175,55,0.25)' }}>
                                        {car.badge}
                                    </div>
                                    <div style={{ position: 'absolute', top: 14, left: 14, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(10px)', padding: '0.3rem 0.75rem', borderRadius: 30, fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)', border: '1px solid rgba(255,255,255,0.1)' }}>
                                        {car.category}
                                    </div>
                                    {/* Promoted badge on image */}
                                    {db?.promoCars?.some((p: any) => L(p.name) === L(car.name)) && (
                                        <div style={{
                                            position: 'absolute', bottom: 14, left: 14,
                                            background: 'linear-gradient(135deg, #b8860b, #d4af37)',
                                            color: '#000', padding: '0.4rem 0.8rem', borderRadius: 30,
                                            fontSize: '0.8rem', fontWeight: 800,
                                            boxShadow: '0 4px 15px rgba(212,175,55,0.6)',
                                            display: 'flex', alignItems: 'center', gap: '0.3rem',
                                            animation: 'bounceSmall 2s infinite'
                                        }}>
                                            {t('promo.badge')}
                                        </div>
                                    )}
                                </div>

                                {/* Info */}
                                <div className="fleet-card" style={{ padding: '1.6rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 4 }}>
                                        <h3 style={{
                                            fontWeight: 900, fontSize: '1.2rem', margin: 0,
                                            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                                            maxWidth: '100%'
                                        }}>
                                            {db?.promoCars?.some((p: any) => L(p.name) === L(car.name)) && <span style={{ marginRight: '4px' }}>🎁</span>}
                                            {L(car.name)}
                                        </h3>
                                    </div>

                                    <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.9rem', marginBottom: '1.2rem', marginTop: 4, display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                                        {L(car.subtitle)}

                                        {/* Simplified Elegant Status - Now Inline */}
                                        <span style={{
                                            display: 'inline-flex', alignItems: 'center', gap: '6px',
                                            padding: '2px 8px', borderRadius: 20,
                                            background: car.count > 0 ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                                            border: `1px solid ${car.count > 0 ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}`,
                                            fontSize: '0.65rem', fontWeight: 800,
                                            color: car.count > 0 ? '#4ade80' : '#f87171',
                                            whiteSpace: 'nowrap'
                                        }}>
                                            <span style={{
                                                width: 5, height: 5, borderRadius: '50%',
                                                background: car.count > 0 ? '#22c55e' : '#ef4444',
                                                boxShadow: `0 0 6px ${car.count > 0 ? '#22c55e' : '#ef4444'}`,
                                                animation: car.count > 0 ? 'pulse 2s infinite' : 'none'
                                            }} />
                                            {car.count > 0 ? t('fleet.stock') : t('fleet.outOfStock')}
                                        </span>
                                    </p>


                                    {/* Promotion Ribbon */}
                                    {db?.promoCars?.some((p: any) => L(p.name) === L(car.name)) && (
                                        <div
                                            onClick={(e) => { e.stopPropagation(); setShowPromoModal(true); }}
                                            style={{
                                                display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                                                background: 'rgba(212,175,55,0.1)', color: '#d4af37',
                                                padding: '0.3rem 0.6rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 800,
                                                marginBottom: '1rem', border: '1px solid rgba(212,175,55,0.4)',
                                                cursor: 'pointer', transition: 'all 0.2s ease',
                                            }}
                                            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(212,175,55,0.2)'; e.currentTarget.style.transform = 'scale(1.02)'; }}
                                            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(212,175,55,0.1)'; e.currentTarget.style.transform = 'scale(1)'; }}
                                        >
                                            <span>🎁</span> {t('promo.ribbon')}
                                        </div>
                                    )}

                                    {/* Price */}
                                    <div className="price-tag" style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: '1.4rem' }}>
                                        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem' }}>{t('fleet.priceFrom')}</span>
                                        <span style={{ fontWeight: 900, fontSize: '2rem', color: '#d4af37' }}>{car.price}</span>
                                        <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem' }}>{t('fleet.perDay')}</span>
                                    </div>

                                    {/* Specs */}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: '1.4rem' }}>
                                        {car.specs.map((s: any) => (
                                            <div key={L(s.label)} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 10, padding: '0.5rem 0.75rem' }}>
                                                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', fontWeight: 600, marginBottom: 2 }}>{L(s.label)}</div>
                                                <div style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 700 }}>{L(s.value)}</div>
                                            </div>
                                        ))}
                                    </div>


                                    {/* Minimal Footer Info */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginTop: '1rem', opacity: 0.6 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: 700 }}>
                                            <span>⛽</span> {car.fuel === 'diesel' ? t('fleet.fuelDiesel') : t('fleet.fuelPetrol')}
                                        </div>
                                        {car.count > 0 && <span style={{ fontSize: '0.7rem' }}>• {car.count} {t('fleet.available')}</span>}
                                    </div>


                                    {/* Action Buttons */}
                                    <div className="btn-group" style={{ display: 'flex', gap: '0.8rem', marginTop: '1.5rem', flexWrap: 'wrap', position: 'relative' }}>
                                        <button
                                            onClick={() => { setBookingCar(car); setBookingDays(1); setCustomerName(''); setCustomerPhone(''); }}
                                            style={{
                                                flex: 1, textAlign: 'center', cursor: 'pointer',
                                                background: hovered === car.id ? `linear-gradient(45deg,${car.color}88,${car.color})` : 'rgba(255,255,255,0.05)',
                                                color: hovered === car.id ? '#fff' : 'rgba(255,255,255,0.5)',
                                                border: `1px solid ${hovered === car.id ? car.color : 'rgba(255,255,255,0.08)'}`,
                                                padding: '0.85rem', borderRadius: 12,
                                                fontWeight: 700, fontSize: '0.95rem',
                                                transition: 'all 0.35s ease',
                                                whiteSpace: 'nowrap'
                                            }}>
                                            {t('fleet.book')}
                                        </button>
                                        {car.images && car.images.length > 0 && (
                                            <button
                                                onClick={(e) => { e.stopPropagation(); setGalleryCar(car); setCurrentImgIndex(0); }}
                                                style={{
                                                    flexShrink: 0,
                                                    background: 'rgba(255,255,255,0.1)', color: '#fff',
                                                    border: 'none', padding: '0.85rem 1rem', borderRadius: 12,
                                                    fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', transition: 'all 0.2s',
                                                    display: 'flex', alignItems: 'center', gap: '0.4rem'
                                                }}
                                                onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,175,55,0.2)'}
                                                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                                            >
                                                {t('fleet.photos')}
                                            </button>
                                        )}
                                        {/* Animated Promo Button for specific cars */}
                                        {db?.promoCars?.some((p: any) => L(p.name) === L(car.name)) && (
                                            <button
                                                onClick={(e) => { e.stopPropagation(); setShowPromoModal(true); }}
                                                style={{
                                                    flexShrink: 0, position: 'relative', overflow: 'hidden',
                                                    background: 'linear-gradient(135deg, #b8860b, #d4af37, #fde047)',
                                                    backgroundSize: '300%', animation: 'shimmer 2s infinite linear, bounceSmall 2s infinite',
                                                    color: '#000', border: 'none',
                                                    padding: '0.85rem', borderRadius: 12, cursor: 'pointer',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    boxShadow: '0 4px 15px rgba(212,175,55,0.5)',
                                                    transition: 'all 0.3s cubic-bezier(0.175,0.885,0.32,1.275)'
                                                }}
                                                onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.15) rotate(5deg)'; e.currentTarget.style.animation = 'none'; }}
                                                onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1) rotate(0deg)'; e.currentTarget.style.animation = 'shimmer 2s infinite linear, bounceSmall 2s infinite'; }}
                                                title={t('promo.modalTitle')}
                                            >
                                                <span style={{ fontSize: '1.2rem' }}>🎁</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════ WHY US ═══════════════════ */}
            <section style={{ padding: '7rem 2rem', background: '#080808', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
                <div className="why-us-flex" style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: '4rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <div style={{ flex: '1 1 500px' }}>
                        <div style={{ color: '#d4af37', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem' }}>— {t('whyUs.title')} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,5vw,3rem)', marginBottom: '1.5rem', lineHeight: 1.2 }}>
                            {t('whyUs.subtitle1')}<br />
                            <span style={{ background: 'linear-gradient(90deg,#b8860b,#d4af37)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{t('whyUs.subtitle2')}</span>
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.45)', lineHeight: 1.8, fontSize: '1.1rem', marginBottom: '2.5rem' }}>
                            {t('whyUs.desc')}
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            {[
                                [t('whyUs.cars'), '50+'],
                                [t('whyUs.clients'), '3000+'],
                                [t('whyUs.support'), '24/7'],
                                [t('whyUs.rating'), '4.9/5']
                            ].map(([l, v]) => (
                                <div key={l}>
                                    <div style={{ fontWeight: 900, fontSize: '1.5rem', color: '#d4af37', marginBottom: 4 }}>{v}</div>
                                    <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>{l}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div style={{ flex: '1 1 400px', position: 'relative' }}>
                        <div style={{ position: 'relative', borderRadius: 30, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }}>
                            <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80" alt="luxury" style={{ width: '100%', display: 'block' }} />
                        </div>
                        <div style={{ position: 'absolute', bottom: -20, left: t('dir') === 'rtl' ? 'auto' : -20, right: t('dir') === 'rtl' ? -20 : 'auto', background: 'linear-gradient(45deg,#b8860b,#d4af37)', padding: '1.5rem 2rem', borderRadius: 20, boxShadow: '0 20px 40px rgba(212,175,55,0.3)', color: '#000', fontWeight: 900, fontSize: '1.2rem' }}>
                            {lang === 'ar' ? 'منذ 2015' : 'Since 2015'}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════ SERVICES ═══════════════════ */}
            <section id="services" style={{ padding: '7rem 2rem' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
                        <div style={{ color: '#d4af37', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem' }}>— {t('services.title')} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,5vw,3rem)' }}>
                            {t('services.subtitle1')}<span style={{ color: '#d4af37' }}>{t('services.subtitle2')}</span>
                        </h2>
                    </div>
                    <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(340px,1fr))', gap: '2rem' }}>
                        {SERVICES.map((s) => (
                            <div key={s.title.en} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '2.5rem', borderRadius: 24, transition: 'all 0.3s' }} onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,175,55,0.05)'; e.currentTarget.style.borderColor = 'rgba(212,175,55,0.2)'; e.currentTarget.style.transform = 'translateY(-5px)'; }} onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'none'; }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: '1.2rem' }}>{s.icon}</div>
                                <h3 style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: '0.8rem' }}>{s.title[lang]}</h3>
                                <p style={{ color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, fontSize: '0.95rem' }}>{s.desc[lang]}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════ REVIEWS ═══════════════════ */}
            <section id="avis" style={{ padding: '7rem 2rem', background: '#080808' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <div style={{ color: '#d4af37', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem' }}>— {lang === 'ar' ? 'آراء العملاء' : 'Testimonials'} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,5vw,3rem)' }}>{lang === 'ar' ? 'ماذا يقولون عنا؟' : 'What our clients say'}</h2>
                    </div>
                    <div className="reviews-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(400px,1fr))', gap: '2rem' }}>
                        {TESTIMONIALS.map((r) => (
                            <div key={r.name.en} style={{ background: '#121212', padding: '2.5rem', borderRadius: 24, border: '1px solid rgba(255,255,255,0.04)', position: 'relative' }}>
                                <div style={{ color: '#d4af37', fontSize: '1.2rem', marginBottom: '1rem' }}>{'★'.repeat(r.stars)}</div>
                                <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.7)', fontStyle: 'italic', marginBottom: '1.8rem' }}>"{r.text[lang]}"</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(45deg,#222,#444)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#d4af37' }}>{r.name[lang][0]}</div>
                                    <div>
                                        <div style={{ fontWeight: 800 }}>{r.name[lang]}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)' }}>{r.city[lang]}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════ PROCESS ═══════════════════ */}
            <section style={{ padding: '7rem 2rem' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                        <div style={{ color: '#d4af37', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem' }}>— {t('process.title')} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,5vw,3rem)' }}>
                            {t('process.subtitle1')}<span style={{ color: '#d4af37' }}>{t('process.subtitle2')}</span>
                        </h2>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '3rem', flexWrap: 'wrap', position: 'relative' }}>
                        <div className="process-line" style={{ position: 'absolute', top: '40px', left: '10%', right: '10%', height: '2px', background: 'rgba(212,175,55,0.1)', zIndex: 0 }} />
                        {PROCESS.map((p) => (
                            <div key={p.step} style={{ flex: '1 1 280px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                                <div style={{ width: 84, height: 84, borderRadius: 25, background: '#121212', border: '2px solid #d4af37', color: '#d4af37', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', fontWeight: 900, margin: '0 auto 1.8rem', boxShadow: '0 10px 30px rgba(212,175,55,0.15)' }}>{p.step}</div>
                                <h3 style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: '1rem' }}>{p.title[lang]}</h3>
                                <p style={{ color: 'rgba(255,255,255,0.4)', lineHeight: 1.7 }}>{p.desc[lang]}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════ FAQ ═══════════════════ */}
            <section style={{ padding: '7rem 2rem', background: '#080808' }}>
                <div style={{ maxWidth: 800, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <div style={{ color: '#d4af37', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem' }}>— {t('faq.title')} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,5vw,3rem)' }}>{t('faq.subtitle1')}<span style={{ color: '#d4af37' }}>{t('faq.subtitle2')}</span></h2>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                        {FAQS.map((f) => (
                            <details key={f.q.en} style={{ background: '#121212', borderRadius: 16, border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                                <summary style={{ padding: '1.5rem', fontWeight: 700, cursor: 'pointer', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    {f.q[lang]}
                                    <span style={{ color: '#d4af37' }}>↓</span>
                                </summary>
                                <div style={{ padding: '0 1.5rem 1.5rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
                                    {f.a[lang]}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════ CTA BAND ═══════════════════ */}
            <section style={{
                padding: '5.5rem 2rem', textAlign: 'center',
                background: 'linear-gradient(135deg,#0e0900,#1a1200,#0e0900)',
                borderTop: '1px solid rgba(212,175,55,0.18)', borderBottom: '1px solid rgba(212,175,55,0.18)',
            }}>
                <div style={{ maxWidth: 700, margin: '0 auto' }}>
                    <h2 style={{ fontWeight: 900, fontSize: 'clamp(1.8rem,4.5vw,3rem)', marginBottom: '0.8rem' }}>
                        {t('cta.title1')}<span style={{ color: '#d4af37' }}>{t('cta.title2')}</span>{t('cta.title3')}
                    </h2>
                    <p style={{ color: 'rgba(255,255,255,0.45)', marginBottom: '2.5rem', fontSize: '1.1rem', lineHeight: 1.7 }}>
                        {t('cta.desc')}
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        {[
                            { num: db.phones.phone1, display: db.phones.phone1 },
                            { num: db.phones.phone2, display: db.phones.phone2 },
                            { num: db.phones.phone3, display: db.phones.phone3 }
                        ].map((p, i) => (
                            <a key={i} href={WA(p.num)} target="_blank" rel="noreferrer" style={{
                                background: 'linear-gradient(45deg,#b8860b,#d4af37)', color: '#000',
                                padding: '0.9rem 1.8rem', borderRadius: 10, textDecoration: 'none',
                                fontWeight: 800, fontSize: '1rem',
                                transition: 'all 0.3s',
                                direction: 'ltr', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center'
                            }}
                                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(-3px)'; el.style.boxShadow = '0 12px 28px rgba(212,175,55,0.4)'; }}
                                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = ''; el.style.boxShadow = ''; }}>
                                <span>📲</span> {p.display}
                            </a>
                        ))}

                    </div>
                </div>
            </section>

            {/* ═══════════════════ CONTACT + MAP ═══════════════════ */}
            <section id="contact" style={{ padding: '7rem 2rem', maxWidth: 1000, margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                    <div style={{ color: '#d4af37', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1rem' }}>— {t('contact.title')} —</div>
                    <h2 style={{ fontWeight: 900, fontSize: 'clamp(1.8rem,4vw,2.8rem)', marginBottom: '0.8rem' }}>{t('contact.subtitle')}</h2>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '1.05rem' }}>
                        {t('contact.address')}
                    </p>
                </div>
                <div style={{ borderRadius: 22, overflow: 'hidden', border: '1px solid rgba(212,175,55,0.18)', boxShadow: '0 0 60px rgba(0,0,0,0.6)' }}>
                    <iframe
                        title="Localisation Nour Coches"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3237.9118269428136!2d-5.8124438!3d35.75297189999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0b817ebd4716e1%3A0xe0dd28bb15ebfce1!2sNour%20Coches!5e0!3m2!1sfr!2sma!4v1771878810444!5m2!1sfr!2sma"
                        width="100%" height="420"
                        style={{ display: 'block', border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.85)' }}
                        allowFullScreen loading="lazy"
                    />
                </div>
            </section>

            {/* ═══════════════════ FOOTER ═══════════════════ */}
            <footer style={{ background: '#050505', borderTop: '1px solid rgba(255,255,255,0.04)', padding: '3.5rem 2rem' }}>
                <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: 50, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <img src={logo} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <div style={{ fontWeight: 900, fontSize: '1.2rem', letterSpacing: '1px', color: '#d4af37', lineHeight: 1.2 }}>{lang === 'ar' ? 'نور كوتشيس' : 'Nour Coches'}</div>
                            <div style={{ fontSize: '0.45rem', letterSpacing: '2px', color: 'rgba(255,255,255,0.25)', fontWeight: 700, textTransform: 'uppercase' }}>Luxury Car Rental - Tanger</div>
                        </div>
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.22)', fontSize: '0.8rem', letterSpacing: '2px' }}>{t('footer.about')}</div>
                    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {[[IG, lang === 'ar' ? '📸 إنستجرام' : '📸 Instagram'], [FB, lang === 'ar' ? '📘 فيسبوك' : '📘 Facebook'], [WA(), lang === 'ar' ? '📲 واتساب' : '📲 WhatsApp']].map(([href, label]) => (
                            <a key={label} href={href} target="_blank" rel="noreferrer" style={{ color: 'rgba(255,255,255,0.35)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.3s' }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#d4af37')}
                                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}>
                                {label}
                            </a>
                        ))}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.15)', fontSize: '0.8rem' }}>© 2026 {lang === 'ar' ? 'نور كوتشيس' : 'Nour Coches'} · {t('footer.rights')} · {lang === 'ar' ? 'طنجة، المغرب' : 'Tangier, Morocco'}</div>
                </div>
            </footer>

            {/* ═══════════════════ FLOATING WA BUTTON ═══════════════════ */}
            <a href={WA()} target="_blank" rel="noreferrer" title="WhatsApp" className="floating-wa"
                style={{
                    position: 'fixed', bottom: '2rem', left: lang === 'ar' ? '2rem' : 'auto', right: lang !== 'ar' ? '2rem' : 'auto', zIndex: 900,
                    width: 58, height: 58, borderRadius: '50%',
                    background: 'linear-gradient(135deg,#22c55e,#16a34a)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.6rem', boxShadow: '0 6px 24px rgba(34,197,94,0.5)',
                    textDecoration: 'none', transition: 'all 0.3s',
                }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'scale(1.12)'; el.style.boxShadow = '0 10px 32px rgba(34,197,94,0.7)'; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = ''; el.style.boxShadow = '0 6px 24px rgba(34,197,94,0.5)'; }}>
                💬
            </a>

            {/* ═══════════════════ PROMO MODAL ═══════════════════ */}
            {showPromoModal && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 10000,
                    background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '2rem', animation: 'fadeIn 0.3s ease',
                }} onClick={() => setShowPromoModal(false)}>

                    <div style={{
                        background: '#111', border: '1px solid rgba(212,175,55,0.3)',
                        borderRadius: 24, padding: '3rem 2rem', maxWidth: 1400, width: '100%',
                        position: 'relative', boxShadow: '0 30px 60px rgba(0,0,0,0.8)',
                        maxHeight: '90vh', overflowY: 'auto'
                    }} onClick={e => e.stopPropagation()}>


                        <button onClick={() => setShowPromoModal(false)} style={{
                            position: 'absolute', top: '1.5rem', left: t('dir') === 'rtl' ? '1.5rem' : 'auto', right: t('dir') !== 'rtl' ? '1.5rem' : 'auto',
                            background: 'rgba(255,255,255,0.05)', border: 'none',
                            width: 36, height: 36, borderRadius: '50%', color: '#fff',
                            fontSize: '1.2rem', cursor: 'pointer', transition: 'background 0.2s',
                        }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                            ✕
                        </button>

                        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎁</div>
                            <h2 style={{ fontWeight: 900, fontSize: '2rem', color: '#d4af37', marginBottom: '0.5rem' }}>{t('promo.modalTitle')}</h2>
                            <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 500, margin: '0 auto', lineHeight: 1.6 }}>
                                {t('promo.modalDesc')}
                            </p>
                        </div>

                        <div className="promo-modal-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))',
                            gap: '1.5rem'
                        }}>
                            {db.promoCars.map((car: any, idx: number) => (
                                <div key={car.id} style={{
                                    background: '#1a1a1a',
                                    borderRadius: 18,
                                    border: '1px solid rgba(212,175,55,0.15)',
                                    overflow: 'hidden',
                                    position: 'relative',
                                    animation: `fadeInUp 0.6s ${idx * 0.1}s ease both`
                                }}>
                                    {/* Red Promo Badge */}
                                    <div style={{
                                        position: 'absolute', top: 15, right: -35,
                                        background: '#ff3b3b', color: '#fff',
                                        padding: '0.4rem 3rem', fontWeight: 900, fontSize: '0.7rem',
                                        transform: 'rotate(45deg)', zIndex: 10,
                                        boxShadow: '0 4px 10px rgba(255,59,59,0.3)',
                                        textTransform: 'uppercase', letterSpacing: '1px'
                                    }}>
                                        PROMO -50%
                                    </div>

                                    <div style={{ width: '100%', height: 180 }}>
                                        <CarImageSlider mainImg={car.img} extraImages={car.images} />
                                    </div>
                                    <div style={{ padding: '1.2rem' }}>
                                        <h3 style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.2rem' }}>{L(car.name)}</h3>
                                        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                                            {L(car.subtitle)}

                                            {/* Status in Promo Modal */}
                                            <span style={{
                                                display: 'inline-flex', alignItems: 'center', gap: '6px',
                                                padding: '2px 8px', borderRadius: 20,
                                                background: car.count > 0 ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                                                border: `1px solid ${car.count > 0 ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}`,
                                                fontSize: '0.6rem', fontWeight: 800,
                                                color: car.count > 0 ? '#4ade80' : '#f87171',
                                                whiteSpace: 'nowrap'
                                            }}>
                                                <span style={{
                                                    width: 5, height: 5, borderRadius: '50%',
                                                    background: car.count > 0 ? '#22c55e' : '#ef4444',
                                                    boxShadow: `0 0 6px ${car.count > 0 ? '#22c55e' : '#ef4444'}`,
                                                    animation: car.count > 0 ? 'pulse 2s infinite' : 'none'
                                                }} />
                                                {car.count > 0 ? t('fleet.stock') : t('fleet.outOfStock')}
                                            </span>
                                        </p>


                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: '1rem' }}>
                                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff3b3b', animation: 'pulse 1.5s infinite' }} />
                                            <span style={{ fontWeight: 900, fontSize: '1.6rem', color: '#d4af37' }}>{car.price}</span>
                                            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', textDecoration: 'line-through' }}>{Math.round(car.price * 2)} DH</span>
                                        </div>

                                        <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1.2rem', flexWrap: 'wrap' }}>
                                            {(car.specs || []).slice(0, 3).map((s: any) => (
                                                <span key={L(s.label)} style={{ background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.5rem', borderRadius: 4, fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)' }}>
                                                    {L(s.value)}
                                                </span>
                                            ))}
                                        </div>


                                        <button
                                            onClick={() => { setBookingCar(car); setBookingDays(1); setCustomerName(''); setCustomerPhone(''); setShowPromoModal(false); }}
                                            style={{
                                                display: 'block', width: '100%', border: 'none', cursor: 'pointer',
                                                background: 'linear-gradient(45deg,#b8860b,#d4af37)', color: '#000',
                                                padding: '0.7rem', borderRadius: 8, fontWeight: 800, fontSize: '0.9rem',
                                                transition: 'all 0.3s'
                                            }}
                                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                                            onMouseLeave={e => e.currentTarget.style.transform = ''}
                                        >
                                            {t('fleet.book')}
                                        </button>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>
                </div>
            )}

            {/* ═══════════════════ CATALOG / GALLERY MODAL ═══════════════════ */}
            {galleryCar && galleryCar.images && galleryCar.images.length > 0 && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 10005,
                    background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(15px)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    padding: '2rem', animation: 'fadeIn 0.3s ease',
                }} onClick={() => setGalleryCar(null)}>

                    {/* Close Button */}
                    <button onClick={() => setGalleryCar(null)} style={{
                        position: 'absolute', top: '1.5rem', right: t('dir') === 'rtl' ? 'auto' : '1.5rem', left: t('dir') === 'rtl' ? '1.5rem' : 'auto',
                        background: 'rgba(255,255,255,0.1)', border: 'none',
                        width: 44, height: 44, borderRadius: '50%', color: '#fff',
                        fontSize: '1.5rem', cursor: 'pointer', transition: 'background 0.2s',
                        zIndex: 10010
                    }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}>
                        ✕
                    </button>

                    <h2 style={{ color: '#d4af37', fontSize: '1.8rem', fontWeight: 900, marginBottom: '1.5rem', textAlign: 'center' }}>
                        {L(galleryCar.name)}
                    </h2>


                    {/* Main Image View */}
                    <div style={{ position: 'relative', width: '100%', maxWidth: 900, height: '60vh', background: '#000', borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(212,175,55,0.2)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }} onClick={e => e.stopPropagation()}>
                        <img src={galleryCar.images[currentImgIndex]} alt="Car" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />

                        {galleryCar.images.length > 1 && (
                            <>
                                <button onClick={() => setCurrentImgIndex(i => i === 0 ? galleryCar.images.length - 1 : i - 1)} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.6)', border: 'none', width: 50, height: 50, borderRadius: '50%', color: '#fff', fontSize: '1.5rem', cursor: 'pointer' }}>◀</button>
                                <button onClick={() => setCurrentImgIndex(i => i === galleryCar.images.length - 1 ? 0 : i + 1)} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.6)', border: 'none', width: 50, height: 50, borderRadius: '50%', color: '#fff', fontSize: '1.5rem', cursor: 'pointer' }}>▶</button>
                            </>
                        )}
                        <div style={{ position: 'absolute', bottom: '1rem', left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.6)', padding: '0.3rem 0.8rem', borderRadius: 20, color: '#fff', fontSize: '0.8rem', fontWeight: 'bold' }}>
                            {currentImgIndex + 1} / {galleryCar.images.length}
                        </div>
                    </div>

                    {/* Thumbnails */}
                    <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1.5rem', maxWidth: 900, overflowX: 'auto', padding: '0.5rem 0' }} onClick={e => e.stopPropagation()}>
                        {galleryCar.images.map((img: string, idx: number) => (
                            <img
                                key={idx}
                                src={img}
                                alt={`Thumb ${idx}`}
                                onClick={() => setCurrentImgIndex(idx)}
                                style={{
                                    width: 80, height: 60, objectFit: 'cover', borderRadius: 8, cursor: 'pointer',
                                    border: idx === currentImgIndex ? '2px solid #d4af37' : '2px solid transparent',
                                    opacity: idx === currentImgIndex ? 1 : 0.5,
                                    transition: 'all 0.2s'
                                }}
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* ═══════════════════ BOOKING MODAL ═══════════════════ */}
            {bookingCar && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 10010,
                    background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(15px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '1.5rem', animation: 'fadeIn 0.3s ease',
                }} onClick={() => setBookingCar(null)}>

                    <div style={{
                        background: '#111', border: '1px solid rgba(212,175,55,0.3)',
                        borderRadius: 24, padding: '2.5rem 2rem', maxWidth: 450, width: '100%',
                        position: 'relative', boxShadow: '0 30px 60px rgba(0,0,0,0.8)',
                    }} onClick={e => e.stopPropagation()}>

                        <button onClick={() => setBookingCar(null)} style={{
                            position: 'absolute', top: '1.2rem', left: t('dir') === 'rtl' ? '1.2rem' : 'auto', right: t('dir') !== 'rtl' ? '1.2rem' : 'auto',
                            background: 'rgba(255,255,255,0.05)', border: 'none',
                            width: 32, height: 32, borderRadius: '50%', color: '#fff',
                            fontSize: '1rem', cursor: 'pointer', transition: 'background 0.2s',
                        }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                            ✕
                        </button>

                        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🎫</div>
                            <h2 style={{ fontWeight: 900, fontSize: '1.6rem', color: '#d4af37', marginBottom: '0.3rem' }}>{t('booking.title')}</h2>
                            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>{L(bookingCar.name)}</p>
                        </div>


                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.5rem' }}>{t('booking.name')}</label>
                                <input
                                    type="text"
                                    placeholder={t('booking.namePlh')}
                                    value={customerName}
                                    onChange={e => setCustomerName(e.target.value)}
                                    style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '0.8rem 1rem', color: '#fff', outline: 'none', transition: 'border 0.3s', textAlign: t('dir') === 'rtl' ? 'right' : 'left' }}
                                    onFocus={e => e.target.style.borderColor = '#d4af37'}
                                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.5rem' }}>{t('booking.phone')}</label>
                                <input
                                    type="text"
                                    placeholder="+212 ..."
                                    value={customerPhone}
                                    onChange={e => setCustomerPhone(e.target.value)}
                                    style={{
                                        width: '100%', background: 'rgba(255,255,255,0.05)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: 12, padding: '0.8rem 1rem',
                                        color: '#fff', fontSize: '1rem', outline: 'none',
                                        direction: 'ltr', textAlign: 'left'
                                    }}
                                    onFocus={e => e.target.style.borderColor = '#d4af37'}
                                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.5rem' }}>{t('booking.days')}</label>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <button
                                        onClick={() => setBookingDays(d => Math.max(1, d - 1))}
                                        style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', fontSize: '1.2rem' }}
                                    >−</button>
                                    <div style={{ flex: 1, textAlign: 'center', fontSize: '1.2rem', fontWeight: 800, color: '#d4af37' }}>{bookingDays} {lang === 'ar' ? 'يوم' : 'jours'}</div>
                                    <button
                                        onClick={() => setBookingDays(d => d + 1)}
                                        style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', fontSize: '1.2rem' }}
                                    >+</button>
                                </div>
                            </div>

                            <div style={{ background: 'rgba(212,175,55,0.05)', border: '1px dashed rgba(212,175,55,0.3)', borderRadius: 16, padding: '1.2rem', marginTop: '0.5rem', textAlign: 'center' }}>
                                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.3rem' }}>{t('booking.total')}</div>
                                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#d4af37' }}>{bookingCar.price * bookingDays} {t('fleet.perDay').split(' / ')[0]}</div>
                            </div>

                            <button
                                onClick={() => {
                                    if (!customerName || !customerPhone) {
                                        alert(t('booking.error'));
                                        return;
                                    }
                                    const msg = encodeURIComponent(t('booking.whatsapp')
                                        .replace('{car}', bookingCar.name)
                                        .replace('{name}', customerName)
                                        .replace('{phone}', customerPhone)
                                        .replace('{days}', bookingDays.toString())
                                        .replace('{price}', (bookingCar.price * bookingDays).toString())
                                    );
                                    window.open(`https://wa.me/${db.phones.phone1}?text=${msg}`, '_blank');
                                    setBookingCar(null);
                                }}
                                style={{
                                    marginTop: '0.5rem',
                                    padding: '1rem', borderRadius: 12, border: 'none',
                                    background: 'linear-gradient(45deg,#b8860b,#d4af37)', color: '#000',
                                    fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
                                    boxShadow: '0 10px 20px rgba(212,175,55,0.2)',
                                    transition: 'all 0.3s'
                                }}
                                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                                onMouseLeave={e => e.currentTarget.style.transform = ''}
                            >
                                {t('booking.submit')}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ═══════════════════ CSS KEYFRAMES & FONTS ═══════════════════ */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&family=Inter:wght@400;600;700;900&display=swap');
                @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
                @keyframes spinRing { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }
                @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.25} }
                @keyframes fadeIn { from{opacity:0} to{opacity:1} }
                @keyframes fadeInDown { from{opacity:0;transform:translateY(-16px)} to{opacity:1;transform:none} }
                @keyframes fadeInRight { from{opacity:0;transform:translateX(24px)} to{opacity:1;transform:none} }
                @keyframes fadeInLeft { from{opacity:0;transform:translateX(-24px)} to{opacity:1;transform:none} }
                @keyframes fadeInUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:none} }
                @keyframes bounceSmall { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
                @keyframes marquee { 0% { transform: translateX(5%) } 100% { transform: translateX(-5%) } }
                @keyframes marqueeMobile { 0% { transform: translateX(0) } 100% { transform: translateX(-50%) } }
                @keyframes glow { 0%,100%{ opacity: 1; transform: scale(1) } 50%{ opacity: 0.7; transform: scale(1.1) } }
                * { box-sizing: border-box; margin: 0; padding: 0; }

                html { scroll-behavior: smooth; }
                body { overflow-x: hidden; font-family: ${t('font')}; }
                ::-webkit-scrollbar { width: 6px; }
                ::-webkit-scrollbar-track { background: #0a0a0a; }
                ::-webkit-scrollbar-thumb { background: #d4af37; border-radius: 3px; }

                /* ─── RESPONSIVE OVERRIDES ─── */
                @media (max-width: 1024px) {
                  .hero-content { padding-top: 160px !important; }
                }

                @media (max-width: 900px) {
                  .desktop-nav { display: none !important; }
                  .mobile-toggle { display: flex !important; }
                  .process-line { display: none; }
                  
                  section { padding: 4rem 1.5rem !important; }
                  .hero-section { height: auto !important; min-height: 100vh !important; display: block !important; }
                  .hero-content { padding: 160px 1.5rem 80px !important; text-align: center; max-width: 100% !important; margin: 0 auto; }
                  .hero-content p { margin: 1.5rem auto !important; }
                  .hero-content .flex-container { justify-content: center !important; }
                  .hero-stats { justify-content: center !important; gap: 2rem !important; }


                  .fleet-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 0.8rem !important; }
                  .fleet-card { padding: 1rem !important; }
                  .fleet-card h3 { font-size: 1rem !important; }
                  .fleet-card .price-tag { font-size: 1.2rem !important; }
                  .fleet-card .btn-group { gap: 0.4rem !important; }
                  .fleet-card button { padding: 0.6rem !important; font-size: 0.8rem !important; }
                  
                  .services-grid { grid-template-columns: 1fr !important; }
                  .reviews-grid { grid-template-columns: 1fr !important; }
                  
                  .why-us-flex { flex-direction: column !important; gap: 2.5rem !important; }
                  .why-us-flex > div { flex: 1 1 100% !important; }
                  
                  .modal-content { padding: 2rem 1.2rem !important; }
                  .promo-grid { grid-template-columns: 1fr !important; }
                  .promo-modal-grid { grid-template-columns: 1fr !important; gap: 1rem !important; }
                }

                @media (min-width: 1200px) {
                  .promo-modal-grid { grid-template-columns: repeat(4, 1fr) !important; }
                }


                @media (max-width: 500px) {
                  h1 { font-size: 2.5rem !important; }
                  h2 { font-size: 1.8rem !important; }
                  .floating-wa { width: 50px !important; height: 50px !important; bottom: 1.5rem !important; }
                }
            `}</style>
        </div>
    );
}

