import { useEffect, useRef, useState } from 'react';
import logo from './assets/logo.png';


const TRANSLATIONS = {
    ar: {
        dir: 'rtl',
        font: "'Cairo', sans-serif",
        nav: { fleet: 'الأسطول', services: 'الخدمات', reviews: 'الآراء', contact: 'اتصل بنا', bookNow: '📲 احجز الآن' },
        bookingStepper: {
            step1: 'المكتب',
            step2: 'المركبة',
            step3: 'الحماية',
            step4: 'إضافات',
            step5: 'مراجعة'
        },
        hero: {
            badge: '⭐⭐⭐⭐⭐ &nbsp;وكالة تأجير سيارات فاخرة وخدمة متميزة · طنجة، المغرب',
            title1: 'استأجر ببساطة.',
            title2: 'Nour Coches لفخامة الإقامة.',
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
            subtitle2: 'Nour Coches هي اختيارك',
            desc: 'في Nour Coches، نحن لا نؤجر لك سيارة فقط، بل نصنع لك ذكريات لا تُنسى. يتم تنظيف وصيانة وتجهيز كل سيارة في أسطولنا الضخم بعناية فائقة قبل تسليمها إلى عملائنا الكرام.',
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
            about: 'Nour Coches الرائدة في تأجير السيارات الفاخرة والاقتصادية في طنجة. نلتزم بتقديم أفضل تجربة لعملائنا منذ عام 2015.',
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
            whatsapp: "مرحباً Nour Coches!\n\nأود حجز سيارة: {car}\nالاسم الكامل: {name}\nرقم الهاتف: {phone}\nتاريخ الاستلام: {startDate}\nتاريخ الإرجاع: {endDate}\nمدة الإيجار: {days} يوم\nالمبلغ الإجمالي: {price} درهم\n\nبانتظار تأكيدكم.",
            generic: 'طلب حجز عام (تواصل معي)',
            startDate: 'تاريخ الاستلام',
            endDate: 'تاريخ الإرجاع (تلقائي)',
            daysLabel: 'عدد الأيام'
        }
    },

    fr: {
        dir: 'ltr',
        font: "'Inter', sans-serif",
        nav: { fleet: 'ALQUILAR COCHE', services: 'SERVICES', reviews: 'AVIS', contact: 'CONTACT', bookNow: '📲 RÉSERVER' },
        bookingStepper: {
            step1: 'Oficina',
            step2: 'Vehículo',
            step3: 'Protección',
            step4: 'Extras',
            step5: 'Revisar'
        },
        hero: {
            badge: '⭐⭐⭐⭐⭐ &nbsp;Location de voitures de luxe & service client exceptionnel · Tanger, Maroc',
            title1: 'Louez simplement.',
            title2: 'L\'excellence Nour Coches.',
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
            subtitle2: 'Nour Coches Exclusive',
            desc: 'Chez Nour Coches, nous ne louons pas seulement des voitures, nous créons des souvenirs. Chaque véhicule est minutieusement préparé.',
            cta: 'Contactez-nous 📞',
            cars: 'Voitures dispos',
            clients: 'Clients satisfaits',
            support: 'Support 24/7',
            rating: 'Note globale'
        },
        services: { title: 'NOS SERVICES', subtitle1: 'Service ', subtitle2: 'Exceptionnel' },
        process: { title: 'COMMENT Çا MARCHE?', subtitle1: 'Processus simple en ', subtitle2: '3 Étapes' },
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
            whatsapp: "Bonjour Nour Coches !\n\nJe souhaite réserver : {car}\nNom : {name}\nTéléphone : {phone}\nDate de départ : {startDate}\nDate de retour : {endDate}\nDurée : {days} jours\nTotal : {price} DH\n\nEn attente de confirmation.",
            generic: 'Demande de réservation',
            startDate: 'Date de départ',
            endDate: 'Date de retour (auto)',
            daysLabel: 'Durée (jours)'
        }
    },

    en: {
        dir: 'ltr',
        font: "'Inter', sans-serif",
        nav: { fleet: 'RENT A CAR', services: 'SERVICES', reviews: 'REVIEWS', contact: 'CONTACT', bookNow: '📲 BOOK NOW' },
        bookingStepper: {
            step1: 'Office',
            step2: 'Vehicle',
            step3: 'Protection',
            step4: 'Extras',
            step5: 'Review'
        },
        hero: {
            badge: '⭐⭐⭐⭐⭐ &nbsp;Luxury Car Rental & Premier Customer Service · Tangier, Morocco',
            title1: 'Rent simply.',
            title2: 'Nour Coches Luxury.',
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
            subtitle2: 'Nour Coches Quality',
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
            whatsapp: "Hello Nour Coches!\n\nI want to book: {car}\nFull name: {name}\nPhone: {phone}\nStart Date: {startDate}\nEnd Date: {endDate}\nDuration: {days} days\nTotal: {price} DH\n\nWaiting for confirmation.",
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

const NC_API = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' ? 'http://127.0.0.1:3001/api' : '/api';

export default function NourCoches() {
    const [navSolid, setNavSolid] = useState(false);
    const [navVisible, setNavVisible] = useState(true);
    const lastScrollY = useRef(0);
    const [hovered, setHovered] = useState<number | null>(null);
    const [bookingCar, setBookingCar] = useState<any>(null);
    const [customerName, setCustomerName] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [bookingDays, setBookingDays] = useState(1);
    const [bookingStartDate, setBookingStartDate] = useState(() => {
        const d = new Date(); d.setDate(d.getDate() + 1);
        return d.toISOString().split('T')[0];
    });
    const [db, setDb] = useState<any>(null);
    const [dbError, setDbError] = useState<string | null>(null);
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
        // Timeout to show error if server is taking too long
        const timeout = setTimeout(() => {
            if (!db) setDbError('TIMEOUT');
        }, 10000);

        // Fetch Admin Data
        fetch(`${NC_API}/data?_t=${Date.now()}`)
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then(data => {
                clearTimeout(timeout);
                setDb(data);
                setDbError(null);
            })
            .catch(err => {
                clearTimeout(timeout);
                console.error('Failed to load DB:', err);
                setDbError(err.message);
            });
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
        };
        window.addEventListener('scroll', onScroll, { passive: true });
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
                    padding: '10px', background: 'rgba(230,0,0,0.05)',
                    borderRadius: '24px', border: '1px solid rgba(212,175,55,0.2)',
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
                    {lang === 'ar' ? 'نوركوتشيس' : 'norcoches'}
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
                    color: dbError ? '#ff4d4d' : 'rgba(230,0,0,0.6)',
                    textTransform: 'uppercase'
                }}>
                    {dbError ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>Error: {dbError === 'TIMEOUT' ? (lang === 'ar' ? 'انتهت المهلة - الخادم لا يستجيب' : 'Timeout - Server Not Responding') : dbError}</div>
                            <button onClick={() => window.location.reload()} style={{ background: '#d4af37', border: 'none', color: '#000', padding: '5px 15px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.6rem' }}>
                                {lang === 'ar' ? 'إعادة المحاولة' : 'RETRY'}
                            </button>
                        </div>
                    ) : (lang === 'ar' ? 'جاري التحميل...' : 'Chargement...')}
                </div>
            </div>
        </div>
    );

    // Dynamic WhatsApp Function
    const WA_MSG = encodeURIComponent(lang === 'ar' ? "مرحباً نوركوتشيس! أود حجز سيارة. ما هي المواعيد المتاحة؟" : "Bonjour norcoches ! Je souhaite réserver une voiture. Quelles sont vos disponibilités ?");
    const WA = (phone = db.phones.phone1) => `https://wa.me/${phone}?text=${WA_MSG}`;
    const IG = 'https://www.instagram.com/nour_coches/?hl=fr';
    const FB = 'https://www.facebook.com/norcoches';
    const MAPS_URL = 'https://www.google.com/maps/place/Nour+Coches/data=!4m2!3m1!1s0x0:0xe0dd28bb15ebfce1?sa=X&ved=1t:2428&ictx=111';

    return (
        <div dir={t('dir')} style={{ background: '#f8f9fa', color: '#333', fontFamily: t('font'), overflowX: 'hidden' }}>
            {/* ═══════════════════ SMART HEADER (FIXED DARK) ═══════════════════ */}
            <header style={{
                position: 'fixed', top: navVisible ? 0 : -100, left: 0, right: 0, zIndex: 9999,
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                background: navSolid ? 'rgba(0,0,0,0.95)' : 'transparent',
                backdropFilter: navSolid ? 'blur(15px)' : 'none',
                borderBottom: navSolid ? '1px solid rgba(212,175,55,0.15)' : 'none',
                height: 90, display: 'flex', alignItems: 'center'
            }}>
                <div style={{ maxWidth: 1400, margin: '0 auto', width: '100%', padding: '0 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                    {/* LOGO AREA */}
                    <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                        <div style={{ width: 45, height: 45, position: 'relative' }}>
                            <img src={logo} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <div style={{ fontWeight: 900, fontSize: '1.4rem', letterSpacing: '2px', color: '#d4af37', lineHeight: 1 }}>NOR<span style={{ color: '#fff' }}>COCHES</span></div>
                            <div style={{ fontSize: '0.45rem', letterSpacing: '3px', color: 'rgba(255,255,255,0.4)', fontWeight: 800, textTransform: 'uppercase' }}>Luxury Rental - Tanger</div>
                        </div>
                    </a>

                    {/* DESKTOP NAV */}
                    <nav className="desktop-nav" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
                        {[
                            [t('nav.fleet'), '#flotte'],
                            [t('nav.services'), '#services'],
                            [t('nav.reviews'), '#avis'],
                            [t('nav.contact'), '#contact']
                        ].map(([label, href]) => (
                            <a key={label} href={href} style={{
                                textDecoration: 'none', color: '#fff', fontSize: '0.85rem', fontWeight: 800,
                                letterSpacing: '1px', textTransform: 'uppercase', opacity: 0.7, transition: '0.3s'
                            }} onMouseEnter={e => e.currentTarget.style.opacity = '1'} onMouseLeave={e => e.currentTarget.style.opacity = '0.7'}>
                                {label}
                            </a>
                        ))}

                        {/* Currency Toggle */}
                        <div onClick={() => setCurrency(prev => prev === 'MAD' ? 'EUR' : 'MAD')} style={{
                            background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)',
                            color: '#d4af37', padding: '6px 14px', borderRadius: 8, fontSize: '0.75rem', fontWeight: 900,
                            cursor: 'pointer', display: 'flex', gap: 6, alignItems: 'center'
                        }}>
                            <span>💵</span> {currency}
                        </div>

                        {/* Language Switcher */}
                        <div style={{ display: 'flex', gap: '10px' }}>
                            {(['ar', 'fr', 'en'] as const).map(l => (
                                <button key={l} onClick={() => setLang(l)} style={{
                                    background: lang === l ? '#d4af37' : 'rgba(255,255,255,0.05)',
                                    color: lang === l ? '#000' : '#fff', border: 'none',
                                    width: 32, height: 32, borderRadius: '50%', fontSize: '0.7rem', fontWeight: 900,
                                    cursor: 'pointer', textTransform: 'uppercase', transition: '0.3s'
                                }}>{l}</button>
                            ))}
                        </div>
                    </nav>

                    {/* MOBILE TOGGLE */}
                    <button onClick={() => setMobileMenuOpen(true)} className="mobile-toggle" style={{
                        display: 'none', background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)',
                        width: 48, height: 48, borderRadius: 12, cursor: 'pointer', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, width: 22 }}>
                            <div style={{ height: 2, background: '#d4af37', width: '100%' }} />
                            <div style={{ height: 2, background: '#d4af37', width: '70%', alignSelf: 'flex-end' }} />
                        </div>
                    </button>
                    {/* Add media query for mobile toggle in CSS later if needed, but it was already controlled by desktop-nav hide */}
                </div>
            </header>

            {/* ═══════════════════ HERO ═══════════════════ */}
            <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                    <img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80" alt="hero" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3 }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, transparent, #0a0a0a)' }} />
                </div>

                <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 2rem', maxWidth: 1000 }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(212,175,55,0.1)',
                        padding: '8px 20px', borderRadius: 40, border: '1px solid rgba(212,175,55,0.2)',
                        color: '#d4af37', fontSize: '0.8rem', fontWeight: 700, marginBottom: '2rem'
                    }}>
                        ⭐ {t('hero.badge')}
                    </div>

                    <h1 style={{ fontWeight: 900, fontSize: 'clamp(3rem, 10vw, 6rem)', lineHeight: 0.9, marginBottom: '2rem', letterSpacing: '-2px' }}>
                        {t('hero.title1')}<br />
                        <span style={{ color: '#d4af37' }}>{t('hero.title2')}</span>
                    </h1>

                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.2rem', maxWidth: 700, margin: '0 auto 3rem', lineHeight: 1.6 }}>
                        {t('hero.desc')}
                    </p>

                    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="#flotte" style={{ background: '#d4af37', color: '#000', padding: '1.2rem 2.5rem', borderRadius: 12, textDecoration: 'none', fontWeight: 900, transition: '0.3s' }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
                            {t('hero.ctaFleet')}
                        </a>
                        <a href={WA()} target="_blank" rel="noreferrer" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '1.2rem 2.5rem', borderRadius: 12, textDecoration: 'none', fontWeight: 900, transition: '0.3s' }}>
                            {t('hero.ctaBook')}
                        </a>
                    </div>
                </div>
            </section>

            {/* SORT / FILTER BAR */}
            <div style={{ background: '#f1f1f1', padding: '1.2rem 2rem', borderBottom: '1px solid #ddd' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#333' }}>
                        Alquila tu coche en <span style={{ color: '#0056b3' }}>TANGER</span>
                    </h2>
                    <button style={{
                        background: '#fff', border: '1px solid #ddd', padding: '8px 20px',
                        borderRadius: 4, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: 10
                    }}>
                        <span style={{ fontSize: '1.2rem' }}>☰</span> ORDENAR
                    </button>
                </div>
            </div>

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
                                    <span style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#d4af37', fontSize: '0.6rem' }}>▼</span>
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
                                                flex: 1, background: lang === l ? '#d4af37' : 'transparent',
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
                            marginTop: '1.5rem', background: 'linear-gradient(45deg,#b8860b,#d4af37)',
                            color: '#fff', padding: '1.2rem', borderRadius: 16, border: 'none',
                            fontWeight: 900, fontSize: '1.1rem', textAlign: 'center', boxShadow: '0 15px 35px rgba(212,175,55,0.3)',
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

            {/* ═══════════════════ LEGACY CAR GRID (GOLD) ═══════════════════ */}
            <section id="flotte" style={{ padding: '7rem 2rem', maxWidth: 1400, margin: '0 auto' }}>
                <div className="fleet-grid">
                    {[...db.fleet].sort((a, b) => a.price - b.price).map((car: any, idx: number) => {
                        const isPromo = db.promoCars.some((p: any) => L(p.name) === L(car.name));
                        const promoData = db.promoCars.find((p: any) => L(p.name) === L(car.name));
                        return (
                            <div key={car.id} style={{
                                background: '#111', borderRadius: 24, border: '1px solid rgba(255,255,255,0.05)',
                                overflow: 'hidden', transition: '0.4s', position: 'relative',
                                transform: hovered === idx ? 'translateY(-10px)' : 'none',
                                boxShadow: hovered === idx ? '0 20px 40px rgba(0,0,0,0.6)' : 'none'
                            }} onMouseEnter={() => setHovered(idx)} onMouseLeave={() => setHovered(null)}>
                                {isPromo && (
                                    <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10, background: '#d4af37', color: '#000', padding: '5px 12px', borderRadius: 8, fontSize: '0.7rem', fontWeight: 900 }}>🎁 PROMO</div>
                                )}
                                <div style={{ height: 220, position: 'relative' }}>
                                    <img src={car.img} alt={L(car.name)} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '1rem' }} />
                                </div>
                                <div style={{ padding: '2rem', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
                                    <h3 style={{ fontWeight: 900, fontSize: '1.4rem', marginBottom: '0.5rem' }}>{L(car.name)}</h3>
                                    <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginBottom: '1.5rem', display: 'flex', gap: '10px' }}>
                                        <span>⚙️ {car.fuel === 'diesel' ? t('hero.diesel') : t('hero.petrol')}</span>
                                        <span>👥 {car.places || 5}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div style={{ color: '#d4af37', fontSize: '1.5rem', fontWeight: 900 }}>{formatPrice(isPromo ? promoData.price : car.price)} <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>{currency}/j</span></div>
                                        </div>
                                        <button onClick={() => setBookingCar(car)} style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)', color: '#d4af37', padding: '10px 18px', borderRadius: 10, fontSize: '0.8rem', fontWeight: 800, cursor: 'pointer', transition: '0.3s' }} onMouseEnter={e => { e.currentTarget.style.background = '#d4af37'; e.currentTarget.style.color = '#000'; }}>
                                            {t('fleet.book')}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* ═══════════════════ LEGACY BOOKING MODAL (DARK) ═══════════════════ */}
            {bookingCar && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 10010,
                    background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(20px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '2rem', animation: 'fadeIn 0.3s ease',
                }} onClick={() => setBookingCar(null)}>

                    <div style={{
                        background: '#111', borderRadius: 32, border: '1px solid rgba(212,175,55,0.2)',
                        padding: '3rem', maxWidth: 600, width: '100%', position: 'relative',
                        boxShadow: '0 40px 80px rgba(0,0,0,0.8)'
                    }} onClick={e => e.stopPropagation()}>

                        <button onClick={() => setBookingCar(null)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'transparent', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer', opacity: 0.5 }}>✕</button>

                        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                            <h2 style={{ fontWeight: 900, fontSize: '2rem', marginBottom: '0.5rem', color: '#d4af37' }}>{t('booking.title')}</h2>
                            <p style={{ color: 'rgba(255,255,255,0.4)' }}>{L(bookingCar.name)} &middot; {formatPrice(bookingCar.price)} {currency}/j</p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.7rem', color: '#d4af37', fontWeight: 800, textTransform: 'uppercase', marginBottom: 8, paddingLeft: 4 }}>{t('booking.name')}</label>
                                <input type="text" value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder={t('booking.namePlh')} style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '1.2rem', borderRadius: 16, color: '#fff', fontSize: '1rem' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.7rem', color: '#d4af37', fontWeight: 800, textTransform: 'uppercase', marginBottom: 8, paddingLeft: 4 }}>{t('booking.phone')}</label>
                                <input type="text" value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} placeholder={t('booking.phonePlh')} style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '1.2rem', borderRadius: 16, color: '#fff', fontSize: '1rem' }} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.7rem', color: '#d4af37', fontWeight: 800, textTransform: 'uppercase', marginBottom: 8, paddingLeft: 4 }}>{t('booking.startDate')}</label>
                                    <input type="date" value={bookingStartDate} onChange={e => setBookingStartDate(e.target.value)} style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '1.2rem', borderRadius: 16, color: '#fff', fontSize: '1rem' }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.7rem', color: '#d4af37', fontWeight: 800, textTransform: 'uppercase', marginBottom: 8, paddingLeft: 4 }}>{t('booking.daysLabel')}</label>
                                    <input type="number" min="1" value={bookingDays} onChange={e => setBookingDays(parseInt(e.target.value))} style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '1.2rem', borderRadius: 16, color: '#fff', fontSize: '1rem' }} />
                                </div>
                            </div>

                            <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', margin: '1rem 0' }} />

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontWeight: 800, textTransform: 'uppercase' }}>{t('booking.total')}</div>
                                    <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#d4af37' }}>{formatPrice(bookingCar.price * bookingDays)} {currency}</div>
                                </div>
                                <button onClick={() => {
                                    if (!customerName || !customerPhone) { alert(t('booking.error')); return; }
                                    const endD = new Date(bookingStartDate);
                                    endD.setDate(endD.getDate() + bookingDays);
                                    const fmt = (d: Date) => d.toLocaleDateString('fr-FR');
                                    const msg = encodeURIComponent(t('booking.whatsapp')
                                        .replace('{car}', L(bookingCar.name))
                                        .replace('{name}', customerName)
                                        .replace('{phone}', customerPhone)
                                        .replace('{startDate}', fmt(new Date(bookingStartDate)))
                                        .replace('{endDate}', fmt(endD))
                                        .replace('{days}', bookingDays.toString())
                                        .replace('{price}', `${formatPrice(bookingCar.price * bookingDays)} ${currency}`)
                                    );
                                    window.open(`https://wa.me/${db.phones.phone1}?text=${msg}`, '_blank');
                                }} style={{ background: 'linear-gradient(45deg, #b8860b, #d4af37)', color: '#000', border: 'none', padding: '1.2rem 2.5rem', borderRadius: 16, fontWeight: 900, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 10px 30px rgba(212,175,55,0.3)' }}>
                                    {t('booking.submit')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* WHY US */}
            <section style={{ padding: '7rem 2rem', background: '#080808' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: '4rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <div style={{ flex: '1 1 500px' }}>
                        <div style={{ color: '#d4af37', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem' }}>— {t('whyUs.title')} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,5vw,3rem)', marginBottom: '1.5rem', lineHeight: 1.2 }}>
                            {t('whyUs.subtitle1')}<br />
                            <span style={{ background: 'linear-gradient(90deg,#b8860b,#d4af37)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{t('whyUs.subtitle2')}</span>
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.45)', lineHeight: 1.8, fontSize: '1.1rem', marginBottom: '2.5rem' }}>
                            {t('whyUs.desc')}
                        </p>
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
                            <div key={s.title.en} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '2.5rem', borderRadius: 24, transition: 'all 0.3s' }} onMouseEnter={e => { e.currentTarget.style.background = 'rgba(230,0,0,0.05)'; e.currentTarget.style.borderColor = 'rgba(212,175,55,0.2)'; e.currentTarget.style.transform = 'translateY(-5px)'; }} onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'none'; }}>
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
                        <div className="process-line" style={{ position: 'absolute', top: '40px', left: '10%', right: '10%', height: '2px', background: 'rgba(230,0,0,0.1)', zIndex: 0 }} />
                        {PROCESS.map((p) => (
                            <div key={p.step} style={{ flex: '1 1 280px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                                <div style={{ width: 84, height: 84, borderRadius: 25, background: '#121212', border: '2px solid #d4af37', color: '#d4af37', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', fontWeight: 900, margin: '0 auto 1.8rem', boxShadow: '0 10px 30px rgba(230,0,0,0.15)' }}>{p.step}</div>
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
                background: 'linear-gradient(135deg,#0e0900,#1a0000,#0e0900)',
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
                                background: 'linear-gradient(45deg,#b8860b,#d4af37)', color: '#fff',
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
                    <div style={{ color: '#d4af37', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1rem' }}>— {t('contact.title')} —</div>
                    <h2 style={{ fontWeight: 900, fontSize: 'clamp(1.8rem,4vw,2.8rem)', marginBottom: '0.8rem' }}>{t('contact.subtitle')}</h2>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '1.05rem', marginBottom: '2rem' }}>
                        {t('contact.address')}
                    </p>
                    <a href={MAPS_URL} target="_blank" rel="noreferrer" style={{
                        display: 'inline-block', background: 'linear-gradient(45deg, #b8860b, #d4af37)',
                        color: '#000', padding: '0.8rem 2rem', borderRadius: 12, textDecoration: 'none',
                        fontWeight: 900, boxShadow: '0 10px 20px rgba(212,175,55,0.2)', transition: 'all 0.3s'
                    }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
                        onMouseLeave={e => e.currentTarget.style.transform = ''}>
                        📍 {lang === 'ar' ? 'عرض الموقع على الخريطة' : 'Voir sur Google Maps'}
                    </a>
                </div>
                <div style={{ borderRadius: 22, overflow: 'hidden', border: '1px solid rgba(212,175,55,0.18)', boxShadow: '0 0 60px rgba(0,0,0,0.6)' }}>
                    <iframe
                        title="Localisation norcoches"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3238.4111!2d-5.8245601!3d35.7433374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xe0dd28bb15ebfce1%3A0x0!2sNour%20Coches!5e0!3m2!1sfr!2sma!4v1771878810444!5m2!1sfr!2sma"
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
                            <div style={{ fontWeight: 900, fontSize: '1.2rem', letterSpacing: '1px', color: '#d4af37', lineHeight: 1.2 }}>{lang === 'ar' ? 'نوركوتشيس' : 'norcoches'}</div>
                            <div style={{ fontSize: '0.45rem', letterSpacing: '2px', color: 'rgba(255,255,255,0.25)', fontWeight: 700, textTransform: 'uppercase' }}>Luxury Car Rental - Tanger</div>
                        </div>
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.22)', fontSize: '0.8rem', letterSpacing: '2px' }}>{t('footer.about')}</div>
                    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {[[IG, lang === 'ar' ? '📸 إنستجرام' : '📸 Instagram'], [FB, lang === 'ar' ? '📘 فيسبوك' : '📘 Facebook'], [WA(), lang === 'ar' ? '📲 واتساب' : '📲 WhatsApp']]
                            .filter(([href]) => href !== '#')
                            .map(([href, label]) => (
                                <a key={label} href={href} target="_blank" rel="noreferrer" style={{ color: 'rgba(255,255,255,0.35)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.3s' }}
                                    onMouseEnter={e => (e.currentTarget.style.color = '#d4af37')}
                                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}>
                                    {label}
                                </a>
                            ))}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.15)', fontSize: '0.8rem' }}>© 2026 {lang === 'ar' ? 'نوركوتشيس' : 'norcoches'} · {t('footer.rights')} · {lang === 'ar' ? 'طنجة، المغرب' : 'Tangier, Morocco'}</div>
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




            {/* SERVICES */}
            <section id="services" style={{ padding: '7rem 2rem' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <div style={{ color: '#d4af37', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>— {t('services.title')} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: '3rem' }}>{t('services.subtitle1')}<span style={{ color: '#d4af37' }}>{t('services.subtitle2')}</span></h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {SERVICES.map((s, idx) => (
                            <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '3rem 2rem', borderRadius: 24, transition: '0.3s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,175,55,0.05)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}>
                                <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{s.icon}</div>
                                <h4 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '1rem', color: '#d4af37' }}>{L(s.title)}</h4>
                                <p style={{ color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>{L(s.desc)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROCESS */}
            <section style={{ padding: '7rem 2rem', background: '#080808' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <div style={{ color: '#d4af37', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>— {t('process.title')} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: '3rem' }}>{t('process.subtitle1')}<span style={{ color: '#d4af37' }}>{t('process.subtitle2')}</span></h2>
                    </div>

                    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                        {PROCESS.map((p, idx) => (
                            <div key={idx} style={{ flex: 1, minWidth: 300, position: 'relative', padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: 24, border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ position: 'absolute', top: -20, left: 20, width: 50, height: 50, background: '#d4af37', color: '#000', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.2rem' }}>{p.step}</div>
                                <h4 style={{ fontSize: '1.3rem', fontWeight: 800, marginTop: '1rem', marginBottom: '1rem', color: '#fff' }}>{L(p.title)}</h4>
                                <p style={{ color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>{L(p.desc)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" style={{ padding: '7rem 2rem' }}>
                <div style={{ maxWidth: 800, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <div style={{ color: '#d4af37', fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>— {t('faq.title')} —</div>
                        <h2 style={{ fontWeight: 900, fontSize: '3rem' }}>{t('faq.subtitle1')}<span style={{ color: '#d4af37' }}>{t('faq.subtitle2')}</span></h2>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {FAQS.map((f, i) => (
                            <div key={i} style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: 20, border: '1px solid rgba(255,255,255,0.05)' }}>
                                <h4 style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '1rem', color: '#d4af37' }}>{L(f.q)}</h4>
                                <p style={{ color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>{L(f.a)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer id="contact" style={{ padding: '7rem 2rem 3rem', background: '#050505', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', marginBottom: '5rem' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
                            <img src={logo} alt="Logo" style={{ height: 40 }} />
                            <div style={{ fontWeight: 900, fontSize: '1.2rem', letterSpacing: '2px', color: '#d4af37' }}>NOR<span style={{ color: '#fff' }}>COCHES</span></div>
                        </div>
                        <p style={{ color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, marginBottom: '2rem' }}>{t('footer.about')}</p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href={WA()} style={{ width: 45, height: 45, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.3s' }} onMouseEnter={e => e.currentTarget.style.background = '#d4af37'}>💬</a>
                            <a href={IG} style={{ width: 45, height: 45, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.3s' }} onMouseEnter={e => e.currentTarget.style.background = '#d4af37'}>📸</a>
                            <a href={FB} style={{ width: 45, height: 45, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.3s' }} onMouseEnter={e => e.currentTarget.style.background = '#d4af37'}>📱</a>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontWeight: 900, color: '#d4af37', marginBottom: '2rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{t('footer.quickLinks')}</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {['fleet', 'services', 'reviews', 'contact'].map(k => (
                                <a key={k} href={`#${k === 'fleet' ? 'flotte' : k}`} style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none', fontWeight: 600, transition: '0.3s' }} onMouseEnter={e => e.currentTarget.style.color = '#d4af37'}>{t(`nav.${k}`)}</a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontWeight: 900, color: '#d4af37', marginBottom: '2rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{t('footer.contact')}</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', color: 'rgba(255,255,255,0.4)' }}>
                            <p>📍 {db.contact.address}</p>
                            <p onClick={() => window.open(`tel:${db.phones.phone1}`)} style={{ cursor: 'pointer' }}>📞 {db.phones.phone1}</p>
                            <p>✉️ info@norcoches.com</p>
                        </div>
                    </div>
                </div>

                <div style={{ textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '3rem', color: 'rgba(255,255,255,0.2)', fontSize: '0.85rem' }}>
                    &copy; {new Date().getFullYear()} NORCOCHES LUXURY RENTAL. {t('footer.rights')}
                </div>
            </footer>

            {/* FLOATING WHATSAPP (Legacy GOLD) */}
            <a href={WA()} target="_blank" rel="noreferrer" style={{
                position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 9999,
                width: 65, height: 65, background: '#d4af37', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 10px 30px rgba(212,175,55,0.3)', transition: 'all 0.3s',
                animation: 'pulse 2s infinite', textDecoration: 'none', fontSize: '1.8rem'
            }}>
                📲
            </a>

            {/* Consolidated CSS */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&family=Inter:wght@400;600;700;900&display=swap');
                
                body { background: #0a0a0a !important; color: #fff !important; font-family: ${t('font')}; overflow-x: hidden; }
                * { box-sizing: border-box; margin: 0; padding: 0; }
                html { scroll-behavior: smooth; }
                
                ::-webkit-scrollbar { width: 8px; }
                ::-webkit-scrollbar-track { background: #111; }
                ::-webkit-scrollbar-thumb { background: #d4af37; border-radius: 4px; }

                @keyframes fadeIn { from{opacity:0} to{opacity:1} }
                @keyframes fadeInUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:none} }
                @keyframes pulse { 0%{transform:scale(1);opacity:1} 50%{transform:scale(1.05);opacity:0.8} 100%{transform:scale(1);opacity:1} }
                @keyframes slideIn { from{opacity:0;transform:scale(0.95)} to{opacity:1;transform:scale(1)} }
                @keyframes slideOutLeft { from{opacity:1;transform:translateX(0)} to{opacity:0;transform:translateX(-100px)} }
                @keyframes slideOutRight { from{opacity:1;transform:translateX(0)} to{opacity:0;transform:translateX(100px)} }
                @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
                
                .fleet-grid { 
                    display: grid !important;
                    grid-template-columns: repeat(4, 1fr) !important;
                    gap: 1.5rem !important;
                    animation: fadeInUp 1s ease both; 
                }

                @media (max-width: 1200px) { .fleet-grid { grid-template-columns: repeat(3, 1fr) !important; } }
                @media (max-width: 900px) {
                    .fleet-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1rem !important; }
                    .desktop-nav { display: none !important; }
                }
                @media (max-width: 600px) { .fleet-grid { grid-template-columns: 1fr !important; } }

                input, select, textarea { 
                    background: rgba(255,255,255,0.05); 
                    border: 1px solid rgba(255,255,255,0.1); 
                    color: #fff; 
                    outline: none;
                }
                input:focus { border-color: #d4af37 !important; background: rgba(255,255,255,0.08); }
            `}</style>
        </div>
    );
}
