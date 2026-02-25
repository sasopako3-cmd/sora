import { useEffect, useRef, useState } from 'react';
import logo from './assets/logo.png';


const TRANSLATIONS = {
    ar: {
        dir: 'rtl',
        font: "'Cairo', sans-serif",
        nav: { fleet: 'الأسطول', services: 'الخدمات', reviews: 'الآراء', contact: 'اتصل بنا', bookNow: '📲 احجز الآن' },
        hero: {
            badge: '⭐⭐⭐⭐⭐ &nbsp;وكالة تأجير سيارات فاخرة وخدمة متميزة · طنجة، المغرب',
            title1: 'استأجر ببساطة.',
            title2: 'فخامة وخدمة استثنائية.',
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
            subtitle1: 'فخامة مُطلقة',
            subtitle2: 'وخدمة عملاء استثنائية',
            desc: 'في تانجيرينو كار، نحن لا نؤجر لك سيارة فقط، بل نصنع لك ذكريات لا تُنسى. يتم تنظيف وصيانة وتجهيز كل سيارة في أسطولنا الضخم بعناية فائقة قبل تسليمها إلى عملائنا الكرام.',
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
            about: 'تانجيرينو كار الرائدة في تأجير السيارات الفاخرة والاقتصادية في طنجة. نلتزم بتقديم أفضل تجربة لعملائنا منذ عام 2015.',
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
            address: '📍 طنجة، رقم 21، تجزئة بيليبو، بئر الشفاء'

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
            whatsapp: "مرحباً تانجيرينو كار!\n\nأود حجز سيارة: {car}\nالاسم الكامل: {name}\nرقم الهاتف: {phone}\nتاريخ الاستلام: {startDate}\nتاريخ الإرجاع: {endDate}\nمدة الإيجار: {days} يوم\nالمبلغ الإجمالي: {price} درهم\n\nبانتظار تأكيدكم.",
            generic: 'طلب حجز عام (تواصل معي)',
            startDate: 'تاريخ الاستلام',
            endDate: 'تاريخ الإرجاع (تلقائي)',
            daysLabel: 'عدد الأيام'
        }
    },

    fr: {
        dir: 'ltr',
        font: "'Inter', sans-serif",
        nav: { fleet: 'Flotte', services: 'Services', reviews: 'Avis', contact: 'Contact', bookNow: '📲 Réserver' },
        hero: {
            badge: '⭐⭐⭐⭐⭐ &nbsp;Location de voitures de luxe & service client exceptionnel · Tanger, Maroc',
            title1: 'Louez simplement.',
            title2: 'L\'excellence du luxe & du service.',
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
            modalDesc: "Ces véhicules bénéficient d'une réduction spéciale allant jusqu'à 50% pour les locations de plus de 5 jours.",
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
            subtitle1: 'Luxe & Service',
            subtitle2: 'Client Exceptionnel',
            desc: 'Chez Tangerino Car, nous ne louons pas seulement des voitures, nous créons des souvenirs. Chaque véhicule est minutieusement préparé.',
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
            about: 'Tangerino Car, leader de la location de voitures à Tanger. Engagement qualité depuis 2015.',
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
            address: '📍 Tanger, N°21, Lotissement Pilipo, Bir Chifa'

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
            whatsapp: "Bonjour Tangerino Car !\n\nJe souhaite réserver : {car}\nNom : {name}\nTéléphone : {phone}\nDate de départ : {startDate}\nDate de retour : {endDate}\nDurée : {days} jours\nTotal : {price} DH\n\nEn attente de confirmation.",
            generic: 'Demande de réservation',
            startDate: 'Date de départ',
            endDate: 'Date de retour (auto)',
            daysLabel: 'Durée (jours)'
        }
    },

    en: {
        dir: 'ltr',
        font: "'Inter', sans-serif",
        nav: { fleet: 'Fleet', services: 'Services', reviews: 'Reviews', contact: 'Contact', bookNow: '📲 Book Now' },
        hero: {
            badge: '⭐⭐⭐⭐⭐ &nbsp;Luxury Car Rental & Premier Customer Service · Tangier, Morocco',
            title1: 'Rent simply.',
            title2: 'Luxury & Top Service.',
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
            subtitle1: 'Luxury Cars &',
            subtitle2: 'Good Customer Service',
            desc: 'At Tangerino Car, we don\'t just rent cars, we create memories. Every vehicle is meticulously prepared.',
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
            about: 'Tangerino Car, the leading luxury and economy car rental agency in Tangier. Committed to excellence since 2015.',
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
            address: '📍 Tangier, N°21, Lotissement Pilipo, Bir Chifa'

        },
        booking: {
            title: 'Book a Car',
            name: 'Full Name',
            namePlh: 'Ex: John Doe',
            phone: 'Phone Number (WhatsApp)',
            phonePlh: 'Ex: +212 6...',
            days: 'Rental days',
            total: 'Estimated total',
            submit: 'Send via WhatsApp 🚀',
            error: 'Please fill all fields',
            whatsapp: "Hello Tangerino Car!\n\nI want to book: {car}\nFull name: {name}\nPhone: {phone}\nStart Date: {startDate}\nEnd Date: {endDate}\nDuration: {days} days\nTotal: {price} DH\n\nWaiting for confirmation.",
            generic: 'General booking request',
            startDate: 'Start Date',
            endDate: 'Return Date (auto)',
            daysLabel: 'Number of days'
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
        text: { ar: 'رينج روفر كانت مذهلة! الأسعار معقولة جداً بالنسبة لجودة الخدمة. تانجيرينو كار وكالة موثوقة حقاً.', fr: 'La Range Rover était magnifique! Prix très corrects pour la qualité.', en: 'The Range Rover was amazing! Prices are very reasonable for the quality.' }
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
    const [navVisible, setNavVisible] = useState(true);
    const lastScrollY = useRef(0);
    const [hovered, setHovered] = useState<number | null>(null);
    const [showPromoModal, setShowPromoModal] = useState(false);
    const [galleryCar, setGalleryCar] = useState<any>(null);
    const [bookingCar, setBookingCar] = useState<any>(null);
    const [customerName, setCustomerName] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [bookingDays, setBookingDays] = useState(1);
    const [currentImgIndex, setCurrentImgIndex] = useState(0);
    const [gallerySliding, setGallerySliding] = useState<'left' | 'right' | null>(null);
    const touchStartX = useRef<number>(0);
    const [bookingStartDate, setBookingStartDate] = useState(() => {
        const d = new Date(); d.setDate(d.getDate() + 1);
        return d.toISOString().split('T')[0];
    });
    const [bookingAge, setBookingAge] = useState('24');
    const [db, setDb] = useState<any>(null);
    const [lang, setLang] = useState<'ar' | 'fr' | 'en'>(() => {
        const saved = localStorage.getItem('nc_lang');
        if (saved && (saved === 'ar' || saved === 'fr' || saved === 'en')) return saved as any;

        // Auto-detect browser language
        const browserLang = navigator.language.toLowerCase();
        if (browserLang.startsWith('ar')) return 'ar';
        if (browserLang.startsWith('fr')) return 'fr';
        // Default to English if not Arabic or French
        return 'en';
    });
    const [currency, setCurrency] = useState<'MAD' | 'EUR'>('MAD');
    const [eurRate, setEurRate] = useState<number>(10.8);

    useEffect(() => {
        fetch('https://open.er-api.com/v6/latest/EUR')
            .then(r => r.json())
            .then(d => { if (d?.rates?.MAD) setEurRate(d.rates.MAD); })
            .catch(() => { });
    }, []);

    const formatPrice = (price: number) => {
        if (currency === 'EUR') return Math.round(price / eurRate).toString();
        return price.toString();
    };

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
        "ديزل / بنزين": { ar: "ديزل / بنزين", fr: "Diesel / Essence", en: "Diesel / Petrol" },
        "both_fuel": { ar: "ديزل / بنزين", fr: "Diesel / Essence", en: "Diesel / Petrol" },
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
        // Scroll logic (Smart Navbar: hide on scroll down, show on scroll up)
        const onScroll = () => {
            const currentScrollY = window.scrollY;

            // Solid background check
            setNavSolid(currentScrollY > 80);

            // Visibility check (hide if scrolling down and past threshold)
            if (currentScrollY > lastScrollY.current && currentScrollY > 120) {
                setNavVisible(false);
            } else {
                setNavVisible(true);
            }

            lastScrollY.current = currentScrollY;
            setScrollY(currentScrollY);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Keyboard navigation for gallery
    useEffect(() => {
        if (!galleryCar) return;
        const allImgs = [galleryCar.img, ...(galleryCar.images || [])].filter(Boolean);
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') navigateGallery('right', allImgs.length);
            if (e.key === 'ArrowLeft') navigateGallery('left', allImgs.length);
            if (e.key === 'Escape') setGalleryCar(null);
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [galleryCar, currentImgIndex]);

    const navigateGallery = (dir: 'left' | 'right', total: number) => {
        setGallerySliding(dir);
        setTimeout(() => {
            setCurrentImgIndex(prev => {
                if (dir === 'right') return prev === total - 1 ? 0 : prev + 1;
                return prev === 0 ? total - 1 : prev - 1;
            });
            setGallerySliding(null);
        }, 200);
    };

    const openGallery = (car: any, startIndex = 0) => {
        setGalleryCar(car);
        setCurrentImgIndex(startIndex);
    };

    // Loader if backend data hasn't arrived
    if (!db) return (
        <div style={{
            background: '#050505',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#e60000',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Grain/Stars effect */}
            <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '40px 40px' }} />

            <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', animation: 'fadeIn 1s ease' }}>
                <div style={{
                    width: 100, height: 100, margin: '0 auto 2rem',
                    padding: '10px', background: 'rgba(230,0,0,0.05)',
                    borderRadius: '24px', border: '1px solid rgba(230,0,0,0.2)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                    position: 'relative'
                }}>
                    <div style={{ position: 'absolute', inset: -5, borderRadius: '28px', border: '1px solid rgba(230,0,0,0.1)', animation: 'pulse 2s infinite' }} />
                    <img src={logo} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 0 10px rgba(230,0,0,0.4))' }} />
                </div>

                <h1 style={{
                    fontWeight: 900,
                    fontSize: '2.2rem',
                    letterSpacing: '1px',
                    marginBottom: '0.4rem',
                    lineHeight: 1.2,
                    textTransform: 'uppercase'
                }}>
                    {lang === 'ar' ? 'تانجيرينو كار' : 'Tangerino Car'}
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
                    background: 'linear-gradient(90deg, transparent, #e60000, transparent)',
                    margin: '0 auto 1.5rem',
                    animation: 'shimmer 2s infinite'
                }} />

                <div style={{
                    fontWeight: 700,
                    fontSize: '0.65rem',
                    letterSpacing: '2px',
                    color: 'rgba(230,0,0,0.6)',
                    textTransform: 'uppercase'
                }}>
                    Chargement...
                </div>
            </div>
        </div>
    );

    // Dynamic WhatsApp Function
    const WA_MSG = encodeURIComponent(lang === 'ar' ? "مرحباً تانجيرينو كار! أود حجز سيارة. ما هي المواعيد المتاحة؟" : "Bonjour Tangerino Car ! Je souhaite réserver une voiture. Quelles sont vos disponibilités ?");
    const WA = (phone = db.phones.phone1) => `https://wa.me/${phone}?text=${WA_MSG}`;
    const IG = 'https://www.instagram.com/location_de_voiture.a.tanger/';
    const FB = '#';

    return (
        <div dir={t('dir')} style={{ background: '#0a0a0a', color: '#fff', fontFamily: t('font'), overflowX: 'hidden' }}>
            {/* ═══════════════════ NAVBAR ═══════════════════ */}
            <nav style={{
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9991,
                background: navSolid ? 'rgba(8,8,8,0.97)' : 'transparent',
                backdropFilter: navSolid ? 'blur(24px)' : 'none',
                borderBottom: navSolid ? '1px solid rgba(230,0,0,0.12)' : 'none',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                transform: navVisible ? 'translateY(0)' : 'translateY(-100%)',
                opacity: navVisible ? 1 : 0
            }}>
                {/* PROMOTION BANNER */}
                {db?.promoCars?.length > 0 && (
                    <div onClick={() => setShowPromoModal(true)} style={{
                        background: 'linear-gradient(90deg, #b30000, #ff4d4d, #e60000, #ff4d4d, #b30000)',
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
                        boxShadow: '0 4px 30px rgba(230,0,0,0.3)',
                    }}>
                        <div style={{
                            background: '#000', color: '#e60000',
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
                            border: '1px solid rgba(230,0,0,0.2)',
                            boxShadow: navSolid ? '0 4px 15px rgba(0,0,0,0.4)' : 'none',
                            overflow: 'hidden'

                        }}>
                            <img
                                src={logo}
                                alt="Tangerino Car Logo"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'contain',
                                    filter: 'drop-shadow(0 4px 12px rgba(230,0,0,0.3))',
                                    transition: 'transform 0.3s ease'
                                }}
                                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                            />
                        </div>
                        {/* Brand Name - Hidden on mobile if logo is too big */}
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <div style={{ fontWeight: 900, fontSize: '1.25rem', letterSpacing: '0.5px', color: '#e60000', lineHeight: 1.2 }}>{lang === 'ar' ? 'تانجيرينو كار' : 'Tangerino Car'}</div>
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
                                onMouseEnter={e => (e.currentTarget.style.color = '#e60000')}
                                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}>
                                {label}
                            </a>
                        ))}

                        {/* Currency Switcher */}
                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                            <select
                                value={currency}
                                onChange={e => setCurrency(e.target.value as any)}
                                style={{
                                    background: 'transparent', color: '#e60000', border: 'none',
                                    fontWeight: 900, fontSize: '1rem', cursor: 'pointer',
                                    appearance: 'none', paddingRight: '1.2rem', outline: 'none',
                                    fontFamily: 'inherit'
                                }}
                            >
                                <option value="MAD" style={{ background: '#111', color: '#fff' }}>MAD</option>
                                <option value="EUR" style={{ background: '#111', color: '#fff' }}>EUR</option>
                            </select>
                            <span style={{ position: 'absolute', right: 0, pointerEvents: 'none', color: '#e60000', fontSize: '0.7rem' }}>▼</span>
                            <span style={{ margin: '0 0.8rem', color: 'rgba(255,255,255,0.2)' }}>|</span>
                        </div>

                        {/* Language Switcher */}
                        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', padding: '4px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            {(['ar', 'fr', 'en'] as const).map((l) => (
                                <button
                                    key={l}
                                    onClick={() => setLang(l)}
                                    style={{
                                        background: lang === l ? '#e60000' : 'transparent',
                                        color: lang === l ? '#fff' : '#fff',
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
                            background: 'linear-gradient(45deg,#b30000,#e60000)',
                            color: '#fff', padding: '0.6rem 1.4rem',
                            borderRadius: '8px', border: 'none',
                            fontWeight: 800, fontSize: '0.82rem',
                            cursor: 'pointer',
                            transition: 'all 0.3s', whiteSpace: 'nowrap',
                        }}
                            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(-2px)'; el.style.boxShadow = '0 8px 24px rgba(230,0,0,0.4)'; }}
                            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = ''; el.style.boxShadow = ''; }}>
                            {t('nav.bookNow')}
                        </button>

                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="mobile-toggle"
                        onClick={() => setMobileMenuOpen(true)}
                        style={{
                            display: 'none', background: 'rgba(230,0,0,0.1)', border: '1px solid rgba(230,0,0,0.3)',
                            width: 50, height: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
                        }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: 24 }}>
                            <div style={{ height: 2, background: '#e60000', width: '100%' }} />
                            <div style={{ height: 2, background: '#e60000', width: '80%', alignSelf: t('dir') === 'rtl' ? 'flex-start' : 'flex-end' }} />
                            <div style={{ height: 2, background: '#e60000', width: '100%' }} />
                        </div>
                    </button>

                </div>
            </nav>

            {/* Mobile Menu Drawer (Outside Nav to stay fixed) */}
            {mobileMenuOpen && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 10000,
                    background: '#040404',
                    padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column',
                    animation: 'slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    overflowY: 'auto'
                }}>
                    {/* TOP BAR */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                        <img src={logo} alt="Logo" style={{ height: 35, objectFit: 'contain' }} />
                        <button onClick={() => setMobileMenuOpen(false)} style={{
                            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                            width: 44, height: 44, borderRadius: 14, color: '#fff', fontSize: '1.4rem',
                            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>✕</button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                        {[
                            [t('nav.fleet'), '#flotte', '🏎️'],
                            [t('nav.services'), '#services', '⚙️'],
                            [t('nav.reviews'), '#avis', '⭐'],
                            [t('nav.contact'), '#contact', '📍']
                        ].map(([label, href, emoji]) => (
                            <a key={label} href={href} onClick={() => setMobileMenuOpen(false)} style={{
                                color: '#fff', textDecoration: 'none', fontSize: '1.4rem', fontWeight: 800,
                                padding: '0.8rem 1rem', borderRadius: 16, background: 'rgba(255,255,255,0.03)',
                                display: 'flex', alignItems: 'center', gap: '12px', border: '1px solid rgba(255,255,255,0.02)'
                            }}>
                                <span style={{ fontSize: '1.4rem' }}>{emoji}</span>
                                {label}
                            </a>
                        ))}

                        <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', margin: '1rem 0' }} />

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            {/* Currency Switcher Mobile */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                <label style={{ fontSize: '0.7rem', color: '#666', fontWeight: 800, textTransform: 'uppercase', paddingLeft: 4 }}>💵 {lang === 'ar' ? 'العملة' : 'Devise'}</label>
                                <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: '0.7rem', position: 'relative', border: '1px solid rgba(255,255,255,0.08)' }}>
                                    <select
                                        value={currency}
                                        onChange={e => setCurrency(e.target.value as any)}
                                        style={{
                                            background: 'transparent', color: '#fff', border: 'none',
                                            fontWeight: 900, fontSize: '0.9rem', cursor: 'pointer', width: '100%',
                                            appearance: 'none', outline: 'none', textAlign: 'center',
                                            fontFamily: 'inherit'
                                        }}
                                    >
                                        <option value="MAD" style={{ background: '#111', color: '#fff' }}>MAD (DH)</option>
                                        <option value="EUR" style={{ background: '#111', color: '#fff' }}>EUR (€)</option>
                                    </select>
                                    <span style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#e60000', fontSize: '0.6rem' }}>▼</span>
                                </div>
                            </div>

                            {/* Language Switcher Mobile */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                <label style={{ fontSize: '0.7rem', color: '#666', fontWeight: 800, textTransform: 'uppercase', paddingLeft: 4 }}>🌍 {lang === 'ar' ? 'اللغة' : 'Langue'}</label>
                                <div style={{ display: 'flex', gap: '4px', background: 'rgba(255,255,255,0.05)', padding: '4px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)' }}>
                                    {(['ar', 'fr', 'en'] as const).map((l) => (
                                        <button
                                            key={l}
                                            onClick={() => setLang(l)}
                                            style={{
                                                flex: 1, background: lang === l ? '#e60000' : 'transparent',
                                                color: '#fff', border: 'none',
                                                padding: '0.6rem 0', borderRadius: 8, fontWeight: 900, textTransform: 'uppercase',
                                                fontSize: '0.65rem'
                                            }}>
                                            {l}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <button onClick={() => { setBookingCar({ name: t('booking.generic'), price: 0 }); setBookingDays(1); setCustomerName(''); setCustomerPhone(''); setMobileMenuOpen(false); }} style={{
                            marginTop: '1.5rem', background: 'linear-gradient(45deg,#b30000,#e60000)',
                            color: '#fff', padding: '1.2rem', borderRadius: 16, border: 'none',
                            fontWeight: 900, fontSize: '1.1rem', textAlign: 'center', boxShadow: '0 15px 35px rgba(230,0,0,0.3)',
                            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
                        }}>
                            <span>📲</span> {t('nav.bookNow')}
                        </button>
                    </div>

                    <div style={{ marginTop: 'auto', paddingTop: '3rem', textAlign: 'center' }}>
                        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem', letterSpacing: 2, textTransform: 'uppercase' }}>
                            Premium Service • {new Date().getFullYear()}
                        </p>
                    </div>
                </div>
            )}

            {/* ═══════════════════ HERO ═══════════════════ */}
            <section ref={heroRef} className="hero-section" style={{ minHeight: '100vh', height: 'auto', position: 'relative', display: 'flex', alignItems: 'center', transition: 'all 0.3s' }}>
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url(/images/bugatti_hero.png)`,
                    backgroundSize: 'cover', backgroundPosition: 'center 40%',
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
                    paddingTop: 'clamp(120px, 20vh, 200px)',
                    paddingBottom: '160px',
                    width: '100%', maxWidth: 1000, margin: '0 auto',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
                    paddingRight: '1rem', paddingLeft: '1rem'
                }}>

                    <h1 style={{
                        fontWeight: 900, fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                        lineHeight: 1.1, marginBottom: '0.8rem',
                        animation: 'fadeInUp 0.8s ease both',
                        textShadow: '0 10px 30px rgba(0,0,0,0.5)',
                        textTransform: 'uppercase', letterSpacing: 2
                    }}>
                        <span style={{ color: '#fff' }}>{db?.storeName?.split(' ')[0] || 'TANGERINO'}</span>{' '}
                        <span style={{ color: '#e60000' }}>{db?.storeName?.split(' ').slice(1).join(' ') || 'CAR'}</span>
                    </h1>

                    <p style={{
                        fontSize: 'clamp(1.1rem, 3vw, 1.4rem)', color: '#fff',
                        fontWeight: 600, marginBottom: '3.5rem',
                        animation: 'fadeInUp 1s 0.2s ease both', textShadow: '0 2px 10px rgba(0,0,0,0.5)'
                    }}>
                        {t('hero.title2') || 'Le leader de location de voitures'}
                    </p>

                    {/* ── DATE SEARCH BAR IN HERO ── */}
                    <div style={{
                        background: 'rgba(255,255,255,0.95)',
                        borderRadius: 4, width: '100%', maxWidth: 900,
                        display: 'flex', alignItems: 'stretch', flexWrap: 'wrap',
                        boxShadow: '0 8px 40px rgba(0,0,0,0.3)',
                        animation: 'fadeInUp 1s 0.4s ease both',
                        overflow: 'hidden'
                    }}>
                        {/* Start Date */}
                        <div className="search-date-field" style={{ flex: 1, minWidth: 140, padding: '1rem 1.2rem', borderRight: '1px solid #ddd', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div style={{ fontSize: '0.75rem', color: '#e60000', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>
                                {lang === 'ar' ? 'تاريخ الاستلام' : lang === 'fr' ? 'DATE DÉPART' : 'START DATE'}
                            </div>
                            <input
                                type="date"
                                value={bookingStartDate}
                                min={new Date().toISOString().split('T')[0]}
                                onChange={e => setBookingStartDate(e.target.value)}
                                style={{ background: 'transparent', border: 'none', color: '#111', fontSize: '1.2rem', fontWeight: 800, outline: 'none', cursor: 'pointer', fontFamily: 'inherit', width: 'auto', textAlign: 'center' }}
                            />
                        </div>



                        {/* Age - Hidden on Mobile */}
                        <div className="search-age-field" style={{ flex: 1, minWidth: 120, padding: '1rem 1.2rem', borderRight: '1px solid #ddd', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div style={{ fontSize: '0.75rem', color: '#e60000', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>
                                {lang === 'ar' ? 'العمر' : lang === 'fr' ? 'VOTRE ÂGE' : 'YOUR AGE'}
                            </div>
                            <select
                                value={bookingAge}
                                onChange={e => setBookingAge(e.target.value)}
                                style={{ background: 'transparent', border: 'none', color: '#111', fontSize: '1.2rem', fontWeight: 800, outline: 'none', cursor: 'pointer', fontFamily: 'inherit', width: 'auto', textAlign: 'center', appearance: 'none' }}
                            >
                                {Array.from({ length: 80 - 18 + 1 }, (_, i) => i + 18).map(age => (
                                    <option key={age} value={age}>{age}</option>
                                ))}
                            </select>
                        </div>

                        {/* Search CTA */}
                        <button
                            className="search-btn-field"
                            onClick={() => document.getElementById('flotte')?.scrollIntoView({ behavior: 'smooth' })}
                            style={{
                                background: '#e60000', color: '#fff',
                                border: 'none', padding: '0 2rem', fontWeight: 900,
                                fontSize: '0.95rem', cursor: 'pointer', letterSpacing: 1,
                                flex: 1, minWidth: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                transition: 'all 0.2s', whiteSpace: 'nowrap',
                                height: 'auto'
                            }}
                            onMouseEnter={e => e.currentTarget.style.background = '#cc0000'}
                            onMouseLeave={e => e.currentTarget.style.background = '#e60000'}
                        >
                            {lang === 'ar' ? 'ابحث ←' : lang === 'fr' ? 'CHERCHER →' : 'SEARCH →'}
                        </button>
                    </div>
                </div>

                {/* Hero Stats (Bottom Strip) */}
                <div className="hero-stats-container" style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    padding: '2rem 1rem', display: 'flex', justifyContent: 'center', gap: 'clamp(2rem, 6vw, 6rem)',
                    flexWrap: 'wrap', zIndex: 3
                }}>
                    {[
                        [db?.stats?.clients || '3903', lang === 'ar' ? 'العملاء' : lang === 'fr' ? 'Clients' : 'Clients'],
                        [db?.stats?.vehicles || '45', lang === 'ar' ? 'المركبات' : lang === 'fr' ? 'Véhicules' : 'Vehicles'],
                        [db?.stats?.reservations || '9371', lang === 'ar' ? 'الحجوزات' : lang === 'fr' ? 'Réservations' : 'Reservations']
                    ].map(([v, l], i) => (
                        <div key={l} style={{
                            display: 'flex', alignItems: 'center', gap: 'clamp(2rem, 6vw, 6rem)'
                        }}>
                            {i > 0 && <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.2)' }} className="hide-on-mobile" />}
                            <div style={{ textAlign: 'center', animation: 'fadeIn 1s 0.8s ease both' }}>
                                <div style={{ fontWeight: 900, fontSize: '2.5rem', color: '#fff', lineHeight: 1 }}>{v}</div>
                                <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginTop: 4, fontWeight: 700 }}>{l}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ═══════════════════ FLEET ═══════════════════ */}
            <section id="flotte" style={{ padding: '7rem 2rem' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    {/* Heading */}
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <div style={{ color: '#e60000', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem' }}>— {t('fleet.title')} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,5vw,3.2rem)', marginBottom: '1rem' }}>
                            {t('fleet.subtitle1')}{' '}
                            <span style={{ background: 'linear-gradient(90deg,#b30000,#e60000)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{t('fleet.subtitle2')}</span>
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.4)', maxWidth: 600, margin: '0 auto', lineHeight: 1.7, fontSize: '1.05rem' }}>
                            {t('fleet.desc')}
                        </p>
                    </div>



                    {/* Grid */}
                    <div className="fleet-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.2rem' }}>
                        {[...db.fleet].sort((a: any, b: any) => {
                            const aIsPromo = db.promoCars.some((p: any) => p.name === a.name);
                            const bIsPromo = db.promoCars.some((p: any) => p.name === b.name);
                            if (aIsPromo && !bIsPromo) return -1;
                            if (!aIsPromo && bIsPromo) return 1;
                            return a.price - b.price;
                        }).map((car: any) => {
                            const promoData = db?.promoCars?.find((p: any) => L(p.name) === L(car.name));
                            const isPromo = !!promoData;

                            return (
                                <div key={car.id}
                                    className="fleet-card"
                                    style={{
                                        background: '#fff', borderRadius: 16,
                                        border: `1px solid ${hovered === car.id ? '#e60000' : '#e8e8e8'}`,
                                        overflow: 'hidden', cursor: 'default',
                                        display: 'flex', flexDirection: 'column', alignItems: 'stretch',
                                        boxShadow: hovered === car.id ? '0 8px 30px rgba(230,0,0,0.15)' : '0 2px 12px rgba(0,0,0,0.08)',
                                        transition: 'all 0.3s ease',
                                        height: '100%'
                                    }}
                                    onMouseEnter={() => setHovered(car.id)}
                                    onMouseLeave={() => setHovered(null)}
                                >
                                    {/* Vertical layout for 4-column symmetry */}
                                    <div className="fleet-card-img" style={{ width: '100%', height: 160, flexShrink: 0, position: 'relative', background: '#f7f7f7', overflow: 'hidden', cursor: car.img ? 'pointer' : 'default' }}
                                        onClick={() => car.img && openGallery(car, 0)}>
                                        {isPromo && promoData?.price && (
                                            <div className="promo-badge shimmer-bg" style={{
                                                position: 'absolute', top: 12, left: -35,
                                                background: 'linear-gradient(135deg, #b30000 0%, #ff3b3b 50%, #b30000 100%)',
                                                backgroundSize: '200% 100%',
                                                color: '#fff',
                                                fontSize: '0.65rem', fontWeight: 900,
                                                padding: '5px 40px',
                                                transform: 'rotate(-45deg)',
                                                zIndex: 5, textTransform: 'uppercase', letterSpacing: 1,
                                                boxShadow: '0 4px 15px rgba(255,0,0,0.4)',
                                                pointerEvents: 'none',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                border: '1px solid rgba(255,255,255,0.2)',
                                                animation: 'shimmer 2s infinite linear, pulse 2s infinite ease-in-out'
                                            }}>
                                                PROMO -{Math.round((1 - promoData.price / car.price) * 100)}%
                                            </div>
                                        )}
                                        {car.img
                                            ? <img src={car.img} alt={L(car.name)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            : <div style={{ width: '100%', height: '100%', minHeight: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ccc', fontSize: '2rem' }}>🚗</div>
                                        }
                                        {car.img && (
                                            <div style={{ position: 'absolute', bottom: 6, right: 6, background: 'rgba(0,0,0,0.55)', color: '#fff', fontSize: '0.6rem', padding: '2px 6px', borderRadius: 4, fontWeight: 700 }}>
                                                📷 {1 + (car.images?.length || 0)}
                                            </div>
                                        )}
                                    </div>

                                    {/* RIGHT: Info */}
                                    <div className="fleet-card-info" style={{ flex: 1, padding: '1rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                        {/* Top */}
                                        <div>
                                            <div className="header-flex" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                                                <h3 style={{ fontWeight: 900, fontSize: '1.15rem', color: '#111', margin: 0, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                                    {L(car.name)}
                                                </h3>
                                                <span className="avail-badge" style={{
                                                    display: 'flex', alignItems: 'center', gap: '6px',
                                                    background: car.count > 0 ? '#e6f4ea' : '#fce8e6',
                                                    color: car.count > 0 ? '#137333' : '#a50e0e',
                                                    fontSize: '0.8rem', fontWeight: 900, padding: '4px 12px', borderRadius: 20,
                                                    border: `1px solid ${car.count > 0 ? '#ceead6' : '#fad2cf'}`,
                                                    whiteSpace: 'nowrap', marginLeft: 6
                                                }}>
                                                    {car.count > 0 ? (lang === 'ar' ? 'متوفر' : lang === 'fr' ? 'Dispo' : 'Available') : (lang === 'ar' ? 'غير متوفر' : lang === 'fr' ? 'Indispo' : 'Unavailable')}
                                                    <span style={{
                                                        width: 8, height: 8, borderRadius: '50%',
                                                        background: car.count > 0 ? '#137333' : '#a50e0e',
                                                        animation: car.count > 0 ? 'pulseGreen 2s infinite' : 'none'
                                                    }}></span>
                                                </span>
                                            </div>
                                            {/* Stars */}
                                            <div className="stars-row" style={{ color: '#e60000', fontSize: '0.85rem', marginBottom: 8 }}>★★★★★</div>

                                            {/* Quick Specs */}
                                            <div className="specs-col" style={{ display: 'flex', flexDirection: 'column', gap: 3, fontSize: '0.82rem', color: '#444', marginBottom: 10 }}>
                                                <div>
                                                    <span style={{ color: '#888' }}>{lang === 'ar' ? 'الوقود:' : lang === 'fr' ? 'Carburant:' : 'Fuel:'}</span>{' '}
                                                    <strong>
                                                        {car.fuel === 'both' || car.fuel === 'diesel_petrol'
                                                            ? (lang === 'ar' ? 'ديزل / بنزين' : lang === 'fr' ? 'Diesel / Essence' : 'Diesel / Petrol')
                                                            : car.fuel === 'diesel'
                                                                ? (lang === 'ar' ? 'ديزل' : lang === 'fr' ? 'Diesel' : 'Diesel')
                                                                : (lang === 'ar' ? 'بنزين' : lang === 'fr' ? 'Essence' : 'Petrol')}
                                                    </strong>
                                                </div>
                                                {car.specs?.slice(0, 1).map((s: any) => (
                                                    <div key={L(s.label)}><span style={{ color: '#888' }}>{L(s.label)}:</span> <strong>{L(s.value)}</strong></div>
                                                ))}
                                                {car.clim && <div><span style={{ color: '#888' }}>Climatisation:</span> <strong>{car.clim}</strong></div>}
                                            </div>

                                            {/* Icons: places / valises / portes */}
                                            {(car.places || car.valises || car.portes) && (
                                                <div className="icons-row" style={{ display: 'flex', gap: 14, fontSize: '0.78rem', color: '#555', marginBottom: 10, flexWrap: 'wrap' }}>
                                                    {car.places && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span>👥</span> {car.places} Places</span>}
                                                    {car.valises && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span>💼</span> {car.valises} Valises</span>}
                                                    {car.portes && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span>🚘</span> {car.portes} Portes</span>}
                                                </div>
                                            )}
                                        </div>

                                        {/* Bottom: Price + Buttons */}
                                        <div>
                                            <div className="price-row" style={{ marginBottom: 10 }}>
                                                <span className="price-label" style={{ color: '#888', fontSize: '0.8rem' }}>À partir de </span>
                                                {isPromo && promoData?.price ? (
                                                    <>
                                                        <span className="price-val" style={{ fontWeight: 900, fontSize: '1.5rem', color: '#ff3b3b', textShadow: '0 0 10px rgba(255,59,59,0.5)', animation: 'pulseText 2s infinite' }}>{formatPrice(promoData.price)} {currency}</span>
                                                        <span style={{ color: '#aaa', fontSize: '0.9rem', textDecoration: 'line-through', marginLeft: 8 }}>{formatPrice(car.price)} {currency}</span>
                                                    </>
                                                ) : (
                                                    <span className="price-val" style={{ fontWeight: 900, fontSize: '1.5rem', color: '#e60000' }}>{formatPrice(car.price)} {currency}</span>
                                                )}
                                                <span className="price-unit" style={{ color: '#888', fontSize: '0.78rem' }}> par jour</span>
                                            </div>
                                            <div className="btn-row" style={{ display: 'flex', gap: 8 }}>
                                                <button
                                                    disabled={!car.count || car.count <= 0}
                                                    onClick={() => {
                                                        if (!car.count || car.count <= 0) return;
                                                        // Use promo price if available, otherwise original price
                                                        const finalPrice = isPromo && promoData?.price ? promoData.price : car.price;
                                                        setBookingCar({ ...car, price: finalPrice });
                                                        setBookingDays(isPromo ? 5 : 1);
                                                        setCustomerName('');
                                                        setCustomerPhone('');
                                                    }}
                                                    style={{
                                                        flex: 1, background: (!car.count || car.count <= 0) ? '#555' : '#e60000', color: '#fff',
                                                        border: 'none', padding: '0.65rem 1rem', borderRadius: 8,
                                                        fontWeight: 800, fontSize: '0.88rem', cursor: (!car.count || car.count <= 0) ? 'not-allowed' : 'pointer',
                                                        transition: 'all 0.2s', letterSpacing: 0.5,
                                                        opacity: (!car.count || car.count <= 0) ? 0.6 : 1
                                                    }}
                                                    onMouseEnter={e => { if (car.count > 0) e.currentTarget.style.background = '#c00000'; }}
                                                    onMouseLeave={e => { if (car.count > 0) e.currentTarget.style.background = '#e60000'; }}
                                                >
                                                    {(!car.count || car.count <= 0) ? (lang === 'ar' ? '🚫 غير متوفر' : lang === 'fr' ? '🚫 Indisponible' : '🚫 Unavailable') : (lang === 'ar' ? 'احجز الآن' : lang === 'fr' ? 'Choisissez la date' : 'Book Now')}
                                                </button>
                                                {car.img && (
                                                    <button
                                                        onClick={() => openGallery(car, 0)}
                                                        style={{ background: '#f5f5f5', color: '#555', border: '1px solid #ddd', padding: '0.65rem 0.9rem', borderRadius: 8, cursor: 'pointer', fontSize: '0.85rem', transition: 'all 0.2s' }}
                                                        onMouseEnter={e => { e.currentTarget.style.background = '#fde8e8'; e.currentTarget.style.color = '#e60000'; }}
                                                        onMouseLeave={e => { e.currentTarget.style.background = '#f5f5f5'; e.currentTarget.style.color = '#555'; }}
                                                        title="Voir les photos"
                                                    >📷</button>
                                                )}
                                                {db?.promoCars?.some((p: any) => L(p.name) === L(car.name)) && (
                                                    <button
                                                        onClick={() => setShowPromoModal(true)}
                                                        style={{ background: '#fff5f5', color: '#e60000', border: '1px solid #fca5a5', padding: '0.65rem 0.9rem', borderRadius: 8, cursor: 'pointer', fontSize: '0.85rem', animation: 'bounceSmall 2s infinite' }}
                                                        title="Promotion"
                                                    >🎁</button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════════ WHY US ═══════════════════ */}
            <section style={{ padding: '7rem 2rem', background: '#080808', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
                <div className="why-us-flex" style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: '4rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <div style={{ flex: '1 1 500px' }}>
                        <div style={{ color: '#e60000', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem' }}>— {t('whyUs.title')} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,5vw,3rem)', marginBottom: '1.5rem', lineHeight: 1.2 }}>
                            {t('whyUs.subtitle1')}<br />
                            <span style={{ background: 'linear-gradient(90deg,#b30000,#e60000)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{t('whyUs.subtitle2')}</span>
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
                                    <div style={{ fontWeight: 900, fontSize: '1.5rem', color: '#e60000', marginBottom: 4 }}>{v}</div>
                                    <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>{l}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div style={{ flex: '1 1 400px', position: 'relative' }}>
                        <div style={{ position: 'relative', borderRadius: 30, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }}>
                            <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80" alt="luxury" style={{ width: '100%', display: 'block' }} />
                        </div>
                        <div style={{ position: 'absolute', bottom: -20, left: t('dir') === 'rtl' ? 'auto' : -20, right: t('dir') === 'rtl' ? -20 : 'auto', background: 'linear-gradient(45deg,#b30000,#e60000)', padding: '1.5rem 2rem', borderRadius: 20, boxShadow: '0 20px 40px rgba(230,0,0,0.3)', color: '#fff', fontWeight: 900, fontSize: '1.2rem' }}>
                            {lang === 'ar' ? 'منذ 2015' : 'Since 2015'}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════ SERVICES ═══════════════════ */}
            <section id="services" style={{ padding: '7rem 2rem' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
                        <div style={{ color: '#e60000', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem' }}>— {t('services.title')} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,5vw,3rem)' }}>
                            {t('services.subtitle1')}<span style={{ color: '#e60000' }}>{t('services.subtitle2')}</span>
                        </h2>
                    </div>
                    <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(340px,1fr))', gap: '2rem' }}>
                        {SERVICES.map((s) => (
                            <div key={s.title.en} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '2.5rem', borderRadius: 24, transition: 'all 0.3s' }} onMouseEnter={e => { e.currentTarget.style.background = 'rgba(230,0,0,0.05)'; e.currentTarget.style.borderColor = 'rgba(230,0,0,0.2)'; e.currentTarget.style.transform = 'translateY(-5px)'; }} onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'none'; }}>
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
                        <div style={{ color: '#e60000', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem' }}>— {lang === 'ar' ? 'آراء العملاء' : 'Testimonials'} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,5vw,3rem)' }}>{lang === 'ar' ? 'ماذا يقولون عنا؟' : 'What our clients say'}</h2>
                    </div>
                    <div className="reviews-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(400px,1fr))', gap: '2rem' }}>
                        {TESTIMONIALS.map((r) => (
                            <div key={r.name.en} style={{ background: '#121212', padding: '2.5rem', borderRadius: 24, border: '1px solid rgba(255,255,255,0.04)', position: 'relative' }}>
                                <div style={{ color: '#e60000', fontSize: '1.2rem', marginBottom: '1rem' }}>{'★'.repeat(r.stars)}</div>
                                <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.7)', fontStyle: 'italic', marginBottom: '1.8rem' }}>"{r.text[lang]}"</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(45deg,#222,#444)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#e60000' }}>{r.name[lang][0]}</div>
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
                        <div style={{ color: '#e60000', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem' }}>— {t('process.title')} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,5vw,3rem)' }}>
                            {t('process.subtitle1')}<span style={{ color: '#e60000' }}>{t('process.subtitle2')}</span>
                        </h2>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '3rem', flexWrap: 'wrap', position: 'relative' }}>
                        <div className="process-line" style={{ position: 'absolute', top: '40px', left: '10%', right: '10%', height: '2px', background: 'rgba(230,0,0,0.1)', zIndex: 0 }} />
                        {PROCESS.map((p) => (
                            <div key={p.step} style={{ flex: '1 1 280px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                                <div style={{ width: 84, height: 84, borderRadius: 25, background: '#121212', border: '2px solid #e60000', color: '#e60000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', fontWeight: 900, margin: '0 auto 1.8rem', boxShadow: '0 10px 30px rgba(230,0,0,0.15)' }}>{p.step}</div>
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
                        <div style={{ color: '#e60000', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem' }}>— {t('faq.title')} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,5vw,3rem)' }}>{t('faq.subtitle1')}<span style={{ color: '#e60000' }}>{t('faq.subtitle2')}</span></h2>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                        {FAQS.map((f) => (
                            <details key={f.q.en} style={{ background: '#121212', borderRadius: 16, border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                                <summary style={{ padding: '1.5rem', fontWeight: 700, cursor: 'pointer', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    {f.q[lang]}
                                    <span style={{ color: '#e60000' }}>↓</span>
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
                background: 'linear-gradient(135deg,#0e0900,#1a0000,#0e0900)',
                borderTop: '1px solid rgba(230,0,0,0.18)', borderBottom: '1px solid rgba(230,0,0,0.18)',
            }}>
                <div style={{ maxWidth: 700, margin: '0 auto' }}>
                    <h2 style={{ fontWeight: 900, fontSize: 'clamp(1.8rem,4.5vw,3rem)', marginBottom: '0.8rem' }}>
                        {t('cta.title1')}<span style={{ color: '#e60000' }}>{t('cta.title2')}</span>{t('cta.title3')}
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
                                background: 'linear-gradient(45deg,#b30000,#e60000)', color: '#fff',
                                padding: '0.9rem 1.8rem', borderRadius: 10, textDecoration: 'none',
                                fontWeight: 800, fontSize: '1rem',
                                transition: 'all 0.3s',
                                direction: 'ltr', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center'
                            }}
                                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(-3px)'; el.style.boxShadow = '0 12px 28px rgba(230,0,0,0.4)'; }}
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
                    <div style={{ color: '#e60000', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1rem' }}>— {t('contact.title')} —</div>
                    <h2 style={{ fontWeight: 900, fontSize: 'clamp(1.8rem,4vw,2.8rem)', marginBottom: '0.8rem' }}>{t('contact.subtitle')}</h2>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '1.05rem' }}>
                        {t('contact.address')}
                    </p>
                </div>
                <div style={{ borderRadius: 22, overflow: 'hidden', border: '1px solid rgba(230,0,0,0.18)', boxShadow: '0 0 60px rgba(0,0,0,0.6)' }}>
                    <iframe
                        title="Localisation Tangerino Car"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3238.4111!2d-5.8245601!3d35.7433374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0b87bebf933e7f%3A0x36846f7a0ae8c1f7!2sTangerino%20cars!5e0!3m2!1sfr!2sma!4v1771878810444!5m2!1sfr!2sma"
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
                            <div style={{ fontWeight: 900, fontSize: '1.2rem', letterSpacing: '1px', color: '#e60000', lineHeight: 1.2 }}>{lang === 'ar' ? 'تانجيرينو كار' : 'Tangerino Car'}</div>
                            <div style={{ fontSize: '0.45rem', letterSpacing: '2px', color: 'rgba(255,255,255,0.25)', fontWeight: 700, textTransform: 'uppercase' }}>Luxury Car Rental - Tanger</div>
                        </div>
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.22)', fontSize: '0.8rem', letterSpacing: '2px' }}>{t('footer.about')}</div>
                    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {[[IG, lang === 'ar' ? '📸 إنستجرام' : '📸 Instagram'], [FB, lang === 'ar' ? '📘 فيسبوك' : '📘 Facebook'], [WA(), lang === 'ar' ? '📲 واتساب' : '📲 WhatsApp']]
                            .filter(([href]) => href !== '#')
                            .map(([href, label]) => (
                                <a key={label} href={href} target="_blank" rel="noreferrer" style={{ color: 'rgba(255,255,255,0.35)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.3s' }}
                                    onMouseEnter={e => (e.currentTarget.style.color = '#e60000')}
                                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}>
                                    {label}
                                </a>
                            ))}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.15)', fontSize: '0.8rem' }}>© 2026 {lang === 'ar' ? 'تانجيرينو كار' : 'Tangerino Car'} · {t('footer.rights')} · {lang === 'ar' ? 'طنجة، المغرب' : 'Tangier, Morocco'}</div>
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

                    <div className="promo-modal-content" style={{
                        background: '#111', border: '1px solid rgba(230,0,0,0.3)',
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

                        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎁</div>
                            <h2 style={{
                                fontWeight: 900, fontSize: 'clamp(1.5rem, 5vw, 2.2rem)',
                                background: 'linear-gradient(90deg, #ff4d4d, #e60000)',
                                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                                marginBottom: '0.5rem', textTransform: 'uppercase'
                            }}>{t('promo.modalTitle')}</h2>
                            <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 500, margin: '0 auto', lineHeight: 1.6 }}>
                                {t('promo.modalDesc')}
                            </p>
                        </div>

                        <div className="promo-modal-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4, 1fr)',
                            gap: '1.2rem',
                            animation: 'fadeInUp 1s ease both'
                        }}>            {db.promoCars.map((car: any, idx: number) => {
                            const normalCar = db?.fleet?.find((f: any) => L(f.name) === L(car.name));
                            const discountPercent = normalCar?.price ? Math.round((1 - car.price / normalCar.price) * 100) : 50;
                            const originalPrice = normalCar?.price || Math.round(car.price * 2);

                            return (
                                <div key={car.id} className="promo-card" style={{
                                    background: '#1a1a1a',
                                    borderRadius: 18,
                                    border: '1px solid rgba(230,0,0,0.15)',
                                    overflow: 'hidden',
                                    position: 'relative',
                                    display: 'flex', flexDirection: 'column',
                                    animation: `fadeInUp 0.6s ${idx * 0.1}s ease both`
                                }}>
                                    {/* Chic Promo Badge with Animation */}
                                    <div className="promo-badge shimmer-bg" style={{
                                        position: 'absolute', top: 18, right: -42,
                                        background: 'linear-gradient(135deg, #b30000 0%, #ff3b3b 50%, #b30000 100%)',
                                        backgroundSize: '200% 100%',
                                        color: '#fff',
                                        padding: '5px 45px', fontWeight: 900, fontSize: '0.7rem',
                                        transform: 'rotate(45deg)', zIndex: 10,
                                        boxShadow: '0 4px 20px rgba(255,0,0,0.5)',
                                        textTransform: 'uppercase', letterSpacing: '1px',
                                        pointerEvents: 'none',
                                        border: '1px solid rgba(255,255,255,0.2)',
                                        animation: 'shimmer 2s infinite linear, pulse 2s infinite ease-in-out'
                                    }}>
                                        PROMO -{discountPercent}%
                                    </div>

                                    <div className="promo-card-img" style={{ width: '100%', height: 180, flexShrink: 0 }}>
                                        <CarImageSlider mainImg={car.img} extraImages={car.images} />
                                    </div>
                                    <div className="promo-card-info" style={{ padding: '1.2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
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


                                        <div className="promo-price-box" style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: '0.8rem', background: 'rgba(230,0,0,0.05)', padding: '6px 10px', borderRadius: 10, border: '1px solid rgba(230,0,0,0.1)' }}>
                                            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#ff3b3b', animation: 'pulse 1.5s infinite' }} />
                                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                                <span style={{ fontWeight: 900, fontSize: '1.4rem', color: '#ff3b3b', lineHeight: 1 }}>{formatPrice(car.price)} {currency}</span>
                                                <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', textDecoration: 'line-through' }}>{formatPrice(originalPrice)} {currency}</span>
                                            </div>
                                        </div>

                                        <div className="specs-box" style={{ display: 'flex', gap: '0.4rem', marginBottom: '1.2rem', flexWrap: 'wrap' }}>
                                            {(car.specs || []).slice(0, 3).map((s: any) => (
                                                <span key={L(s.label)} style={{ background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.5rem', borderRadius: 4, fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)' }}>
                                                    {L(s.value)}
                                                </span>
                                            ))}
                                        </div>


                                        <button
                                            disabled={!car.count || car.count <= 0}
                                            onClick={() => {
                                                if (!car.count || car.count <= 0) return;
                                                setBookingCar(car);
                                                setBookingDays(5); // Promos always follow the 5-day rule
                                                setCustomerName('');
                                                setCustomerPhone('');
                                                setShowPromoModal(false);
                                            }}
                                            style={{
                                                display: 'block', width: '100%', border: 'none',
                                                cursor: (!car.count || car.count <= 0) ? 'not-allowed' : 'pointer',
                                                background: (!car.count || car.count <= 0) ? '#555' : 'linear-gradient(45deg,#b30000,#e60000)', color: '#fff',
                                                padding: '0.7rem', borderRadius: 8, fontWeight: 800, fontSize: '0.9rem',
                                                transition: 'all 0.3s',
                                                opacity: (!car.count || car.count <= 0) ? 0.6 : 1
                                            }}
                                            onMouseEnter={e => { if (car.count > 0) e.currentTarget.style.transform = 'scale(1.02)'; }}
                                            onMouseLeave={e => e.currentTarget.style.transform = ''}
                                        >
                                            {(!car.count || car.count <= 0) ? (lang === 'ar' ? '🚫 غير متوفر' : lang === 'fr' ? '🚫 Indisponible' : '🚫 Unavailable') : t('fleet.book')}
                                        </button>
                                    </div>
                                </div>
                            );
                        })}

                        </div>
                    </div>
                </div>
            )}

            {/* ═══════════════════ CATALOG / GALLERY MODAL ═══════════════════ */}
            {galleryCar && (() => {
                const allImgs = [galleryCar.img, ...(galleryCar.images || [])].filter(Boolean);
                return allImgs.length > 0 && (
                    <div style={{
                        position: 'fixed', inset: 0, zIndex: 10005,
                        background: 'rgba(0,0,0,0.97)', backdropFilter: 'blur(20px)',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                        padding: '1rem', animation: 'fadeIn 0.25s ease',
                    }} onClick={() => setGalleryCar(null)}>

                        {/* Close Button */}
                        <button onClick={() => setGalleryCar(null)} style={{
                            position: 'absolute', top: '1rem', right: '1rem',
                            background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.15)',
                            width: 44, height: 44, borderRadius: '50%', color: '#fff',
                            fontSize: '1.3rem', cursor: 'pointer', transition: 'all 0.2s',
                            zIndex: 10010
                        }} onMouseEnter={e => { e.currentTarget.style.background = 'rgba(230,0,0,0.4)'; }} onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; }}>✕</button>

                        {/* Car Name & Counter */}
                        <div style={{ textAlign: 'center', marginBottom: '1rem', zIndex: 1 }} onClick={e => e.stopPropagation()}>
                            <h2 style={{ color: '#e60000', fontSize: '1.6rem', fontWeight: 900, margin: 0 }}>{L(galleryCar.name)}</h2>
                            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', marginTop: 4 }}>
                                {currentImgIndex + 1} / {allImgs.length} &nbsp;·&nbsp;
                                <span style={{ fontSize: '0.75rem' }}>← → or tap arrows to navigate</span>
                            </div>
                        </div>

                        {/* Main Image Viewer */}
                        <div
                            style={{ position: 'relative', width: '100%', maxWidth: 1000, flex: '1 1 auto', maxHeight: '65vh', background: '#050505', borderRadius: 18, overflow: 'hidden', border: '1px solid rgba(230,0,0,0.15)', boxShadow: '0 30px 80px rgba(0,0,0,0.8)' }}
                            onClick={e => e.stopPropagation()}
                            onTouchStart={e => { touchStartX.current = e.touches[0].clientX; }}
                            onTouchEnd={e => {
                                const diff = touchStartX.current - e.changedTouches[0].clientX;
                                if (Math.abs(diff) > 50) navigateGallery(diff > 0 ? 'right' : 'left', allImgs.length);
                            }}
                        >
                            <img
                                key={currentImgIndex}
                                src={allImgs[currentImgIndex]}
                                alt={`${L(galleryCar.name)} - ${currentImgIndex + 1}`}
                                style={{
                                    width: '100%', height: '100%', objectFit: 'contain',
                                    animation: gallerySliding === 'right' ? 'slideOutLeft 0.2s ease' : gallerySliding === 'left' ? 'slideOutRight 0.2s ease' : 'slideIn 0.25s ease',
                                }}
                            />

                            {allImgs.length > 1 && (<>
                                <button
                                    onClick={() => navigateGallery('left', allImgs.length)}
                                    style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.1)', width: 52, height: 52, borderRadius: '50%', color: '#fff', fontSize: '1.4rem', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(230,0,0,0.7)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.7)'; }}
                                >‹</button>
                                <button
                                    onClick={() => navigateGallery('right', allImgs.length)}
                                    style={{ position: 'absolute', right: '0.8rem', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.1)', width: 52, height: 52, borderRadius: '50%', color: '#fff', fontSize: '1.4rem', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(230,0,0,0.7)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.7)'; }}
                                >›</button>
                            </>)}

                            {/* Dot indicators */}
                            {allImgs.length > 1 && (
                                <div style={{ position: 'absolute', bottom: '0.8rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 6 }}>
                                    {allImgs.map((_: string, idx: number) => (
                                        <div key={idx} onClick={() => setCurrentImgIndex(idx)} style={{ width: idx === currentImgIndex ? 20 : 8, height: 8, borderRadius: 4, background: idx === currentImgIndex ? '#e60000' : 'rgba(255,255,255,0.3)', cursor: 'pointer', transition: 'all 0.3s' }} />
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Thumbnail Strip */}
                        {allImgs.length > 1 && (
                            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1rem', maxWidth: 1000, overflowX: 'auto', padding: '0.4rem 0', width: '100%' }} onClick={e => e.stopPropagation()}>
                                {allImgs.map((img: string, idx: number) => (
                                    <img
                                        key={idx}
                                        src={img}
                                        alt={`Thumb ${idx}`}
                                        onClick={() => setCurrentImgIndex(idx)}
                                        style={{
                                            flexShrink: 0,
                                            width: 90, height: 62, objectFit: 'cover', borderRadius: 10, cursor: 'pointer',
                                            border: idx === currentImgIndex ? '2.5px solid #e60000' : '2.5px solid transparent',
                                            opacity: idx === currentImgIndex ? 1 : 0.45,
                                            transition: 'all 0.25s',
                                            transform: idx === currentImgIndex ? 'scale(1.06)' : 'scale(1)',
                                        }}
                                    />
                                ))}
                            </div>
                        )}

                        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.72rem', marginTop: '0.8rem' }}>Click outside to close</p>
                    </div>
                );
            })()}


            {/* ═══════════════════ BOOKING MODAL ═══════════════════ */}
            {bookingCar && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 10010,
                    background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(15px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '0.5rem', animation: 'fadeIn 0.3s ease',
                }} onClick={() => setBookingCar(null)}>

                    <div style={{
                        background: '#111', border: '1px solid rgba(230,0,0,0.3)',
                        borderRadius: 18, padding: '0.8rem 1.2rem', maxWidth: 400, width: '100%',
                        position: 'relative', boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
                        maxHeight: '95vh', overflowY: 'auto',
                    }} onClick={e => e.stopPropagation()}>

                        <button onClick={() => setBookingCar(null)} style={{
                            position: 'absolute', top: '0.6rem', right: t('dir') === 'rtl' ? 'auto' : '0.6rem', left: t('dir') === 'rtl' ? '0.6rem' : 'auto',
                            background: 'rgba(255,255,255,0.05)', border: 'none',
                            width: 26, height: 26, borderRadius: '50%', color: '#fff',
                            fontSize: '0.8rem', cursor: 'pointer', transition: 'background 0.2s',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                            ✕
                        </button>

                        <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
                            <div style={{ fontSize: '1.4rem', marginBottom: '0.15rem' }}>🎫</div>
                            <h2 style={{ fontWeight: 900, fontSize: '1.1rem', color: '#e60000', marginBottom: '0.1rem' }}>{t('booking.title')}</h2>
                            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', margin: 0 }}>{L(bookingCar.name)}</p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                            {/* Name & Phone side by side */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.2rem' }}>{t('booking.name')}</label>
                                    <input
                                        type="text" placeholder={t('booking.namePlh')}
                                        value={customerName} onChange={e => setCustomerName(e.target.value)}
                                        style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '0.4rem 0.6rem', color: '#fff', fontSize: '0.8rem', outline: 'none', transition: 'border 0.3s', textAlign: t('dir') === 'rtl' ? 'right' : 'left' }}
                                        onFocus={e => e.target.style.borderColor = '#e60000'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.2rem' }}>{t('booking.phone')}</label>
                                    <input
                                        type="text" placeholder="+212 ..." value={customerPhone}
                                        onChange={e => setCustomerPhone(e.target.value)}
                                        style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '0.4rem 0.6rem', color: '#fff', fontSize: '0.8rem', outline: 'none', direction: 'ltr', textAlign: 'left' }}
                                        onFocus={e => e.target.style.borderColor = '#e60000'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                                    />
                                </div>
                            </div>

                            {/* Start Date */}
                            <div>
                                <label style={{ display: 'block', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.2rem' }}>
                                    📅 {t('booking.startDate')}
                                </label>
                                <input
                                    type="date"
                                    value={bookingStartDate}
                                    min={new Date().toISOString().split('T')[0]}
                                    onChange={e => setBookingStartDate(e.target.value)}
                                    style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '0.4rem 0.6rem', color: '#fff', fontSize: '0.8rem', outline: 'none', direction: 'ltr', colorScheme: 'dark' }}
                                    onFocus={e => e.target.style.borderColor = '#e60000'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                                />
                            </div>

                            {/* Number of Days */}
                            <div>
                                <label style={{ display: 'block', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.2rem' }}>{t('booking.daysLabel') || t('booking.days')}</label>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem', flexDirection: t('dir') === 'rtl' ? 'row' : 'row-reverse' }}>
                                    <button onClick={() => setBookingDays(d => Math.max(db?.promoCars?.some((p: any) => L(p.name) === L(bookingCar?.name)) ? 5 : 1, d + 1))} style={{ width: 34, height: 34, borderRadius: 8, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                                    <div style={{ flex: 1, textAlign: 'center', fontSize: '1.15rem', fontWeight: 900, color: '#e60000', direction: 'rtl' }}>{Math.max(db?.promoCars?.some((p: any) => L(p.name) === L(bookingCar?.name)) ? 5 : 1, bookingDays)} {lang === 'ar' ? 'يوم' : 'jours'}</div>
                                    <button onClick={() => {
                                        const isPromo = db?.promoCars?.some((p: any) => L(p.name) === L(bookingCar?.name));
                                        const minDays = isPromo ? 5 : 1;
                                        setBookingDays(d => Math.max(minDays, d - 1));
                                    }} style={{ width: 34, height: 34, borderRadius: 8, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                                </div>
                                {db?.promoCars?.some((p: any) => L(p.name) === L(bookingCar?.name)) && (
                                    <div style={{ color: '#ff3b3b', fontSize: '0.65rem', marginTop: '0.2rem', textAlign: 'center', fontWeight: 700 }}>
                                        {lang === 'ar' ? '* العرض الترويجي يتطلب كراء 5 أيام على الأقل' : '* La promotion nécessite un minimum de 5 jours'}
                                    </div>
                                )}
                            </div>

                            {/* Date summary + Price in one row */}
                            {(() => {
                                const endD = new Date(bookingStartDate);
                                endD.setDate(endD.getDate() + bookingDays);
                                const endStr = endD.toLocaleDateString(lang === 'ar' ? 'ar-MA' : lang === 'fr' ? 'fr-FR' : 'en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
                                const startStr = new Date(bookingStartDate).toLocaleDateString(lang === 'ar' ? 'ar-MA' : lang === 'fr' ? 'fr-FR' : 'en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
                                return (
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem' }}>
                                        <div style={{ background: 'rgba(230,0,0,0.04)', border: '1px solid rgba(230,0,0,0.2)', borderRadius: 10, padding: '0.5rem 0.6rem' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                                                <div style={{ textAlign: 'center', flex: 1 }}>
                                                    <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.35)', fontWeight: 800, textTransform: 'uppercase', marginBottom: 1 }}>
                                                        {lang === 'ar' ? 'الاستلام' : lang === 'fr' ? 'Départ' : 'Start'}
                                                    </div>
                                                    <div style={{ fontWeight: 800, color: '#e60000', fontSize: '0.68rem' }}>{startStr}</div>
                                                </div>
                                                <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.8rem' }}>→</div>
                                                <div style={{ textAlign: 'center', flex: 1 }}>
                                                    <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.35)', fontWeight: 800, textTransform: 'uppercase', marginBottom: 1 }}>
                                                        {lang === 'ar' ? 'الإرجاع' : lang === 'fr' ? 'Retour' : 'Return'}
                                                    </div>
                                                    <div style={{ fontWeight: 800, color: '#fff', fontSize: '0.68rem' }}>{endStr}</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div style={{ background: 'rgba(230,0,0,0.05)', border: '1px dashed rgba(230,0,0,0.3)', borderRadius: 10, padding: '0.5rem 0.6rem', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                            <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.1rem' }}>{t('booking.total')}</div>
                                            <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#e60000' }}>{formatPrice(bookingCar.price * bookingDays)} {currency}</div>
                                        </div>
                                    </div>
                                );
                            })()}

                            <button
                                onClick={() => {
                                    if (!customerName || !customerPhone) { alert(t('booking.error')); return; }
                                    const isPromo = db?.promoCars?.some((p: any) => L(p.name) === L(bookingCar?.name));
                                    const actualDays = Math.max(isPromo ? 5 : 1, bookingDays);
                                    const endD = new Date(bookingStartDate);
                                    endD.setDate(endD.getDate() + actualDays);
                                    const fmtDate = (d: Date) => d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
                                    const msg = encodeURIComponent(t('booking.whatsapp')
                                        .replace('{car}', L(bookingCar.name))
                                        .replace('{name}', customerName)
                                        .replace('{phone}', customerPhone)
                                        .replace('{startDate}', fmtDate(new Date(bookingStartDate)))
                                        .replace('{endDate}', fmtDate(endD))
                                        .replace('{days}', bookingDays.toString())
                                        .replace('{price}', `${formatPrice(bookingCar.price * bookingDays)} ${currency}`)
                                    );
                                    window.open(`https://wa.me/${db.phones.phone1}?text=${msg}`, '_blank');
                                    setBookingCar(null);
                                }}
                                style={{ padding: '0.6rem', borderRadius: 10, border: 'none', background: 'linear-gradient(45deg,#b30000,#e60000)', color: '#fff', fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer', boxShadow: '0 6px 14px rgba(230,0,0,0.2)', transition: 'all 0.3s' }}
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
                @keyframes slideIn { from{opacity:0;transform:scale(0.97)} to{opacity:1;transform:scale(1)} }
                @keyframes slideOutLeft { from{opacity:1;transform:translateX(0)} to{opacity:0;transform:translateX(-40px)} }
                @keyframes slideOutRight { from{opacity:1;transform:translateX(0)} to{opacity:0;transform:translateX(40px)} }
                * { box-sizing: border-box; margin: 0; padding: 0; }

                html { scroll-behavior: smooth; }
                body { overflow-x: hidden; font-family: ${t('font')}; }
                ::-webkit-scrollbar { width: 6px; }
                ::-webkit-scrollbar-track { background: #0a0a0a; }
                ::-webkit-scrollbar-thumb { background: #e60000; border-radius: 3px; }

                /* ─── RESPONSIVE OVERRIDES ─── */
                @media (max-width: 1024px) {
                  .hero-content { padding-top: 160px !important; }
                }

                @media (max-width: 900px) {
                  .desktop-nav { display: none !important; }
                  .mobile-toggle { display: flex !important; }
                  .process-line { display: none; }
                  
                  section { padding: 3rem 0.8rem !important; }
                  .hero-section { height: auto !important; min-height: 100vh !important; display: block !important; }
                  .hero-content { padding: 160px 1.5rem 80px !important; text-align: center; max-width: 100% !important; margin: 0 auto; }
                  .hero-content p { margin: 1.5rem auto !important; }
                  .hero-content .flex-container { justify-content: center !important; }
                  .hero-stats { justify-content: center !important; gap: 2rem !important; }
                   .hero-stats-container { position: relative !important; margin-top: 3rem !important; padding-bottom: 5rem !important; gap: 1rem !important; }
                   .hero-stats-container div div:first-of-type { font-size: 1.8rem !important; }
                   .hero-stats-container div div:last-of-type { font-size: 0.75rem !important; }
                   .hero-content { padding-bottom: 0 !important; }


                   .fleet-grid { grid-template-columns: 1fr 1fr !important; gap: 0.6rem !important; }
                   .fleet-card { flex-direction: column !important; padding: 0 !important; height: 100% !important; }
                   .fleet-card-img { width: 100% !important; height: 110px !important; }
                   .fleet-card-info { padding: 0.6rem !important; flex: 1 !important; display: flex !important; flexDirection: column !important; }
                   .fleet-card-info .header-flex { flex-direction: column !important; align-items: flex-start !important; gap: 4px !important; }
                   .fleet-card-info h3 { font-size: 0.8rem !important; min-height: 2.2em !important; display: -webkit-box !important; -webkit-line-clamp: 2 !important; -webkit-box-orient: vertical !important; overflow: hidden !important; line-height: 1.1 !important; }
                   .fleet-card-info .avail-badge { font-size: 0.5rem !important; padding: 2px 6px !important; margin: 0 !important; width: fit-content !important; }
                   .fleet-card-info .avail-badge span { width: 6px !important; height: 6px !important; }
                   .fleet-card-info .stars-row { font-size: 0.6rem !important; margin-bottom: 3px !important; }
                   .fleet-card-info .specs-col { font-size: 0.6rem !important; gap: 1px !important; margin-bottom: 5px !important; }
                   .fleet-card-info .icons-row { font-size: 0.6rem !important; gap: 6px !important; margin-bottom: 8px !important; }
                   .fleet-card-info .price-row { margin-bottom: 6px !important; }
                   .fleet-card-info .price-row .price-label { font-size: 0.55rem !important; display: block !important; }
                   .fleet-card-info .price-row .price-val { font-size: 1rem !important; }
                   .fleet-card-info .price-row .price-unit { font-size: 0.55rem !important; }
                   .fleet-card-info .btn-row { gap: 4px !important; margin-top: auto !important; }
                   .fleet-card-info .btn-row button { padding: 0.5rem 0.3rem !important; font-size: 0.65rem !important; border-radius: 6px !important; height: 32px !important; display: flex !important; align-items: center !important; justify-content: center !important; }
                   input[type="date"] { color-scheme: dark; }
                  
                   .services-grid { grid-template-columns: 1fr !important; }
                   .reviews-grid { grid-template-columns: 1fr !important; }
                   
                   .promo-modal-grid { grid-template-columns: 1fr 1fr !important; gap: 0.6rem !important; }
                   .promo-card { height: 100% !important; }
                   .promo-card-img { height: 110px !important; }
                   .promo-card-info { padding: 0.6rem !important; }
                   .promo-card-info h3 { font-size: 0.82rem !important; min-height: 2.4em !important; line-height: 1.2 !important; margin-bottom: 4px !important; display: -webkit-box !important; -webkit-line-clamp: 2 !important; -webkit-box-orient: vertical !important; overflow: hidden !important; }
                   .promo-card-info p { font-size: 0.65rem !important; margin-bottom: 8px !important; }
                   .promo-card-info .promo-price-box { margin-bottom: 8px !important; gap: 4px !important; }
                   .promo-card-info .promo-price-box span:nth-of-type(2) { font-size: 1rem !important; }
                   .promo-card-info .promo-price-box span:nth-of-type(3) { font-size: 0.65rem !important; }
                   .promo-card-info .specs-box { display: none !important; }
                   .promo-card-info button { padding: 0.6rem !important; font-size: 0.7rem !important; margin-top: auto !important; }
                   .promo-badge { font-size: 0.5rem !important; padding: 2px 20px !important; top: 10px !important; right: -25px !important; }
                   
                   .why-us-flex { flex-direction: column !important; gap: 2.5rem !important; }
                  .why-us-flex > div { flex: 1 1 100% !important; }
                  
                   .modal-content { padding: 2rem 1.2rem !important; }
                   .promo-modal-content { padding: 2rem 1rem !important; }
                   .promo-grid { grid-template-columns: 1fr !important; }
                  .search-age-field { display: none !important; }
                  .search-date-field { flex: 1 1 100% !important; border-right: none !important; border-bottom: 1px solid #ddd !important; padding: 1rem !important; }
                  .search-btn-field { flex: 1 1 100% !important; padding: 1.2rem !important; }
                }

                @media (min-width: 1200px) {
                  .fleet-grid { grid-template-columns: repeat(4, 1fr) !important; }
                  .promo-modal-grid { grid-template-columns: repeat(4, 1fr) !important; }
                }


                @media (max-width: 500px) {
                  h1 { font-size: 2.5rem !important; }
                  h2 { font-size: 1.8rem !important; }
                  .floating-wa { width: 50px !important; height: 50px !important; bottom: 1.5rem !important; }
                }

                @keyframes pulseGreen {
                  0% { box-shadow: 0 0 0 0 rgba(19, 115, 51, 0.7); }
                  70% { box-shadow: 0 0 0 6px rgba(19, 115, 51, 0); }
                  100% { box-shadow: 0 0 0 0 rgba(19, 115, 51, 0); }
                }

                @keyframes pulseText {
                  0% { opacity: 1; transform: scale(1); }
                  50% { opacity: 0.8; transform: scale(1.02); }
                  100% { opacity: 1; transform: scale(1); }
                }

                @keyframes slideInRight {
                  from { transform: translateX(100%); opacity: 0; }
                  to { transform: translateX(0); opacity: 1; }
                }

                @keyframes shimmer {
                  0% { background-position: 100% 0; }
                  100% { background-position: -100% 0; }
                }

                .shimmer-bg {
                  animation: shimmer 3s linear infinite;
                }

                @keyframes fadeIn {
                  from { opacity: 0; }
                  to { opacity: 1; }
                }

                @keyframes pulse {
                  0% { transform: scale(1); opacity: 1; }
                  50% { transform: scale(1.1); opacity: 0.8; }
                  100% { transform: scale(1); opacity: 1; }
                }

                @keyframes bounceSmall {
                  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
                  40% { transform: translateY(-4px); }
                  60% { transform: translateY(-2px); }
                }

            `}</style>
        </div>
    );
}

