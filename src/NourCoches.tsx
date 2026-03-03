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
            title2: 'norcoches لفخامة الإقامة.',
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
            subtitle2: 'norcoches هي اختيارك',
            desc: 'في norcoches، نحن لا نؤجر لك سيارة فقط، بل نصنع لك ذكريات لا تُنسى. يتم تنظيف وصيانة وتجهيز كل سيارة في أسطولنا الضخم بعناية فائقة قبل تسليمها إلى عملائنا الكرام.',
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
            about: 'norcoches الرائدة في تأجير السيارات الفاخرة والاقتصادية في طنجة. نلتزم بتقديم أفضل تجربة لعملائنا منذ عام 2015.',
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
            whatsapp: "مرحباً norcoches!\n\nأود حجز سيارة: {car}\nالاسم الكامل: {name}\nرقم الهاتف: {phone}\nتاريخ الاستلام: {startDate}\nتاريخ الإرجاع: {endDate}\nمدة الإيجار: {days} يوم\nالمبلغ الإجمالي: {price} درهم\n\nبانتظار تأكيدكم.",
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
            title2: 'L\'excellence norcoches.',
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
            subtitle2: 'norcoches Exclusive',
            desc: 'Chez norcoches, nous ne louons pas seulement des voitures, nous créons des souvenirs. Chaque véhicule est minutieusement préparé.',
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
            about: 'norcoches, leader de la location de voitures à Tanger. Engagement qualité depuis 2015.',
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
            whatsapp: "Bonjour norcoches !\n\nJe souhaite réserver : {car}\nNom : {name}\nTéléphone : {phone}\nDate de départ : {startDate}\nDate de retour : {endDate}\nDurée : {days} jours\nTotal : {price} DH\n\nEn attente de confirmation.",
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
            title2: 'norcoches Luxury.',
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
            subtitle2: 'norcoches Quality',
            desc: 'At norcoches, we don\'t just rent cars, we create memories. Every vehicle is meticulously prepared.',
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
            about: 'norcoches, the leading luxury and economy car rental agency in Tangier. Committed to excellence since 2015.',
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
            whatsapp: "Hello norcoches!\n\nI want to book: {car}\nFull name: {name}\nPhone: {phone}\nStart Date: {startDate}\nEnd Date: {endDate}\nDuration: {days} days\nTotal: {price} DH\n\nWaiting for confirmation.",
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

