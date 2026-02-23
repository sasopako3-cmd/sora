import { useState, useEffect } from 'react';

const ADMIN_USER = 'admin';
const ADMIN_PASS = '6543210';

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
            background: '#0a0a0a', minHeight: '100vh', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Cairo', sans-serif", padding: '1rem',
        }}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap');
                @keyframes fadeIn { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
                @keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-8px)} 40%,80%{transform:translateX(8px)} }
                @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
                @keyframes spinRing { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }
                .login-input:focus { border-color: #d4af37 !important; outline: none; }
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
                                    <stop offset="0%" stopColor="#d4af37" stopOpacity="0.8" />
                                    <stop offset="50%" stopColor="#fffbe6" stopOpacity="0.2" />
                                    <stop offset="100%" stopColor="#d4af37" stopOpacity="0.8" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <img src="/images/logo.png" alt="Logo" style={{
                            position: 'absolute', inset: '12px',
                            width: 'calc(100% - 24px)', height: 'calc(100% - 24px)',
                            objectFit: 'contain',
                            filter: 'drop-shadow(0 0 12px rgba(212,175,55,0.5))',
                        }} />
                    </div>
                    <div style={{ fontWeight: 900, fontSize: '1.4rem', color: '#d4af37', letterSpacing: '1px' }}>نور كوتشيس</div>
                    <div style={{ fontSize: '0.6rem', letterSpacing: '3px', color: 'rgba(255,255,255,0.3)', marginTop: 4, fontWeight: 700 }}>ADMIN PANEL</div>
                </div>

                {/* Login card */}
                <div style={{
                    background: '#111', border: '1px solid rgba(212,175,55,0.2)',
                    borderRadius: 24, padding: '2.5rem 2rem',
                    boxShadow: '0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,175,55,0.05)',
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
                            background: 'linear-gradient(45deg, #b8860b, #d4af37)',
                            color: '#000', fontWeight: 900, fontSize: '1rem',
                            cursor: 'pointer', fontFamily: "'Cairo', sans-serif",
                            boxShadow: '0 8px 24px rgba(212,175,55,0.25)',
                            transition: 'all 0.3s',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(212,175,55,0.4)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 24px rgba(212,175,55,0.25)'; }}
                        >
                            🔓 دخول إلى لوحة التحكم
                        </button>
                    </form>
                </div>

                <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                    <a href="/" style={{ color: 'rgba(255,255,255,0.25)', textDecoration: 'none', fontSize: '0.8rem' }}
                        onMouseEnter={e => e.currentTarget.style.color = '#d4af37'}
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

    // Show login if not authenticated
    if (!authed) return <LoginScreen onLogin={() => setAuthed(true)} />;

    useEffect(() => {
        fetch(`/api/data?_t=${Date.now()}`)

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
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            await fetch('/api/data', {

                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            alert('تم الحفظ بنجاح! (Saved successfully)');
        } catch (err) {
            alert('حدث خطأ أثناء الحفظ');
        }
        setSaving(false);
    };

    if (loading) return <div style={{ color: '#fff', padding: '2rem', textAlign: 'center', fontFamily: 'sans-serif' }}>جاري التحميل...</div>;
    if (!data) return <div style={{ color: '#fff', padding: '2rem' }}>Error loading data.</div>;

    return (
        <div dir="rtl" style={{ background: '#0a0a0a', color: '#fff', fontFamily: "'Cairo', sans-serif", minHeight: '100vh', padding: '2rem' }}>
            <div style={{ maxWidth: 1000, margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid #333', paddingBottom: '1rem' }}>
                    <h1 style={{ color: '#d4af37' }}>لوحة التحكم - نور كوتشيس (Admin Panel)</h1>
                    <div>
                        <a href="/" style={{ color: '#aaa', textDecoration: 'none', marginRight: '1rem' }}>← العودة للموقع (Back to site)</a>
                        <button onClick={handleSave} disabled={saving} style={{ background: '#d4af37', color: '#000', border: 'none', padding: '0.8rem 1.5rem', borderRadius: 8, fontWeight: 'bold', cursor: 'pointer' }}>
                            {saving ? 'جارٍ الحفظ...' : '💾 حفظ التعديلات (Save All Changes)'}
                        </button>
                        <button onClick={() => { sessionStorage.removeItem('nc_admin_auth'); setAuthed(false); }} style={{
                            background: 'rgba(239,68,68,0.12)', color: '#f87171',
                            border: '1px solid rgba(239,68,68,0.25)',
                            padding: '0.8rem 1.2rem', borderRadius: 8,
                            fontWeight: 700, cursor: 'pointer', fontSize: '0.85rem',
                        }}>
                            🔒 خروج
                        </button>
                    </div>
                </div>

                {/* PHONES SECTION */}
                <section style={{ background: '#111', padding: '1.5rem', borderRadius: 12, marginBottom: '2rem', border: '1px solid #222' }}>
                    <h2 style={{ marginBottom: '1rem' }}>📱 أرقام الهواتف (Phone Numbers)</h2>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        {['phone1', 'phone2', 'phone3'].map(k => (
                            <div key={k} style={{ flex: 1 }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#888' }}>{k}</label>
                                <input
                                    type="text"
                                    value={data.phones[k]}
                                    onChange={e => setData({ ...data, phones: { ...data.phones, [k]: e.target.value } })}
                                    style={{ width: '100%', padding: '0.8rem', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: 6 }}
                                />
                            </div>
                        ))}
                    </div>
                </section>

                {/* CARS EDITOR COMPONENT */}
                <CarListEditor
                    title="🚗 الأسطول الرئيسي (Main Fleet)"
                    cars={data.fleet}
                    onChange={newFleet => setData({ ...data, fleet: newFleet })}
                    customAction={{
                        label: '⭐ إضافة للعروض الترويجية',
                        color: '#d4af37',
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

                <CarListEditor
                    title="🎁 سيارات العرض الترويجي (Promo Cars)"
                    cars={data.promoCars}
                    onChange={newPromo => setData({ ...data, promoCars: newPromo })}
                />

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
        onChange([...cars, { id: Date.now(), name: 'سيارة جديدة', subtitle: '', category: '', badge: '', price: 0, img: '', color: '#d4af37', specs: [] }]);
    };

    const removeCar = (index: number) => {
        if (!confirm('هل أنت متأكد من حذف هذه السيارة؟')) return;
        onChange(cars.filter((_, i) => i !== index));
    };

    return (
        <section style={{ background: '#111', padding: '1.5rem', borderRadius: 12, marginBottom: '2rem', border: '1px solid #222' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2>{title}</h2>
                <button onClick={addCar} style={{ background: '#22c55e', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: 6, cursor: 'pointer' }}>➕ إضافة سيارة</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {cars.map((car, i) => (
                    <div key={car.id} style={{ background: '#1a1a1a', padding: '1.5rem', borderRadius: 8, border: '1px solid #333', position: 'relative' }}>
                        <div style={{ position: 'absolute', top: 10, left: 10, display: 'flex', gap: '0.5rem' }}>
                            {customAction && (
                                <button
                                    onClick={() => customAction.onClick(car, i)}
                                    style={{ background: `rgba(212,175,55,0.1)`, border: `1px solid ${customAction.color}`, color: customAction.color, padding: '0.3rem 0.8rem', borderRadius: 4, cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px', transition: 'all 0.2s' }}
                                    onMouseEnter={e => e.currentTarget.style.background = customAction.color}
                                    onMouseLeave={e => e.currentTarget.style.background = `rgba(212,175,55,0.1)`}
                                >
                                    {customAction.label}
                                </button>
                            )}
                            <button onClick={() => removeCar(i)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '0.3rem 0.8rem', borderRadius: 4, cursor: 'pointer' }}>🗑️ حذف</button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: 4 }}>الاسم (Name)</label>
                                <input type="text" value={car.name} onChange={e => updateCar(i, 'name', e.target.value)} style={{ width: '100%', padding: '0.6rem', background: '#000', border: '1px solid #444', color: '#fff', borderRadius: 4 }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: 4 }}>الوصف أو العدد (Subtitle)</label>
                                <input type="text" value={car.subtitle} onChange={e => updateCar(i, 'subtitle', e.target.value)} style={{ width: '100%', padding: '0.6rem', background: '#000', border: '1px solid #444', color: '#fff', borderRadius: 4 }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: 4 }}>السعر (Price)</label>
                                <input type="number" value={car.price} onChange={e => updateCar(i, 'price', Number(e.target.value))} style={{ width: '100%', padding: '0.6rem', background: '#000', border: '1px solid #444', color: '#fff', borderRadius: 4 }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: 4 }}>الصورة (Image Upload/URL)</label>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <input type="text" value={car.img} onChange={e => updateCar(i, 'img', e.target.value)} style={{ flex: 1, padding: '0.6rem', background: '#000', border: '1px solid #444', color: '#fff', borderRadius: 4 }} placeholder="Image URL / Path..." />
                                    <button
                                        onClick={() => {
                                            const fileInput = document.createElement('input');
                                            fileInput.type = 'file';
                                            fileInput.accept = 'image/*';
                                            fileInput.onchange = async (e: any) => {
                                                const file = e.target.files[0];
                                                if (!file) return;
                                                const formData = new FormData();
                                                formData.append('image', file);
                                                try {
                                                    const res = await fetch('/api/upload', {
                                                        method: 'POST',
                                                        body: formData
                                                    });

                                                    const data = await res.json();
                                                    if (data.url) updateCar(i, 'img', data.url);
                                                } catch (err) {
                                                    alert('Upload failed!');
                                                }
                                            };
                                            fileInput.click();
                                        }}
                                        style={{ background: '#3b82f6', color: '#fff', border: 'none', padding: '0 0.8rem', borderRadius: 4, cursor: 'pointer', fontWeight: 'bold' }}
                                    >
                                        تحميل (Upload)
                                    </button>
                                </div>
                                {car.img && <img src={car.img} alt="Preview" style={{ height: 60, marginTop: '0.5rem', borderRadius: 4, objectFit: 'cover' }} />}
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: 4 }}>الفئة (Category)</label>
                                <input type="text" value={car.category} onChange={e => updateCar(i, 'category', e.target.value)} style={{ width: '100%', padding: '0.6rem', background: '#000', border: '1px solid #444', color: '#fff', borderRadius: 4 }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: 4 }}>الشارة (Badge)</label>
                                <input type="text" value={car.badge} onChange={e => updateCar(i, 'badge', e.target.value)} style={{ width: '100%', padding: '0.6rem', background: '#000', border: '1px solid #444', color: '#fff', borderRadius: 4 }} />
                            </div>
                        </div>

                        {/* Specs Editor */}
                        <div style={{ background: '#222', padding: '1rem', borderRadius: 6, border: '1px solid #444' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <label style={{ fontSize: '0.9rem', color: '#ccc', fontWeight: 'bold' }}>⚙️ المواصفات (Specs - e.g. Diesel, Manual, Seats)</label>
                                <button onClick={() => {
                                    const newSpecs = [...(car.specs || []), { label: 'جديد', value: '...' }];
                                    updateCar(i, 'specs', newSpecs);
                                }} style={{ background: '#22c55e', color: '#fff', border: 'none', padding: '0.3rem 0.6rem', borderRadius: 4, cursor: 'pointer', fontSize: '0.8rem' }}>
                                    + إضافة مواصفة
                                </button>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                {car.specs && car.specs.map((spec: any, specIndex: number) => (
                                    <div key={specIndex} style={{ display: 'flex', gap: '0.5rem', background: '#000', padding: '0.5rem', borderRadius: 4, border: '1px solid #333' }}>
                                        <input
                                            type="text"
                                            value={spec.label}
                                            placeholder="العنوان (Label)"
                                            onChange={e => {
                                                const newSpecs = [...car.specs];
                                                newSpecs[specIndex].label = e.target.value;
                                                updateCar(i, 'specs', newSpecs);
                                            }}
                                            style={{ flex: 1, padding: '0.4rem', background: '#111', border: '1px solid #444', color: '#fff', borderRadius: 4 }}
                                        />
                                        <input
                                            type="text"
                                            value={spec.value}
                                            placeholder="القيمة (Value)"
                                            onChange={e => {
                                                const newSpecs = [...car.specs];
                                                newSpecs[specIndex].value = e.target.value;
                                                updateCar(i, 'specs', newSpecs);
                                            }}
                                            style={{ flex: 1, padding: '0.4rem', background: '#111', border: '1px solid #444', color: '#fff', borderRadius: 4 }}
                                        />
                                        <button onClick={() => {
                                            const newSpecs = car.specs.filter((_: any, idx: number) => idx !== specIndex);
                                            updateCar(i, 'specs', newSpecs);
                                        }} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '0 0.5rem', borderRadius: 4, cursor: 'pointer' }}>✕</button>
                                    </div>
                                ))}
                                {(!car.specs || car.specs.length === 0) && <div style={{ color: '#666', fontSize: '0.8rem' }}>لا توجد مواصفات (No specs added)</div>}
                            </div>
                        </div>

                        {/* Gallery Editor */}
                        <div style={{ background: '#222', padding: '1rem', borderRadius: 6, border: '1px solid #444', marginTop: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <label style={{ fontSize: '0.9rem', color: '#ccc', fontWeight: 'bold' }}>📸 معرض الصور الإضافية (Gallery)</label>
                                <button onClick={() => {
                                    const newImages = [...(car.images || []), ''];
                                    updateCar(i, 'images', newImages);
                                }} style={{ background: '#22c55e', color: '#fff', border: 'none', padding: '0.3rem 0.6rem', borderRadius: 4, cursor: 'pointer', fontSize: '0.8rem' }}>
                                    + إضافة صورة
                                </button>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {car.images && car.images.map((imgUrl: string, imgIndex: number) => (
                                    <div key={imgIndex} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                        <input
                                            type="text"
                                            value={imgUrl}
                                            placeholder="Image URL / Path..."
                                            onChange={e => {
                                                const newImages = [...car.images];
                                                newImages[imgIndex] = e.target.value;
                                                updateCar(i, 'images', newImages);
                                            }}
                                            style={{ flex: 1, padding: '0.4rem', background: '#111', border: '1px solid #444', color: '#fff', borderRadius: 4 }}
                                        />
                                        <button
                                            onClick={() => {
                                                const fileInput = document.createElement('input');
                                                fileInput.type = 'file';
                                                fileInput.accept = 'image/*';
                                                fileInput.onchange = async (e: any) => {
                                                    const file = e.target.files[0];
                                                    if (!file) return;
                                                    const formData = new FormData();
                                                    formData.append('image', file);
                                                    try {
                                                        const res = await fetch('/api/upload', {
                                                            method: 'POST',
                                                            body: formData
                                                        });

                                                        const data = await res.json();
                                                        if (data.url) {
                                                            const newImages = [...car.images];
                                                            newImages[imgIndex] = data.url;
                                                            updateCar(i, 'images', newImages);
                                                        }
                                                    } catch (err) {
                                                        alert('Upload failed!');
                                                    }
                                                };
                                                fileInput.click();
                                            }}
                                            style={{ background: '#3b82f6', color: '#fff', border: 'none', padding: '0.4rem 0.8rem', borderRadius: 4, cursor: 'pointer', fontSize: '0.8rem' }}
                                        >
                                            تحميل (Upload)
                                        </button>
                                        {imgUrl && <img src={imgUrl} alt="preview" style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 4 }} />}
                                        <button onClick={() => {
                                            const newImages = car.images.filter((_: any, idx: number) => idx !== imgIndex);
                                            updateCar(i, 'images', newImages);
                                        }} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '0.4rem 0.6rem', borderRadius: 4, cursor: 'pointer' }}>✕</button>
                                    </div>
                                ))}
                                {(!car.images || car.images.length === 0) && <div style={{ color: '#666', fontSize: '0.8rem' }}>لا توجد صور إضافية (No additional images)</div>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
