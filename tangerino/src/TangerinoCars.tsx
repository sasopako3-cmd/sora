import { useEffect } from 'react';
import './tangerino_styles.css';

export default function TangerinoCars() {
    useEffect(() => {
        // Load their script logic
        const script = document.createElement('script');
        script.src = '/tangerino_script.js';
        script.async = true;
        document.body.appendChild(script);
        return () => {
            if (document.body.contains(script)) {
                document.body.removeChild(script);
            }
        }
    }, []);

    return (
        <div id="tangerino-wrapper">

            {/**/}
            <nav className="navbar">
                <div className="container">
                    <div className="nav-content">
                        <div className="logo">
                            <a href="index.html" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
                                <div className="logo-image-container navbar-logo">
                                    <img src="https://tangerinocars.com/lol.png" alt="TANGERINO CAR Logo" className="logo-image" />
                                </div>
                                <div className="logo-text-navbar">
                                    <span className="logo-text-navbar-white">TANGERINO</span>
                                    <span className="logo-text-navbar-blue">CARS</span>
                                </div>
                            </a>
                        </div>
                        <ul className="nav-menu">
                            <li><a href="index.html#home" className="nav-link">Home</a></li>
                            <li><a href="index.html#services" className="nav-link">Services</a></li>
                            <li><a href="index.html#cta" className="nav-link">Contact</a></li>
                        </ul>
                        <a href="index.html#cars" className="btn-primary nav-cta">View Fleet</a>
                        <div className="hamburger">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>
            </nav>

            {/**/}
            <section id="home" className="hero">
                <div className="hero-background">
                    <div className="hero-overlay"></div>
                    <div className="animated-shapes">
                        <div className="car-shape car-shape-1">
                            <svg viewBox="0 0 200 100" fill="none" >
                                <path d="M20 60L30 40H170L180 60H20Z" fill="currentColor" opacity="0.1" />
                                <rect x="40" y="50" width="30" height="20" rx="2" fill="currentColor" opacity="0.1" />
                                <rect x="130" y="50" width="30" height="20" rx="2" fill="currentColor" opacity="0.1" />
                                <circle cx="50" cy="80" r="15" fill="currentColor" opacity="0.1" />
                                <circle cx="50" cy="80" r="8" fill="currentColor" opacity="0.2" />
                                <circle cx="150" cy="80" r="15" fill="currentColor" opacity="0.1" />
                                <circle cx="150" cy="80" r="8" fill="currentColor" opacity="0.2" />
                            </svg>
                        </div>
                        <div className="car-shape car-shape-2">
                            <svg viewBox="0 0 200 100" fill="none" >
                                <path d="M20 60L30 40H170L180 60H20Z" fill="currentColor" opacity="0.1" />
                                <rect x="40" y="50" width="30" height="20" rx="2" fill="currentColor" opacity="0.1" />
                                <rect x="130" y="50" width="30" height="20" rx="2" fill="currentColor" opacity="0.1" />
                                <circle cx="50" cy="80" r="15" fill="currentColor" opacity="0.1" />
                                <circle cx="50" cy="80" r="8" fill="currentColor" opacity="0.2" />
                                <circle cx="150" cy="80" r="15" fill="currentColor" opacity="0.1" />
                                <circle cx="150" cy="80" r="8" fill="currentColor" opacity="0.2" />
                            </svg>
                        </div>
                        <div className="car-shape car-shape-3">
                            <svg viewBox="0 0 200 100" fill="none" >
                                <path d="M20 60L30 40H170L180 60H20Z" fill="currentColor" opacity="0.1" />
                                <rect x="40" y="50" width="30" height="20" rx="2" fill="currentColor" opacity="0.1" />
                                <rect x="130" y="50" width="30" height="20" rx="2" fill="currentColor" opacity="0.1" />
                                <circle cx="50" cy="80" r="15" fill="currentColor" opacity="0.1" />
                                <circle cx="50" cy="80" r="8" fill="currentColor" opacity="0.2" />
                                <circle cx="150" cy="80" r="15" fill="currentColor" opacity="0.1" />
                                <circle cx="150" cy="80" r="8" fill="currentColor" opacity="0.2" />
                            </svg>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            <span className="title-line">Your Perfect</span>
                            <span className="title-line highlight">Car Rental</span>
                            <span className="title-line">Solution</span>
                        </h1>
                        <p className="hero-subtitle">Quality car rental service with a wide selection of vehicles, from economy to luxury. Find your ideal ride today.</p>
                        <div className="hero-stats">
                            <div className="stat-item">
                                <div className="stat-number" data-target="40">0</div>
                                <div className="stat-label">Available Cars</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number" data-target="300">0</div>
                                <div className="stat-label">Happy Customers</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number" data-target="1">0</div>
                                <div className="stat-label">Locations</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="scroll-indicator">
                    <div className="mouse">
                        <div className="wheel"></div>
                    </div>
                </div>
            </section>


            {/**/}
            <section id="cars" className="featured-cars">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Our Fleet</span>
                        <h2 className="section-title">Our Vehicle Collection</h2>
                        <p className="section-subtitle">Choose from our diverse selection of vehicles, including luxury options</p>
                    </div>
                    <div className="category-filter">
                        <button className="filter-btn active" data-category="all">
                            <span>All Cars</span>
                        </button>
                        <button className="filter-btn" data-category="medium">
                            <span>Medium</span>
                        </button>
                        <button className="filter-btn" data-category="suv">
                            <span>SUV</span>
                        </button>
                        <button className="filter-btn" data-category="luxury">
                            <span>Luxury</span>
                        </button>
                    </div>
                    <div className="cars-scroll-container">
                        <button className="scroll-btn scroll-btn-left" aria-label="Scroll left">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                        <div className="cars-grid-wrapper">
                            <div className="cars-grid">
                                {/**/}
                                <div className="car-card" data-category="medium">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/peugeot.png" alt="Peugeot 208" />
                                        <div className="car-badge">Medium</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Peugeot 208</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic - manual</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 130 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Peugeot%20208" className="btn-primary btn-small">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="medium">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/opel_corsa_colour_business_2025.png" alt="Opel Corsa" />
                                        <div className="car-badge">Medium</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Opel Corsa</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 100 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Clio%205" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="medium">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/renault_24cliotechnohb5rb_angularfront.png" alt="Clio 5" />
                                        <div className="car-badge">Medium</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Renault Clio 5</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic - Manual</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 120 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Dacia%20Logan" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="medium">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/dacia-logan-new.png" alt="Dacia Logan" />
                                        <div className="car-badge">Medium</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Dacia Logan</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Manual</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 90 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Hyundai%20i20" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="medium">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/hyundai_i20.png" alt="Hyundai i20" />
                                        <div className="car-badge">Medium</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Hyundai i20</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 100 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Kia%20Picanto" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="medium">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/kia-picanto-gt-line_2024-06-11-134629_lvgt.png" alt="Kia Picanto" />
                                        <div className="car-badge">Medium</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Kia Picanto</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 67 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Cupra" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                {/**/}
                                <div className="car-card" data-category="suv">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/volkswagen-t-roc-2021.png" alt="Volkswagen T-Roc" />
                                        <div className="car-badge">SUV</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Volkswagen T-Roc</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 190 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Hyundai%20Tucson" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="suv">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/GTW5D5G1UDD2NI_A2B_02_lqail0_4.png" alt="Hyundai Tucson" />
                                        <div className="car-badge">SUV</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Hyundai Tucson</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 230 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Volkswagen%20Tiguan" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="suv">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/e8a1302a697a11d850ed1afdf67bc5ac.png" alt="Volkswagen Tiguan" />
                                        <div className="car-badge">SUV</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Volkswagen Tiguan</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 245 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Volkswagen%20Tiguan" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="suv">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/location-voiture-fes-touareg-2025-final.png" alt="Touareg" />
                                        <div className="car-badge">SUV</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Volkswagen Touareg</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 7 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 340 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Volkswagen%20Touareg" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="suv">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/macan.png" alt="Porsche Macan" />
                                        <div className="car-badge">SUV</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Porsche Macan</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 380 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Porsche%20Macan" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="suv">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/cayenne.png" alt="Porsche Cayenne" />
                                        <div className="car-badge">SUV</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Porsche Cayenne</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 450 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Porsche%20Cayenne" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="suv">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/range.png" alt="Range Rover Sport" />
                                        <div className="car-badge">SUV</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Range Rover Sport</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 525 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Range%20Rover%20Sport" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                {/**/}
                                <div className="car-card" data-category="luxury">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/classa.png" alt="Mercedes Classe A" />
                                        <div className="car-badge">Luxury</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Mercedes Classe A</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 224 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Mercedes%20Classe%20A" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="luxury">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/b9211a3f16089984d229647c79edbcb4.png" alt="Mercedes Classe C" />
                                        <div className="car-badge">Luxury</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Mercedes Classe C</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 258 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Mercedes%20Classe%20C" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="luxury">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/golf8.png" alt="Volkswagen Golf 8.5" />
                                        <div className="car-badge">Luxury</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Volkswagen Golf 8.5</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 245 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Volkswagen%20Golf%208.5" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="luxury">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/A3.png" alt="Audi A3" />
                                        <div className="car-badge">Luxury</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Audi A3</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 190 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Audi%20A3" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>

                                <div className="car-card" data-category="luxury">
                                    <div className="car-image">
                                        <img src="https://tangerinocars.com/voiture/cupra.png" alt="Cupra" />
                                        <div className="car-badge">Luxury</div>
                                        <div className="car-overlay">
                                            <button className="btn-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="car-info">
                                        <h3 className="car-name">Cupra</h3>
                                        <div className="car-specs">
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" /><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" /><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" /></svg> Automatic</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" /><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" /><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" /></svg> 5 Seats</span>
                                            <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" /></svg> 300 HP</span>
                                        </div>
                                        <div className="car-footer">
                                            <a href="booking.html?car=Cupra" className="btn-primary btn-small rent-now-btn">Rent Now</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button className="scroll-btn scroll-btn-right" aria-label="Scroll right">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>
            </section>

            {/**/}
            <section id="services" className="services">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Why Choose Us</span>
                        <h2 className="section-title">Premium Services</h2>
                        <p className="section-subtitle">Experience the difference with our exceptional service</p>
                    </div>
                    <div className="services-grid">
                        <div className="service-card">
                            <div className="service-icon">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <h3>24/7 Support</h3>
                            <p>Round-the-clock assistance for all your needs</p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                                    <path d="M9 11L12 14L22 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M21 12V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <h3>Flexible Booking</h3>
                            <p>Easy cancellation and modification options</p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" />
                                    <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            </div>
                            <h3>Quick Delivery</h3>
                            <p>Fast and reliable vehicle delivery service</p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon">
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <h3>Premium Quality</h3>
                            <p>Only the finest vehicles in perfect condition</p>
                        </div>
                    </div>
                </div>
            </section>

            {/**/}
            <section id="testimonials" className="testimonials">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Customer Reviews</span>
                        <h2 className="section-title">What Our Customers Say</h2>
                        <p className="section-subtitle">Real experiences from satisfied clients</p>
                    </div>
                    <div className="testimonials-grid">
                        <div className="testimonial-card">
                            <div className="testimonial-header">
                                <div className="testimonial-avatar">
                                    <span>AB</span>
                                </div>
                                <div className="testimonial-info">
                                    <h4 className="testimonial-name">Ahmed Benali</h4>
                                    <div className="testimonial-rating">
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                    </div>
                                </div>
                            </div>
                            <p className="testimonial-text">"Excellent service! I rented a Peugeot 208 for a trip from Tangier to Casablanca. The car was clean, fuel-efficient, and the team was very professional. The pickup process at the port was smooth. Highly recommend!"</p>
                            <div className="testimonial-date"></div>
                        </div>

                        <div className="testimonial-card">
                            <div className="testimonial-header">
                                <div className="testimonial-avatar">
                                    <span>JM</span>
                                </div>
                                <div className="testimonial-info">
                                    <h4 className="testimonial-name">James Mitchell</h4>
                                    <div className="testimonial-rating">
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                    </div>
                                </div>
                            </div>
                            <p className="testimonial-text">"Amazing service for our first visit to Morocco! We arrived from Spain via ferry to Tangier and needed a car to explore. The Hyundai Tucson was perfect for our family of 5. The staff spoke excellent English, helped with all the paperwork, and gave us great driving tips. Made our trip to Chefchaouen unforgettable!"</p>
                            <div className="testimonial-date"></div>
                        </div>

                        <div className="testimonial-card">
                            <div className="testimonial-header">
                                <div className="testimonial-avatar">
                                    <span>MA</span>
                                </div>
                                <div className="testimonial-info">
                                    <h4 className="testimonial-name">Mohamed Alami</h4>
                                    <div className="testimonial-rating">
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                    </div>
                                </div>
                            </div>
                            <p className="testimonial-text">"Best car rental in Tangier! I needed a car for business meetings in Rabat and Marrakech. The Mercedes Classe C was in excellent condition and the service was reliable. They even delivered the car to my hotel. Will use again!"</p>
                            <div className="testimonial-date"></div>
                        </div>

                        <div className="testimonial-card">
                            <div className="testimonial-header">
                                <div className="testimonial-avatar">
                                    <span>LM</span>
                                </div>
                                <div className="testimonial-info">
                                    <h4 className="testimonial-name">Laura Martinez</h4>
                                    <div className="testimonial-rating">
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                    </div>
                                </div>
                            </div>
                            <p className="testimonial-text">"Perfect for our Morocco road trip! As tourists from France, we wanted to explore the beautiful north. Rented a Clio 5 for a week and visited Tetouan, Asilah, and the stunning beaches. The car was reliable, fuel-efficient, and perfect for navigating Moroccan cities. The multilingual staff made everything so easy. Highly recommend!"</p>
                            <div className="testimonial-date"></div>
                        </div>

                        <div className="testimonial-card">
                            <div className="testimonial-header">
                                <div className="testimonial-avatar">
                                    <span>YB</span>
                                </div>
                                <div className="testimonial-info">
                                    <h4 className="testimonial-name">Youssef Bensaid</h4>
                                    <div className="testimonial-rating">
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                    </div>
                                </div>
                            </div>
                            <p className="testimonial-text">"Perfect for our road trip from Tangier to Fes! The Volkswagen T-Roc handled the mountain roads beautifully. The staff was very accommodating and helped us with insurance and all necessary documents. The car was clean and well-maintained."</p>
                            <div className="testimonial-date"></div>
                        </div>

                        <div className="testimonial-card">
                            <div className="testimonial-header">
                                <div className="testimonial-avatar">
                                    <span>NA</span>
                                </div>
                                <div className="testimonial-info">
                                    <h4 className="testimonial-name">Nadia Alaoui</h4>
                                    <div className="testimonial-rating">
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                        <span className="star filled">★</span>
                                    </div>
                                </div>
                            </div>
                            <p className="testimonial-text">"Excellent experience! Rented a Range Rover Sport for a special occasion. The car was luxurious and perfect for the trip. The team at TANGERINO CARS is professional, responsive on WhatsApp, and made everything easy. Highly recommend for anyone in Tangier!"</p>

                        </div>
                    </div>
                </div>
            </section>

            {/**/}
            <section id="cta" className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Find Your Perfect Car?</h2>
                        <p>Join thousands of satisfied customers and experience quality car rental service</p>
                        <a href="tel:+212643468996" className="btn-primary btn-large">
                            <span>Start Your Journey</span>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                    </div>
                </div>
            </section>

            {/**/}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-section">
                            <div className="logo">
                                <div className="logo-image-container footer-logo">
                                    <img src="https://tangerinocars.com/lol.png" alt="TANGERINO CAR Logo" className="logo-image" />
                                </div>
                            </div>
                            <p>Quality car rental service offering a wide range of vehicles from economy to luxury, ensuring the perfect ride for every journey.</p>

                        </div>
                        <div className="footer-section">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><a href="#home">Home</a></li>
                                <li><a href="#cars">Our Fleet</a></li>
                                <li><a href="#services">Services</a></li>

                            </ul>
                        </div>
                        <div className="footer-section">
                            <h4>Support</h4>
                            <ul>
                                <li><a href="#">Help Center</a></li>
                                <li><a href="#">FAQ</a></li>
                                <li><a href="#">Terms & Conditions</a></li>
                                <li><a href="#">Privacy Policy</a></li>
                            </ul>
                        </div>
                        <div className="footer-section">
                            <h4>Contact</h4>
                            <ul>
                                <li>Email: Tangerinocars@gmail.com</li>
                                <li>Phone: +212643468996</li>

                            </ul>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2024 TANGERINO CAR. All rights reserved.</p>
                    </div>
                </div>
            </footer>

            {/**/}
            <div className="social-float-container">
                {/**/}
                <a href="https://wa.me/212643468996" target="_blank" className="social-float whatsapp-float" aria-label="Chat on WhatsApp">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" fill="currentColor" />
                    </svg>
                    <span className="social-tooltip">Chat on WhatsApp</span>
                </a>

                {/**/}
                <a href="https://www.instagram.com/location_de_voiture.a.tanger?igsh=N3JkNHc4NW51MzJr" target="_blank" className="social-float instagram-float" aria-label="Follow on Instagram">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" fill="currentColor" />
                    </svg>
                    <span className="social-tooltip">Follow on Instagram</span>
                </a>

                {/**/}
                <a href="https://www.snapchat.com/add/tangerinocar" target="_blank" className="social-float snapchat-float" aria-label="Add on Snapchat">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" >
                        <path d="M12.166 0C5.623 0 .166 5.457.166 12c0 4.5 2.5 8.4 6.2 10.4-.1-.9-.2-2.2.1-3.1.2-.8 1.3-5.4 1.3-5.4s-.3-.7-.3-1.6c0-1.5.9-2.6 2-2.6 1 0 1.4.7 1.4 1.5 0 1-.6 2.3-.9 3.6-.3 1.1.6 2 1.6 2 2 0 3.5-2 3.5-5 0-2.6-1.9-4.4-4.6-4.4-3.1 0-5 2.3-5 4.7 0 1 .4 1.9.8 2.5.1.1.1.2.1.3-.1.3-.3 1.1-.3 1.2-.1.2-.2.2-.4.2-1.4-.6-2.2-2.6-2.2-4.2 0-3.4 2.5-6.5 7.2-6.5 3.8 0 6.7 2.7 6.7 6.3 0 3.8-2.4 6.8-5.7 6.8-1.1 0-2.2-.6-2.5-1.3l-.7 2.6c-.3 1-1 2.2-1.4 2.9 1.1.4 2.3.6 3.5.6 6.5 0 11.8-5.5 11.8-12C24.166 5.457 18.709 0 12.166 0z" fill="currentColor" />
                    </svg>
                    <span className="social-tooltip">Add on Snapchat</span>
                </a>
            </div>

            <script src="script.js"></script>

        </div>
    );
}