const NC_API = '/api';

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
                    color: dbError ? '#ff4d4d' : '#d4af37',
                    textTransform: 'uppercase'
                }}>
                    {dbError ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
                            <div>{dbError === 'TIMEOUT' ? (lang === 'ar' ? 'انتهت المهلة - الخادم لا يستجيب' : 'Timeout - Server Not Responding') : dbError}</div>
                            <button onClick={() => window.location.reload()} style={{ background: '#d4af37', border: 'none', color: '#000', padding: '8px 20px', borderRadius: 6, fontWeight: 900, cursor: 'pointer', fontSize: '0.7rem' }}>
                                {lang === 'ar' ? 'إعادة المحاولة' : 'RETRY'}
                            </button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div className="loader-spin" style={{ width: 14, height: 14, border: '2px solid rgba(212,175,55,0.2)', borderTopColor: '#d4af37', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                            <span>{lang === 'ar' ? 'جاري التحميل...' : 'Chargement...'}</span>
                        </div>
                    )}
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
        <div style={{
            position: 'relative', minHeight: '100vh', direction: t('dir') as any, textAlign: t('dir') === 'rtl' ? 'right' : 'left',
            background: '#1a1a1a', color: '#eee', fontFamily: t('font'), overflowX: 'hidden',
            // Scrollbar styles
            '--scrollbar-track-color': '#2a2a2a',
            '--scrollbar-thumb-color': '#d4af37',
            '--scrollbar-thumb-hover-color': '#b8860b',
            WebkitOverflowScrolling: 'touch', // For smooth scrolling on iOS
        }}>
            <style>{`
                body {
                    background-color: #1a1a1a;
                }
                ::-webkit-scrollbar {
                    width: 8px;
                    height: 8px;
                }
                ::-webkit-scrollbar-track {
                    background: var(--scrollbar-track-color);
                }
                ::-webkit-scrollbar-thumb {
                    background: var(--scrollbar-thumb-color);
                    border-radius: 4px;
                }
                ::-webkit-scrollbar-thumb:hover {
                    background: var(--scrollbar-thumb-hover-color);
                }
            `}</style>

            {/* ═══════════════════ GOLDEN STATUS BAR (SCREENSHOT) ═══════════════════ */}
            <div style={{
                background: 'linear-gradient(90deg, #b8860b, #d4af37, #b8860b)',
                color: '#000', padding: '10px 20px', textAlign: 'center',
                fontWeight: 900, direction: 'rtl', fontSize: '0.9rem',
                borderBottom: '2px solid rgba(0,0,0,0.1)', boxShadow: '0 4px 10px rgba(212,175,55,0.2)',
                position: 'sticky', top: 0, zIndex: 10002
            }}>
                ✅ كيف تفتح الموقع الآن؟ الموقع يعمل الآن بشكل ممتاز! يمكنك الدخول عبر الروابط التالية... بهويته الذهبية الجديدة ✨ 🚗 👑
            </div>

            {/* ═══════════════════ NAV ═══════════════════ */}
            <header style={{ position: 'sticky', top: 0, zIndex: 9999, background: '#fff', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                {/* TOP UTILITY BAR */}
                <div style={{ background: '#fcfcfc', borderBottom: '1px solid #eee', padding: '0.4rem 2rem' }}>
                    <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'flex-end', gap: '1.5rem', fontSize: '0.75rem', fontWeight: 600, color: '#666' }}>
                        <a href="mailto:info@norcoches.com" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: 5 }}>📧 info@norcoches.com</a>
                        <a href={`tel:${db?.phones?.phone1}`} style={{ textDecoration: 'none', color: '#d4af37', display: 'flex', alignItems: 'center', gap: 5, fontWeight: 800 }}>📞 {db?.phones?.phone1}</a>
                        <a href={MAPS_URL} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: 5 }}>📍 TANGER</a>
                        <div style={{ display: 'flex', gap: 8, borderLeft: '1px solid #ddd', paddingLeft: '1rem' }}>
                            {(['en', 'fr', 'ar'] as const).map(l => (
                                <span key={l} onClick={() => setLang(l)} style={{ cursor: 'pointer', opacity: lang === l ? 1 : 0.4, textTransform: 'uppercase' }}>{l}</span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* MAIN NAV BAR */}
                <div style={{ maxWidth: 1200, margin: '0 auto', height: 80, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 2rem' }}>
                    <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: 140, height: 50 }}>
                            <svg viewBox="0 0 300 100" style={{ width: '100%', height: '100%' }}>
                                <defs>
                                    <linearGradient id="rpBlue" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#d4af37" />
                                        <stop offset="100%" stopColor="#004494" />
                                    </linearGradient>
                                </defs>
                                <path d="M20 70 C 20 70, 30 35, 80 30 C 100 28, 140 28, 160 30 C 210 35, 220 70, 220 70 L 205 70 L 195 62 L 45 62 L 35 70 Z" fill="#d4af37" />
                                <text x="10" y="92" fontSize="32" fontWeight="900" fill="#d4af37" style={{ letterSpacing: -1 }}>NORCOCHES</text>
                            </svg>
                        </div>
                    </a>

                    <div className="desktop-nav" style={{ display: 'flex', gap: '2.5rem' }}>
                        {[t('nav.fleet'), 'COMPRAR COCHE', 'VENDER MI COCHE'].map((label, i) => (
                            <a key={label} href="#flotte" style={{
                                textDecoration: 'none',
                                color: i === 0 ? '#d4af37' : '#333',
                                fontSize: '0.85rem',
                                fontWeight: 800,
                                letterSpacing: 0.5,
                                borderBottom: i === 0 ? '3px solid #d4af37' : 'none',
                                paddingBottom: 5
                            }}>{label}</a>
                        ))}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ fontSize: '0.8rem', fontWeight: 800, background: '#eee', padding: '5px 10px', borderRadius: 4 }}>
                            {currency} {currency === 'MAD' ? 'DH' : '€'}
                        </div>
                    </div>
                </div>

                {/* BOOKING STEPPER (RentalPlus Look) */}
                <div style={{ background: '#fff', borderTop: '1px solid #eee', paddingBottom: 0 }}>
                    <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', height: 60 }}>
                        {[t('bookingStepper.step1'), t('bookingStepper.step2'), t('bookingStepper.step3'), t('bookingStepper.step4'), t('bookingStepper.step5')].map((step, i) => {
                            const active = i === 1; // "Vehiculo" is usually the active step on car listing
                            return (
                                <div key={step} style={{
                                    flex: 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '0.75rem',
                                    fontWeight: 800,
                                    textTransform: 'uppercase',
                                    color: active ? '#d4af37' : i < 1 ? '#333' : '#bbb',
                                    borderBottom: active ? '4px solid #d4af37' : 'none',
                                    position: 'relative'
                                }}>
                                    <span style={{ marginRight: 8, opacity: 0.5 }}>{i + 1}.</span> {step}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </header>

            {/* SORT / FILTER BAR */}
            <div style={{ background: '#f1f1f1', padding: '1.2rem 2rem', borderBottom: '1px solid #ddd' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#333' }}>
                        Alquila tu coche en <span style={{ color: '#d4af37' }}>TANGER</span>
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

            {/* ═══════════════════ PROMO BANNER ═══════════════════ */}
            {db.promoCars.length > 0 && (
                <div style={{ maxWidth: 1200, margin: '2rem auto 0', padding: '0 2rem' }}>
                    <div
                        onClick={() => setShowPromoModal(true)}
                        style={{
                            background: 'linear-gradient(90deg, #111, #222, #111)',
                            border: '1px solid rgba(212,175,55,0.3)',
                            borderRadius: 16,
                            padding: '1.2rem 2rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            cursor: 'pointer',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                            animation: 'pulseGlow 3s infinite'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                            <div style={{ fontSize: '2rem' }}>🎁</div>
                            <div>
                                <h3 style={{ margin: 0, color: '#d4af37', fontWeight: 900, fontSize: '1.1rem', textTransform: 'uppercase' }}>{lang === 'ar' ? 'عروض خاصة محدودة!' : 'OFFRES SPÉCIALES LIMITÉES !'}</h3>
                                <p style={{ margin: 0, color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>{lang === 'ar' ? 'خصومات تصل إلى 50٪ على مختاراتنا لهذا اليوم. لا تدع الفرصة تفوتك.' : 'Remises jusqu\'à 50% sur notre sélection premium. Ne manquez pas l\'occasion.'}</p>
                            </div>
                        </div>
                        <div style={{ background: '#d4af37', color: '#000', padding: '8px 20px', borderRadius: 8, fontWeight: 900, fontSize: '0.8rem' }}>
                            {lang === 'ar' ? 'رؤية العروض' : 'VOIR OFFRES'}
                        </div>
                    </div>
                </div>
            )}

            {/* ═══════════════════ RENTAL PLUS CAR GRID ═══════════════════ */}
            <section id="flotte" style={{ padding: '3rem 2rem', maxWidth: 1200, margin: '0 auto' }}>
                <div className="fleet-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
                    {[...db.fleet].sort((a, b) => a.price - b.price).map((car: any) => {
                        const isPromo = db.promoCars.some((p: any) => L(p.name) === L(car.name));
                        const promoData = db.promoCars.find((p: any) => L(p.name) === L(car.name));
                        return (
                            <div key={car.id} style={{
                                background: '#fff', borderRadius: 8, boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
                                border: '1px solid #eee', overflow: 'hidden', display: 'flex', flexDirection: 'column'
                            }}>
                                <div style={{ padding: '1.5rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                        <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#333', margin: 0 }}>{L(car.name)}</h3>
                                        <div style={{ display: 'flex', gap: 5 }}>
                                            <span style={{ background: '#e0f2fe', color: '#0369a1', fontSize: '0.65rem', fontWeight: 800, padding: '4px 8px', borderRadius: 4, textTransform: 'uppercase' }}>
                                                {car.fuel === 'diesel' ? 'DIESEL' : 'ESSENCE'}
                                            </span>
                                            <span style={{ background: '#f0fdf4', color: '#166534', fontSize: '0.65rem', fontWeight: 800, padding: '4px 8px', borderRadius: 4, textTransform: 'uppercase' }}>
                                                MANUAL
                                            </span>
                                        </div>
                                    </div>

                                    <div style={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', position: 'relative' }}>
                                        <img src={car.img} alt={L(car.name)} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                                    </div>

                                    {/* Specs Icons Strip */}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: '1px solid #f2f2f2', borderBottom: '1px solid #f2f2f2', marginBottom: '1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.75rem', color: '#666', fontWeight: 600 }}>
                                            <span>👥</span> {car.places || 5}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.75rem', color: '#666', fontWeight: 600 }}>
                                            <span>🚘</span> {car.portes || 5}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.75rem', color: '#666', fontWeight: 600 }}>
                                            <span>💼</span> {car.valises || 2}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.75rem', color: '#666', fontWeight: 600 }}>
                                            <span>⚙️</span> M
                                        </div>
                                    </div>

                                    {/* Features Checkbox style */}
                                    <div style={{ fontSize: '0.8rem', color: '#d4af37', fontWeight: 700, marginBottom: '1.5rem' }}>
                                        <div style={{ marginBottom: 5 }}>✓ 350 Kms incluidos</div>
                                        <div>✓ Política de combustible igual a igual</div>
                                    </div>

                                    {/* Bottom: Price + CTA */}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 800 }}>DESDE</div>
                                            <div style={{ color: '#d4af37', fontSize: '1.8rem', fontWeight: 900, lineHeight: 1 }}>
                                                {formatPrice(isPromo ? promoData.price : car.price)} <span style={{ fontSize: '0.9rem' }}>{currency} / día</span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setBookingCar(car)}
                                            style={{
                                                background: '#ffeb3b', border: 'none', padding: '12px 24px',
                                                borderRadius: 4, fontWeight: 900, color: '#000', cursor: 'pointer',
                                                fontSize: '0.85rem', boxShadow: '0 4px 0 #dcc200'
                                            }}
                                            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                                            onMouseLeave={e => e.currentTarget.style.transform = ''}
                                        >
                                            SELECCIONAR
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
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
                        <div style={{ position: 'absolute', bottom: -20, left: t('dir') === 'rtl' ? 'auto' : -20, right: t('dir') === 'rtl' ? -20 : 'auto', background: 'linear-gradient(45deg,#b8860b,#d4af37)', padding: '1.5rem 2rem', borderRadius: 20, boxShadow: '0 20px 40px rgba(212,175,55,0.3)', color: '#fff', fontWeight: 900, fontSize: '1.2rem' }}>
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

            {/* ═══════════════════ PROMO MODAL ═══════════════════ */}
            {showPromoModal && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 10000,
                    background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '2rem', animation: 'fadeIn 0.3s ease',
                }} onClick={() => setShowPromoModal(false)}>

                    <div className="promo-modal-content" style={{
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

                        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎁</div>
                            <h2 style={{
                                fontWeight: 900, fontSize: 'clamp(1.5rem, 5vw, 2.2rem)',
                                background: 'linear-gradient(90deg, #f1c40f, #d4af37)',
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
                                        background: 'linear-gradient(135deg, #b8860b 0%, #ff3b3b 50%, #b8860b 100%)',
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
                                                background: (!car.count || car.count <= 0) ? '#555' : 'linear-gradient(45deg,#b8860b,#d4af37)', color: '#fff',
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
                            <h2 style={{ color: '#d4af37', fontSize: '1.6rem', fontWeight: 900, margin: 0 }}>{L(galleryCar.name)}</h2>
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
                                        <div key={idx} onClick={() => setCurrentImgIndex(idx)} style={{ width: idx === currentImgIndex ? 20 : 8, height: 8, borderRadius: 4, background: idx === currentImgIndex ? '#d4af37' : 'rgba(255,255,255,0.3)', cursor: 'pointer', transition: 'all 0.3s' }} />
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
                                            border: idx === currentImgIndex ? '2.5px solid #d4af37' : '2.5px solid transparent',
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


            {/* ═══════════════════ RENTAL PLUS BOOKING MODAL ═══════════════════ */}
            {bookingCar && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 10010,
                    background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(12px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '1rem', animation: 'fadeIn 0.3s ease',
                }} onClick={() => setBookingCar(null)}>

                    <div style={{
                        background: '#111', border: '1px solid rgba(212,175,55,0.3)', borderRadius: 12, padding: 0, maxWidth: 450, width: '100%',
                        position: 'relative', boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
                        maxHeight: '90vh', overflow: 'hidden', display: 'flex', flexDirection: 'column'
                    }} onClick={e => e.stopPropagation()}>

                        {/* Modal Header */}
                        <div style={{ background: 'linear-gradient(45deg, #b8860b, #d4af37)', padding: '1.2rem', color: '#000', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 900, margin: 0, textTransform: 'uppercase' }}>
                                {t('booking.title')}
                            </h2>
                            <button onClick={() => setBookingCar(null)} style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '1.4rem', cursor: 'pointer' }}>✕</button>
                        </div>

                        {/* Modal Body */}
                        <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto' }}>
                            {/* MINI STEPPER */}
                            <div style={{ display: 'flex', gap: 10, marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>
                                {[1, 2, 3].map(s => (
                                    <div key={s} style={{
                                        flex: 1, height: 4, background: s <= 2 ? '#d4af37' : '#eee', // Hardcoded step logic for demo
                                        borderRadius: 2
                                    }} />
                                ))}
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', background: '#f8f9fa', padding: '1rem', borderRadius: 8 }}>
                                <img src={bookingCar.img} alt="car" style={{ width: 100, height: 60, objectFit: 'contain' }} />
                                <div>
                                    <div style={{ fontWeight: 900, fontSize: '1rem', color: '#333' }}>{L(bookingCar.name)}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#666' }}>{formatPrice(bookingCar.price)} {currency} / día</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: '#666', marginBottom: 5 }}>{t('booking.name')}</label>
                                    <input
                                        type="text"
                                        value={customerName}
                                        onChange={e => setCustomerName(e.target.value)}
                                        placeholder={t('booking.namePlh')}
                                        style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: 4, outline: 'none', fontSize: '0.9rem' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: '#666', marginBottom: 5 }}>{t('booking.phone')}</label>
                                    <input
                                        type="text"
                                        value={customerPhone}
                                        onChange={e => setCustomerPhone(e.target.value)}
                                        placeholder="+212 ..."
                                        style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: 4, outline: 'none', fontSize: '0.9rem' }}
                                    />
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: '#666', marginBottom: 5 }}>{t('booking.startDate')}</label>
                                        <input
                                            type="date"
                                            value={bookingStartDate}
                                            min={new Date().toISOString().split('T')[0]}
                                            onChange={e => setBookingStartDate(e.target.value)}
                                            style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: 4, outline: 'none', fontSize: '0.9rem' }}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: '#666', marginBottom: 5 }}>{t('booking.daysLabel')}</label>
                                        <div style={{ display: 'flex', border: '1px solid #ddd', borderRadius: 4, overflow: 'hidden' }}>
                                            <button onClick={() => setBookingDays(d => Math.max(1, d - 1))} style={{ flex: 1, border: 'none', background: '#f8f9fa', cursor: 'pointer', fontWeight: 900 }}>-</button>
                                            <div style={{ flex: 1.5, textAlign: 'center', padding: '12px 0', fontSize: '0.9rem', fontWeight: 800 }}>{bookingDays}</div>
                                            <button onClick={() => setBookingDays(d => d + 1)} style={{ flex: 1, border: 'none', background: '#f8f9fa', cursor: 'pointer', fontWeight: 900 }}>+</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div style={{ padding: '1.5rem', borderTop: '1px solid #eee', background: '#fcfcfc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#888' }}>TOTAL ESTIMADO</div>
                                <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#d4af37' }}>{formatPrice(bookingCar.price * bookingDays)} {currency}</div>
                            </div>
                            <button
                                onClick={() => {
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
                                }}
                                style={{
                                    background: '#ffeb3b', border: 'none', padding: '15px 30px',
                                    borderRadius: 4, fontWeight: 900, color: '#000', cursor: 'pointer',
                                    boxShadow: '0 4px 0 #dcc200'
                                }}
                            >
                                CONFIRMAR
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ═══════════════════ FOOTER ═══════════════════ */}
            <footer style={{ background: '#d4af37', color: '#fff', padding: '4rem 1.5rem 2rem', marginTop: '4rem' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
                    <div>
                        <div style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '1.5rem', color: '#ffeb3b' }}>
                            NOR<span style={{ color: '#fff' }}>COCHES</span>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, maxWidth: 350 }}>
                            {lang === 'ar' ? 'وكالتكم المفضلة لتأجير السيارات في طنجة. نتميز بالجودة، السرعة والأمان.' : 'Su agencia de alquiler de coches de confianza en Tánger. Calidad, rapidez y seguridad.'}
                        </p>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 900, marginBottom: '1.5rem', borderBottom: '2px solid #ffeb3b', width: 'fit-content', paddingBottom: 5 }}>
                            {t('whyUs.quickLinks')}
                        </h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {['fleet', 'services', 'reviews', 'contact'].map(link => (
                                <li key={link}>
                                    <a href={`#${link}`} style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontSize: '0.9rem', textTransform: 'uppercase', fontWeight: 700 }}>
                                        {t(`nav.${link}`)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 900, marginBottom: '1.5rem', borderBottom: '2px solid #ffeb3b', width: 'fit-content', paddingBottom: 5 }}>
                            {t('whyUs.contact')}
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <span style={{ color: '#ffeb3b' }}>📍</span> {db.contact.address}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <span style={{ color: '#ffeb3b' }}>📞</span> {db.phones.phone1}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <span style={{ color: '#ffeb3b' }}>✉️</span> norcoches.contact@gmail.com
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <a href="https://instagram.com/norcoches" target="_blank" rel="noreferrer" style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffeb3b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                                </a>
                                <a href="https://facebook.com/norcoches" target="_blank" rel="noreferrer" style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffeb3b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ maxWidth: 1200, margin: '2rem auto 0', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'center', fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>
                    &copy; {new Date().getFullYear()} norcoches &middot; {lang === 'ar' ? 'نوركوتشيس' : 'norcoches SARL'} &middot; {t('whyUs.rights')}
                </div>
            </footer>

            {/* FLOATING WHATSAPP */}
            <a
                href={`https://wa.me/${db.phones.phone1}`}
                target="_blank" rel="noreferrer"
                style={{
                    position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 9999,
                    width: 65, height: 65, background: '#25D366', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 10px 30px rgba(37, 211, 102, 0.4)', transition: 'all 0.3s',
                    animation: 'pulse 2s infinite'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1) rotate(5deg)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
            >
                <svg width="34" height="34" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.634 1.437h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
            </a>

            {/* Consolidated CSS */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&family=Inter:wght@400;600;700;900&display=swap');
                
                body { background: #0a0a0a !important; color: #fff !important; font-family: ${t('font')}; }
                * { box-sizing: border-box; margin: 0; padding: 0; }
                html { scroll-behavior: smooth; }
                
                ::-webkit-scrollbar { width: 8px; }
                ::-webkit-scrollbar-track { background: #111; }
                ::-webkit-scrollbar-thumb { background: #d4af37; border-radius: 4px; }

                @keyframes fadeIn { from{opacity:0} to{opacity:1} }
                @keyframes fadeInUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
                @keyframes pulse { 0%{transform:scale(1);opacity:1} 50%{transform:scale(1.1);opacity:0.8} 100%{transform:scale(1);opacity:1} }
                
                .fleet-grid { animation: fadeInUp 0.8s ease both; }

                @media (max-width: 900px) {
                    .fleet-grid { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
                    .desktop-nav { display: none !important; }
                }

                input:focus { border-color: #d4af37 !important; }
            `}</style>
        </div>
    );
}
