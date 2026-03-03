import { useState, useEffect } from 'react';
import logo from './assets/logo.png';

const ADMIN_USER = 'admin';
const ADMIN_PASS = '6543210';
const NC_API = window.location.hostname === 'localhost' ? 'http://localhost:3001/api' : '/api';

function LoginScreen({ onLogin }: { onLogin: () => void }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [shaking, setShaking] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (username === ADMIN_USER && password === ADMIN_PASS) {
            sessionStorage.setItem('nc_admin_auth', '1');
            onLogin();
        } else {
            setError('اسم المستخدم أو كلمة المرور غير صحيحة');
            setShaking(true);
            setTimeout(() => setShaking(false), 500);
        }
    };

    return (
        <div dir="rtl" style={{
            background: '#0f0505', minHeight: '100vh', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Cairo', sans-serif", padding: '1rem',
        }}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap');
                @keyframes fadeIn { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
                @keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-8px)} 40%,80%{transform:translateX(8px)} }
                @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
                @keyframes spinRing { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }
                .login-input:focus { border-color: #e60000 !important; outline: none; }
            `}</style>

            <div style={{
                width: '100%', maxWidth: 420,
                animation: shaking ? 'shake 0.5s ease' : 'fadeIn 0.6s ease',
            }}>
                {/* Logo area */}
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div style={{ position: 'relative', width: 90, height: 90, margin: '0 auto 1.2rem' }}>
                        <svg viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', animation: 'spinRing 10s linear infinite' }}>
                            <circle cx="50" cy="50" r="47" fill="none" stroke="url(#loginRing)" strokeWidth="1.5" strokeDasharray="8 5" />
                            <defs>
                                <linearGradient id="loginRing" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#e60000" stopOpacity="0.8" />
                                    <stop offset="50%" stopColor="#ffb3b3" stopOpacity="0.2" />
                                    <stop offset="100%" stopColor="#e60000" stopOpacity="0.8" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <img src={logo} alt="Logo" style={{
                            position: 'absolute', inset: '12px',
                            width: 'calc(100% - 24px)', height: 'calc(100% - 24px)',
                            objectFit: 'contain',
                            filter: 'drop-shadow(0 0 12px rgba(212,175,55,0.5))',
                        }} />
                    </div>
                    <div style={{ fontWeight: 900, fontSize: '1.6rem', color: '#d4af37', letterSpacing: '1px', lineHeight: 1.2 }}>norcoches</div>
                    <div style={{ fontSize: '0.65rem', letterSpacing: '4px', color: 'rgba(255,255,255,0.4)', marginTop: 8, fontWeight: 800, textTransform: 'uppercase' }}>norcoches - Tanger</div>
                </div>

                {/* Login card */}
                <div style={{
                    background: '#111', border: '1px solid rgba(212,175,55,0.2)',
                    borderRadius: 24, padding: '2.5rem 2rem',
                    boxShadow: '0 24px 60px rgba(0,0,0,0.8), 0 0 0 1px rgba(230,0,0,0.05)',
                }}>
                    <h2 style={{ fontWeight: 900, fontSize: '1.4rem', marginBottom: '0.3rem', textAlign: 'center' }}>تسجيل الدخول</h2>
                    <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', textAlign: 'center', marginBottom: '2rem' }}>أدخل بياناتك للوصول إلى لوحة التحكم</p>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.5rem', marginRight: '0.3rem' }}>
                                👤 اسم المستخدم
                            </label>
                            <input
                                className="login-input"
                                type="text"
                                value={username}
                                onChange={e => { setUsername(e.target.value); setError(''); }}
                                placeholder="admin"
                                autoComplete="username"
                                style={{
                                    width: '100%', background: 'rgba(255,255,255,0.04)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: 12, padding: '0.9rem 1rem',
                                    color: '#fff', fontSize: '1rem',
                                    fontFamily: "'Cairo', sans-serif",
                                    transition: 'border 0.3s',
                                }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.5rem', marginRight: '0.3rem' }}>
                                🔑 كلمة المرور
                            </label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    className="login-input"
                                    type={showPass ? 'text' : 'password'}
                                    value={password}
                                    onChange={e => { setPassword(e.target.value); setError(''); }}
                                    placeholder="••••••••"
                                    autoComplete="current-password"
                                    style={{
                                        width: '100%', background: 'rgba(255,255,255,0.04)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: 12, padding: '0.9rem 3rem 0.9rem 1rem',
                                        color: '#fff', fontSize: '1rem',
                                        fontFamily: "'Cairo', sans-serif",
                                        transition: 'border 0.3s',
                                    }}
                                />
                                <button type="button" onClick={() => setShowPass(s => !s)} style={{
                                    position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)',
                                    background: 'none', border: 'none', color: 'rgba(255,255,255,0.3)',
                                    cursor: 'pointer', fontSize: '1rem',
                                }}>{showPass ? '🙈' : '👁️'}</button>
                            </div>
                        </div>

                        {error && (
                            <div style={{
                                background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                                borderRadius: 10, padding: '0.7rem 1rem',
                                color: '#f87171', fontSize: '0.85rem', textAlign: 'center',
                            }}>
                                ⚠️ {error}
                            </div>
                        )}

                        <button type="submit" style={{
                            marginTop: '0.5rem', padding: '1rem', borderRadius: 12, border: 'none',
                            background: 'linear-gradient(45deg, #b8860b, #e60000)',
                            color: '#fff', fontWeight: 900, fontSize: '1rem',
                            cursor: 'pointer', fontFamily: "'Cairo', sans-serif",
                            boxShadow: '0 8px 24px rgba(230,0,0,0.25)',
                            transition: 'all 0.3s',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(230,0,0,0.4)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 24px rgba(230,0,0,0.25)'; }}
                        >
                            🔓 دخول إلى لوحة التحكم
                        </button>
                    </form>
                </div>

                <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                    <a href="/" style={{ color: 'rgba(255,255,255,0.25)', textDecoration: 'none', fontSize: '0.8rem' }}
                        onMouseEnter={e => e.currentTarget.style.color = '#e60000'}
                        onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.25)'}
                    >← العودة إلى الموقع</a>
                </div>
            </div>
        </div>
    );
}

export default function Admin() {
    const [authed, setAuthed] = useState(() => sessionStorage.getItem('nc_admin_auth') === '1');
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!authed) return;

        setLoading(true);
        fetch(`${NC_API}/data?_t=${Date.now()}`)
            .then(res => res.json())
            .then(json => {
                setData(json);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
                alert('فشل الاتصال بالخادم (Backend server is not running)');
            });
    }, [authed]);

    // Show login if not authenticated
    if (!authed) return <LoginScreen onLogin={() => setAuthed(true)} />;

    if (loading) return <div style={{ background: '#0f0505', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e60000', fontSize: '1.5rem', fontWeight: 900 }}>جارٍ التحميل...</div>;
    if (!data) return <div style={{ color: '#fff', padding: '2rem', textAlign: 'center', background: '#0f0505', height: '100vh' }}>حدث خطأ أثناء تحميل البيانات.</div>;

    const handleSave = async () => {
        setSaving(true);
        try {
            await fetch(`${NC_API}/data`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            alert('✅ تم الحفظ بنجاح!');
        } catch (err) {
            alert('❌ حدث خطأ أثناء الحفظ');
        }
        setSaving(false);
    };

    if (loading) return <div style={{ background: '#0f0505', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e60000', fontSize: '1.5rem', fontWeight: 900 }}>جارٍ التحميل...</div>;
    if (!data) return <div style={{ color: '#fff', padding: '2rem' }}>Error loading data.</div>;

    return (
        <div dir="rtl" style={{ background: '#080000', color: '#fff', fontFamily: "'Cairo', sans-serif", minHeight: '100vh', paddingBottom: '5rem' }}>
            <style>{`
                input::placeholder { color: rgba(255,255,255,0.2) !important; }
                .admin-section { animation: fadeIn 0.5s ease both; }
                .save-btn:active { transform: scale(0.95) !important; }

                @media (max-width: 800px) {
                    .admin-header-flex { flex-direction: column; gap: 1rem; align-items: stretch !important; text-align: center; }
                    .admin-header-actions { justify-content: center; gap: 0.5rem !important; }
                    .admin-stats-grid { grid-template-columns: 1fr 1fr !important; gap: 1rem !important; }
                    .admin-phones-grid { grid-template-columns: 1fr !important; gap: 1rem !important; }
                    .admin-section-header { flex-direction: column; gap: 1rem; align-items: stretch !important; }
                    .car-card-flex { flex-direction: column !important; }
                    .car-card-img { width: 100% !important; flex-shrink: 1 !important; }
                    .car-specs-grid { grid-template-columns: 1fr !important; }
                    .field-grid { grid-template-columns: 1fr !important; }
                    .multi-lang-flex { flex-direction: column; gap: 0.6rem !important; }
                }
            `}</style>

            {/* STICKY TOP BAR */}
            <div style={{
                position: 'sticky', top: 0, zIndex: 100,
                background: 'rgba(10,10,10,0.8)', backdropFilter: 'blur(15px)',
                borderBottom: '1px solid rgba(212,175,55,0.2)',
                padding: '1rem 2rem'
            }}>
                <div className="admin-header-flex" style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img src={logo} style={{ height: 40 }} alt="Logo" />
                        <div>
                            <h1 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#e60000', margin: 0 }}>لوحة التحكم الذكية</h1>
                            <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', margin: 0 }}>تحديث بيانات تانجيرينو كار فوراً</p>
                        </div>
                    </div>
                    <div className="admin-header-actions" style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
                        {/* Promo Shortcut Shortcut */}
                        <div
                            onClick={() => document.getElementById('promo-section')?.scrollIntoView({ behavior: 'smooth' })}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '6px',
                                background: 'rgba(212,175,55,0.1)', padding: '6px 12px',
                                borderRadius: '100px', cursor: 'pointer',
                                transition: 'all 0.3s', border: '1px solid rgba(212,175,55,0.2)',
                                position: 'relative'
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,175,55,0.2)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(212,175,55,0.1)'; e.currentTarget.style.transform = 'scale(1)'; }}
                        >
                            <span style={{ fontSize: '1.2rem', animation: 'pulse 2s infinite' }}>🎁</span>
                            <span style={{ fontSize: '0.8rem', fontWeight: 900, color: '#ff4d4d' }}>{data.promoCars.length}</span>
                            <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', fontWeight: 700, marginRight: '4px' }}>العروض</span>
                        </div>

                        <a href="/" style={{ color: '#aaa', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 700 }}>🏠 الموقع</a>
                        <button
                            onClick={handleSave}
                            className="save-btn"
                            disabled={saving}
                            style={{
                                background: 'linear-gradient(45deg, #b8860b, #e60000)',
                                color: '#fff', border: 'none', padding: '0.8rem 1.8rem',
                                borderRadius: 12, fontWeight: 900, cursor: 'pointer',
                                boxShadow: '0 8px 24px rgba(212,175,55,0.3)',
                                transition: 'all 0.3s'
                            }}
                        >
                            {saving ? 'جارٍ الحفظ...' : '💾 حفظ الكل'}
                        </button>
                        <button onClick={() => { sessionStorage.removeItem('nc_admin_auth'); setAuthed(false); }} style={{
                            background: 'rgba(239,68,68,0.1)', color: '#f87171', border: 'none',
                            padding: '0.8rem 1rem', borderRadius: 12, cursor: 'pointer', fontSize: '0.85rem'
                        }}>🔒 خروج</button>
                    </div>
                </div>
            </div>

            <div style={{ maxWidth: 1200, margin: '2rem auto', padding: '0 1rem' }}>
                {/* QUICK STATS */}
                <div className="admin-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
                    {[
                        ['<span style="font-size: 1.3rem">🚗</span> الأسطول', data.fleet.length, '#e60000'],
                        ['<span style="font-size: 1.3rem">🎁</span> العروض', data.promoCars.length, '#f87171'],
                        ['<span style="font-size: 1.3rem">📞</span> الهواتف', Object.keys(data.phones).length, 'rgba(230,0,0,0.6)'],
                        ['<span style="font-size: 1.3rem">🌐</span> الحالة', 'متصل', '#22c55e']
                    ].map(([l, v, c]) => (
                        <div key={l as string} style={{ background: '#111', padding: '1.2rem', borderRadius: 20, border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
                            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', fontWeight: 800, marginBottom: 5 }} dangerouslySetInnerHTML={{ __html: l as string }} />
                            <div style={{ fontSize: '1.5rem', fontWeight: 900, color: c as string }}>{v}</div>
                        </div>
                    ))}

                </div>

                {/* PHONES SECTION */}
                <section className="admin-section" style={{ background: '#111', padding: '2rem', borderRadius: 24, marginBottom: '3rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '1.5rem' }}>📱</span> قنوات التواصل
                    </h2>

                    <div className="admin-phones-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                        {['phone1', 'phone2', 'phone3'].map(k => (
                            <div key={k}>
                                <label style={{ display: 'block', marginBottom: '0.6rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', fontWeight: 700 }}>الرقم الرئيسي ({k})</label>
                                <input
                                    type="text"
                                    value={data.phones[k]}
                                    onChange={e => setData({ ...data, phones: { ...data.phones, [k]: e.target.value } })}
                                    style={{
                                        width: '100%', padding: '1rem', background: '#000',
                                        border: '1px solid #222', color: '#fff', borderRadius: 12,
                                        outline: 'none', direction: 'ltr', textAlign: 'left'
                                    }}
                                    placeholder="+212 ..."
                                />

                            </div>
                        ))}
                    </div>
                </section>

                {/* GENERAL SETTINGS & STATS SECTION */}
                <section className="admin-section" style={{ background: '#111', padding: '2rem', borderRadius: 24, marginBottom: '3rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '1.5rem' }}>⚙️</span> البيانات العامة والإحصائيات
                    </h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.6rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', fontWeight: 700 }}>اسم الوكالة (مثال: norcoches)</label>
                            <input
                                type="text"
                                value={data.storeName || ''}
                                onChange={e => setData({ ...data, storeName: e.target.value })}
                                style={{
                                    width: '100%', padding: '1rem', background: '#000',
                                    border: '1px solid #222', color: '#fff', borderRadius: 12, outline: 'none'
                                }}
                                placeholder="norcoches"
                            />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.6rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', fontWeight: 700 }}>العملاء (Clients)</label>
                            <input
                                type="text"
                                value={data.stats?.clients || ''}
                                onChange={e => setData({ ...data, stats: { ...(data.stats || {}), clients: e.target.value } })}
                                style={{ width: '100%', padding: '1rem', background: '#000', border: '1px solid #222', color: '#fff', borderRadius: 12, outline: 'none', direction: 'ltr', textAlign: 'left' }}
                                placeholder="3903"
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.6rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', fontWeight: 700 }}>المركبات (Vehicles)</label>
                            <input
                                type="text"
                                value={data.stats?.vehicles || ''}
                                onChange={e => setData({ ...data, stats: { ...(data.stats || {}), vehicles: e.target.value } })}
                                style={{ width: '100%', padding: '1rem', background: '#000', border: '1px solid #222', color: '#fff', borderRadius: 12, outline: 'none', direction: 'ltr', textAlign: 'left' }}
                                placeholder="45"
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.6rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', fontWeight: 700 }}>الحجوزات (Reservations)</label>
                            <input
                                type="text"
                                value={data.stats?.reservations || ''}
                                onChange={e => setData({ ...data, stats: { ...(data.stats || {}), reservations: e.target.value } })}
                                style={{ width: '100%', padding: '1rem', background: '#000', border: '1px solid #222', color: '#fff', borderRadius: 12, outline: 'none', direction: 'ltr', textAlign: 'left' }}
                                placeholder="9371"
                            />
                        </div>
                    </div>
                </section>


                {/* CARS EDITOR COMPONENT */}
                <CarListEditor
                    title="🚗 الأسطول الرئيسي (Main Fleet)"
                    cars={data.fleet}
                    onChange={newFleet => setData({ ...data, fleet: newFleet })}
                    customAction={{
                        label: '⭐ إضافة للعروض الترويجية',
                        color: '#e60000',
                        onClick: (car) => {
                            const isAlreadyInPromo = data.promoCars.some((p: any) => p.name === car.name);
                            if (isAlreadyInPromo) {
                                alert('هذه السيارة موجودة بالفعل في العروض الترويجية!');
                                return;
                            }
                            // Deep copy and generate a truly unique ID so React doesn't get confused with duplicate keys
                            const newCarForPromo = JSON.parse(JSON.stringify(car));
                            newCarForPromo.id = Date.now() + Math.random();
                            newCarForPromo.price = Math.round(newCarForPromo.price * 0.8); // Suggest a 20% discount as default

                            const newPromo = [...data.promoCars, newCarForPromo];
                            setData({ ...data, promoCars: newPromo });
                            alert('تم نسخ السيارة إلى قسم العروض الترويجية بنجاح!');
                        }
                    }}
                />

                <div id="promo-section">
                    <CarListEditor
                        title="🎁 سيارات العرض الترويجي (Promo Cars)"
                        cars={data.promoCars}
                        onChange={newPromo => setData({ ...data, promoCars: newPromo })}
                    />
                </div>

            </div>
        </div>
    );
}

// Sub-component to manage arrays of cars easily
function CarListEditor({ title, cars, onChange, customAction }: { title: string, cars: any[], onChange: (cars: any[]) => void, customAction?: { label: string, color: string, onClick: (car: any, index: number) => void } }) {

    const updateCar = (index: number, field: string, value: any) => {
        const newCars = [...cars];
        newCars[index] = { ...newCars[index], [field]: value };
        onChange(newCars);
    };

    const addCar = () => {
        onChange([{
            id: Date.now(),
            name: { ar: 'سيارة جديدة', fr: 'Nouvelle voiture', en: 'New Car' },
            subtitle: { ar: '', fr: '', en: '' },
            category: 'اقتصادية', badge: '⭐ جديد', price: 250, img: '', color: '#e60000',
            specs: [
                { label: 'الناقل', value: 'أوتو/يدوي' },
                { label: 'المحرك', value: 'ديزل' },
                { label: 'الأمان', value: 'ABS/ESP' }
            ],
            count: 1, fuel: 'diesel'
        }, ...cars]);
    };




    const removeCar = (index: number) => {
        if (!confirm('هل أنت متأكد من حذف هذه السيارة؟')) return;
        onChange(cars.filter((_, i) => i !== index));
    };

    return (
        <section className="admin-section" style={{ background: '#111', padding: '2rem', borderRadius: 24, marginBottom: '3rem', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="admin-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 900 }}>{title}</h2>
                <button onClick={addCar} style={{
                    background: '#22c55e', color: '#fff', border: 'none',
                    padding: '0.8rem 1.5rem', borderRadius: 12, fontWeight: 800,
                    cursor: 'pointer', boxShadow: '0 8px 16px rgba(34,197,94,0.2)'
                }}>➕ إضافة سيارة جديدة</button>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '2.5rem',
                maxWidth: '900px',
                margin: '0 auto'
            }}>


                {cars.map((car, i) => (
                    <div key={car.id} style={{
                        background: '#141414', padding: '1.2rem', borderRadius: 24,
                        border: '1px solid rgba(255,255,255,0.06)', position: 'relative',
                        transition: 'all 0.3s', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                    }}>
                        {/* HEADER: Title & Actions */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem', paddingBottom: '0.8rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '1.2rem' }}>🚗</span>
                                <div style={{ fontWeight: 900, fontSize: '1.1rem', color: '#fff' }}>{typeof car.name === 'object' ? car.name.ar : car.name}</div>
                            </div>
                            <div style={{ display: 'flex', gap: '0.6rem' }}>
                                {customAction && (
                                    <button
                                        onClick={() => customAction.onClick(car, i)}
                                        title={customAction.label}
                                        style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)', color: '#e60000', width: 34, height: 34, borderRadius: 10, cursor: 'pointer', transition: 'all 0.2s' }}
                                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,175,55,0.2)'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(212,175,55,0.1)'}
                                    >⭐</button>
                                )}
                                <button onClick={() => removeCar(i)} title="حذف" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', width: 34, height: 34, borderRadius: 10, cursor: 'pointer', transition: 'all 0.2s' }}
                                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.2)'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
                                >🗑️</button>
                            </div>
                        </div>

                        <div className="car-card-flex" style={{ display: 'flex', gap: '1.2rem' }}>
                            {/* LEFT: Image Section */}
                            <div className="car-card-img" style={{ width: 180, flexShrink: 0 }}>
                                {/* Main Image */}
                                <div style={{ fontSize: '0.6rem', color: '#555', fontWeight: 900, textTransform: 'uppercase', marginBottom: 4, letterSpacing: 1 }}>📸 الصورة الرئيسية</div>
                                <div style={{ width: '100%', height: 120, background: '#000', borderRadius: 14, overflow: 'hidden', border: '1px solid #222', marginBottom: '0.5rem', position: 'relative' }}>
                                    {car.img
                                        ? <img src={car.img} alt="car" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        : <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#444', fontSize: '0.7rem' }}>NO IMAGE</div>}
                                    {car.img && (
                                        <button
                                            onClick={() => updateCar(i, 'img', '')}
                                            title="حذف الصورة الرئيسية"
                                            style={{ position: 'absolute', top: 4, right: 4, background: 'rgba(239,68,68,0.9)', border: 'none', color: '#fff', width: 22, height: 22, borderRadius: '50%', cursor: 'pointer', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                        >✕</button>
                                    )}
                                </div>
                                <button
                                    onClick={() => {
                                        const fi = document.createElement('input');
                                        fi.type = 'file';
                                        fi.accept = 'image/png, image/jpeg, image/webp, image/gif';
                                        fi.onchange = async (e: any) => {
                                            const file = e.target.files[0];
                                            if (!file) return;
                                            const formData = new FormData();
                                            formData.append('image', file);
                                            try {
                                                const res = await fetch(NC_API + '/upload', { method: 'POST', body: formData });
                                                const data = await res.json();
                                                if (data.url) updateCar(i, 'img', data.url);
                                            } catch (err) {
                                                alert('Upload failed!');
                                            }
                                        };
                                        fi.click();
                                    }}
                                    style={{ width: '100%', background: '#3b82f6', color: '#fff', border: 'none', padding: '0.45rem', borderRadius: 10, cursor: 'pointer', fontSize: '0.72rem', fontWeight: 700, transition: 'background 0.2s' }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#2563eb'}
                                    onMouseLeave={e => e.currentTarget.style.background = '#3b82f6'}
                                >🖼️ تغيير / رفع صورة</button>

                                {/* Gallery Photos */}
                                <div style={{ marginTop: '0.9rem' }}>
                                    <div style={{ fontSize: '0.6rem', color: '#555', fontWeight: 900, textTransform: 'uppercase', marginBottom: 6, letterSpacing: 1 }}>
                                        🖼️ معرض الصور ({car.images?.length || 0})
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
                                        {(car.images || []).map((imgUrl: string, idx: number) => (
                                            <div key={idx} style={{ position: 'relative', width: '100%', paddingBottom: '66%', borderRadius: 8, overflow: 'hidden', border: '1px solid #2a2a2a' }}>
                                                <img src={imgUrl} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                                                <button
                                                    onClick={() => {
                                                        const newImgs = (car.images || []).filter((_: string, ii: number) => ii !== idx);
                                                        updateCar(i, 'images', newImgs);
                                                    }}
                                                    title="حذف هذه الصورة"
                                                    style={{ position: 'absolute', top: 2, right: 2, background: 'rgba(239,68,68,0.92)', border: 'none', color: '#fff', width: 18, height: 18, borderRadius: '50%', cursor: 'pointer', fontSize: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}
                                                >✕</button>
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        onClick={() => {
                                            const fi = document.createElement('input');
                                            fi.type = 'file';
                                            fi.accept = 'image/png, image/jpeg, image/webp, image/gif';
                                            fi.multiple = true;
                                            fi.onchange = async (e: any) => {
                                                const files = Array.from(e.target.files) as File[];
                                                for (const file of files) {
                                                    const formData = new FormData();
                                                    formData.append('image', file);
                                                    try {
                                                        const res = await fetch(NC_API + '/upload', { method: 'POST', body: formData });
                                                        const data = await res.json();
                                                        if (data.url) updateCar(i, 'images', [...(car.images || []), data.url]);
                                                    } catch (err) {
                                                        alert('Upload failed!');
                                                    }
                                                }
                                            };
                                            fi.click();
                                        }}
                                        style={{ width: '100%', marginTop: 6, background: 'linear-gradient(45deg,#b8860b,#e60000)', color: '#fff', border: 'none', padding: '0.45rem', borderRadius: 8, cursor: 'pointer', fontSize: '0.72rem', fontWeight: 700 }}
                                    >➕ إضافة صور للمعرض</button>
                                </div>
                            </div>


                            {/* RIGHT: Detailed Inputs Grid */}
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {/* Multilingual Name */}
                                <div style={{ background: '#1e1e1e', padding: '0.8rem', borderRadius: 14, border: '1px solid #222' }}>
                                    <label style={{ display: 'block', fontSize: '0.7rem', color: '#e60000', marginBottom: 8, fontWeight: 900 }}>
                                        <span style={{ fontSize: '1.2rem', verticalAlign: 'middle', marginLeft: '6px' }}>🏷️</span> الاسم (AR / FR / EN)
                                    </label>
                                    <div className="multi-lang-flex" style={{ display: 'flex', gap: '0.4rem' }}>
                                        <input type="text" placeholder="AR" value={typeof car.name === 'object' ? car.name.ar : car.name} onChange={e => updateCar(i, 'name', typeof car.name === 'object' ? { ...car.name, ar: e.target.value } : { ar: e.target.value, fr: car.name, en: car.name })} style={{ flex: 1, padding: '0.5rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.75rem' }} />
                                        <input type="text" placeholder="FR" value={typeof car.name === 'object' ? car.name.fr : ''} onChange={e => updateCar(i, 'name', typeof car.name === 'object' ? { ...car.name, fr: e.target.value } : { ar: car.name, fr: e.target.value, en: car.name })} style={{ flex: 1, padding: '0.5rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.75rem' }} />
                                        <input type="text" placeholder="EN" value={typeof car.name === 'object' ? car.name.en : ''} onChange={e => updateCar(i, 'name', typeof car.name === 'object' ? { ...car.name, en: e.target.value } : { ar: car.name, fr: car.name, en: e.target.value })} style={{ flex: 1, padding: '0.5rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.75rem' }} />
                                    </div>
                                </div >

                                {/* Multilingual Subtitle */}
                                < div style={{ background: '#1e1e1e', padding: '0.8rem', borderRadius: 14, border: '1px solid #222' }}>
                                    <label style={{ display: 'block', fontSize: '0.7rem', color: '#e60000', marginBottom: 8, fontWeight: 900 }}>
                                        <span style={{ fontSize: '1.2rem', verticalAlign: 'middle', marginLeft: '6px' }}>📄</span> الوصف (AR / FR / EN)
                                    </label>
                                    <div className="multi-lang-flex" style={{ display: 'flex', gap: '0.4rem' }}>
                                        <input type="text" placeholder="AR" value={typeof car.subtitle === 'object' ? car.subtitle.ar : car.subtitle} onChange={e => updateCar(i, 'subtitle', typeof car.subtitle === 'object' ? { ...car.subtitle, ar: e.target.value } : { ar: e.target.value, fr: car.subtitle, en: car.subtitle })} style={{ flex: 1, padding: '0.5rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.75rem' }} />
                                        <input type="text" placeholder="FR" value={typeof car.subtitle === 'object' ? car.subtitle.fr : ''} onChange={e => updateCar(i, 'subtitle', typeof car.subtitle === 'object' ? { ...car.subtitle, fr: e.target.value } : { ar: car.subtitle, fr: e.target.value, en: car.subtitle })} style={{ flex: 1, padding: '0.5rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.75rem' }} />
                                        <input type="text" placeholder="EN" value={typeof car.subtitle === 'object' ? car.subtitle.en : ''} onChange={e => updateCar(i, 'subtitle', typeof car.subtitle === 'object' ? { ...car.subtitle, en: e.target.value } : { ar: car.subtitle, fr: car.subtitle, en: e.target.value })} style={{ flex: 1, padding: '0.5rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.75rem' }} />
                                    </div>
                                </div >

                                {/* Symmetry Grid for small inputs */}
                                < div className="field-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
                                    <div className="field">
                                        <label style={{ display: 'block', fontSize: '0.65rem', color: '#666', marginBottom: 4 }}>
                                            <span style={{ fontSize: '1.1rem', verticalAlign: 'middle', marginLeft: '4px' }}>💸</span> السعر (DH)
                                        </label>
                                        <input type="number" value={car.price} onChange={e => updateCar(i, 'price', Number(e.target.value))} style={{ width: '100%', padding: '0.6rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.8rem' }} />
                                    </div>
                                    <div className="field">
                                        <label style={{ display: 'block', fontSize: '0.65rem', color: '#666', marginBottom: 4 }}>
                                            <span style={{ fontSize: '1.1rem', verticalAlign: 'middle', marginLeft: '4px' }}>📌</span> الصنف
                                        </label>
                                        <input type="text" value={car.category} placeholder="SUV / VIP" onChange={e => updateCar(i, 'category', e.target.value)} style={{ width: '100%', padding: '0.6rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.8rem' }} />
                                    </div>
                                    <div className="field">
                                        <label style={{ display: 'block', fontSize: '0.65rem', color: '#666', marginBottom: 4 }}>
                                            <span style={{ fontSize: '1.1rem', verticalAlign: 'middle', marginLeft: '4px' }}>🏎️</span> العدد
                                        </label>
                                        <input type="number" value={car.count || 0} onChange={e => updateCar(i, 'count', Number(e.target.value))} style={{ width: '100%', padding: '0.6rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.8rem' }} />
                                    </div>
                                    <div className="field">
                                        <label style={{ display: 'block', fontSize: '0.65rem', color: '#666', marginBottom: 4 }}>
                                            <span style={{ fontSize: '1.1rem', verticalAlign: 'middle', marginLeft: '4px' }}>⛽</span> الوقود
                                        </label>
                                        <select value={car.fuel || 'diesel'} onChange={e => updateCar(i, 'fuel', e.target.value)} style={{ width: '100%', padding: '0.55rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.8rem' }}>
                                            <option value="diesel">ديزل</option>
                                            <option value="petrol">بنزين</option>
                                            <option value="both">ديزل و بنزين معا</option>
                                        </select>
                                    </div>

                                    {/* New Fields: Places / Valises / Portes / Clim */}
                                    <div className="field">
                                        <label style={{ display: 'block', fontSize: '0.65rem', color: '#666', marginBottom: 4 }}>
                                            <span style={{ fontSize: '1.1rem', verticalAlign: 'middle', marginLeft: '4px' }}>🧑</span> المقاعد (Places)
                                        </label>
                                        <input type="number" value={car.places || ''} placeholder="5" onChange={e => updateCar(i, 'places', Number(e.target.value) || '')} style={{ width: '100%', padding: '0.6rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.8rem' }} />
                                    </div>
                                    <div className="field">
                                        <label style={{ display: 'block', fontSize: '0.65rem', color: '#666', marginBottom: 4 }}>
                                            <span style={{ fontSize: '1.1rem', verticalAlign: 'middle', marginLeft: '4px' }}>🧳</span> الحقائب (Valises)
                                        </label>
                                        <input type="number" value={car.valises || ''} placeholder="3" onChange={e => updateCar(i, 'valises', Number(e.target.value) || '')} style={{ width: '100%', padding: '0.6rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.8rem' }} />
                                    </div>
                                    <div className="field">
                                        <label style={{ display: 'block', fontSize: '0.65rem', color: '#666', marginBottom: 4 }}>
                                            <span style={{ fontSize: '1.1rem', verticalAlign: 'middle', marginLeft: '4px' }}>🚪</span> الأبواب (Portes)
                                        </label>
                                        <input type="number" value={car.portes || ''} placeholder="5" onChange={e => updateCar(i, 'portes', Number(e.target.value) || '')} style={{ width: '100%', padding: '0.6rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.8rem' }} />
                                    </div>
                                    <div className="field">
                                        <label style={{ display: 'block', fontSize: '0.65rem', color: '#666', marginBottom: 4 }}>
                                            <span style={{ fontSize: '1.1rem', verticalAlign: 'middle', marginLeft: '4px' }}>❄️</span> المكيف (Clim)
                                        </label>
                                        <select value={car.clim || ''} onChange={e => updateCar(i, 'clim', e.target.value)} style={{ width: '100%', padding: '0.55rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.8rem' }}>
                                            <option value="">—</option>
                                            <option value="A/C">A/C</option>
                                            <option value="Climatisé">Climatisé</option>
                                            <option value="Sans A/C">Sans A/C</option>
                                        </select>
                                    </div>

                                    <div className="field" style={{ gridColumn: 'span 2' }}>
                                        <label style={{ display: 'block', fontSize: '0.65rem', color: '#666', marginBottom: 4 }}>
                                            <span style={{ fontSize: '1.1rem', verticalAlign: 'middle', marginLeft: '4px' }}>🏆</span> العلامة (Badge)
                                        </label>
                                        <input type="text" value={car.badge} placeholder="NEW / LUXURY" onChange={e => updateCar(i, 'badge', e.target.value)} style={{ width: '100%', padding: '0.6rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 8, fontSize: '0.8rem' }} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* BOTTOM: Specs Section (Compact) */}
                        <div style={{ marginTop: '1.2rem', padding: '1rem', background: '#0a0a0a', borderRadius: 16, border: '1px solid rgba(255,255,255,0.03)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#555' }}>
                                    <span style={{ fontSize: '1.1rem', verticalAlign: 'middle', marginLeft: '4px' }}>⚙️</span> الخصائص التقنية
                                </span>

                                <button onClick={() => {
                                    const newSpecs = [...(car.specs || []), { label: '', value: '' }];
                                    updateCar(i, 'specs', newSpecs);
                                }} style={{ background: 'rgba(255,255,255,0.03)', color: '#888', border: '1px solid #333', padding: '0.3rem 0.6rem', borderRadius: 8, cursor: 'pointer', fontSize: '0.65rem' }}>+ إضافة</button>
                            </div>
                            <div className="car-specs-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                                {(car.specs || []).map((spec: any, sIdx: number) => (
                                    <div key={sIdx} style={{ position: 'relative', display: 'flex', gap: '4px', background: '#111', padding: '0.4rem', borderRadius: 10, border: '1px solid #222' }}>
                                        <input type="text" placeholder="السمة" value={typeof spec.label === 'object' ? spec.label.ar : spec.label} onChange={e => {
                                            const newSpecs = [...car.specs]; newSpecs[sIdx].label = e.target.value; updateCar(i, 'specs', newSpecs);
                                        }} style={{ width: '40%', background: 'transparent', border: 'none', color: '#666', fontSize: '0.65rem', outline: 'none' }} />
                                        <input type="text" placeholder="القيمة" value={typeof spec.value === 'object' ? spec.value.ar : spec.value} onChange={e => {
                                            const newSpecs = [...car.specs]; newSpecs[sIdx].value = e.target.value; updateCar(i, 'specs', newSpecs);
                                        }} style={{ width: '60%', background: 'transparent', border: 'none', color: '#fff', fontSize: '0.75rem', fontWeight: 'bold', outline: 'none' }} />
                                        <button onClick={() => {
                                            const newSpecs = car.specs.filter((_: any, idx: number) => idx !== sIdx); updateCar(i, 'specs', newSpecs);
                                        }} style={{ background: 'none', border: 'none', color: '#444', cursor: 'pointer', fontSize: '0.8rem' }}>✕</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </section>
    );
}

