import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Background Image / Overlay */}
      <div className={styles.bgWrapper}>
        <Image
          src="/medical_hero_bg.png"
          alt="AN Medical Systems Background"
          fill
          priority
          quality={100}
          className={styles.bgImage}
        />
        <div className={styles.overlay}></div>
      </div>

      <header className={`${styles.header} animate-fade-in`}>
        <div className={styles.logo}>
          <span className={styles.logoAccent}>AN</span> Medical Systems
        </div>
        <nav className={styles.nav}>
          <a href="#about" className={styles.navLink}>About</a>
          <a href="#products" className={styles.navLink}>Products</a>
          <a href="#services" className={styles.navLink}>Services</a>
          <a href="#careers" className={styles.navLink}>Careers</a>
        </nav>
      </header>

      <main className={styles.main}>
        {/* HERO SECTION */}
        <section className={styles.heroSection}>
          <div className={styles.heroContent}>
            <h1 className={`${styles.title} animate-fade-in delay-100`}>
              Premier Healthcare <br />
              <span className={styles.textGradient}>Technology Partner</span>
            </h1>
            <p className={`${styles.description} animate-fade-in delay-200`}>
              The largest and most trusted distribution partner for Samsung ultrasound systems in North India. Combining advanced technology with dependable service support since 2015.
            </p>
            <div className={`${styles.actions} animate-fade-in delay-300`}>
              <a href="#products" className={styles.primaryButton}>Explore Portfolio</a>
              <a href="#about" className={styles.secondaryButton}>Our Journey</a>
            </div>
            
            <div className={`${styles.statsRow} animate-fade-in delay-300`}>
              <div className={styles.statBox}>
                 <span className={styles.statNum}>800+</span>
                 <span className={styles.statLabel}>Client Hospitals</span>
              </div>
              <div className={styles.statBox}>
                 <span className={styles.statNum}>35+</span>
                 <span className={styles.statLabel}>Professionals</span>
              </div>
               <div className={styles.statBox}>
                 <span className={styles.statNum}>2015</span>
                 <span className={styles.statLabel}>Established</span>
              </div>
            </div>
          </div>
        </section>

        {/* VISION AND MISSION */}
        <section id="about" className={styles.section}>
          <h2 className={styles.sectionTitle}>Vision <span className={styles.textGradient}>& Mission</span></h2>
          <div className={styles.grid2}>
            <div className={styles.glassCard}>
               <div className={styles.cardIcon}>🔭</div>
               <h3 className={styles.cardTitle}>Our Vision</h3>
               <p className={styles.cardText}>To establish AN Medical Systems as a nationally recognized leader in healthcare technology, known for innovation, trust, and excellence in medical equipment solutions.</p>
            </div>
            <div className={styles.glassCard}>
               <div className={styles.cardIcon}>🎯</div>
               <h3 className={styles.cardTitle}>Our Mission</h3>
               <p className={styles.cardText}>To empower healthcare providers with cutting-edge diagnostic technology while maintaining the highest standards of service, integrity, and customer satisfaction.</p>
            </div>
          </div>
        </section>

        {/* JOURNEY & PRESENCE */}
        <section className={`${styles.section} ${styles.altSection}`}>
          <div className={styles.grid2}>
            <div className={styles.infoBlock}>
              <h2 className={styles.sectionTitle}>Our <span className={styles.textGradient}>Journey</span></h2>
              <p className={styles.paragraph}>
                Since its inception in 2015, the company has grown from a focused regional partnership into a dominant force in North India's medical equipment distribution sector. Starting from Lucknow, we expanded strategically to Varanasi, Prayagraj, Kanpur, Bareilly, and Moradabad.
              </p>
            </div>
            <div className={styles.infoBlock}>
              <h2 className={styles.sectionTitle}>Our <span className={styles.textGradient}>Presence</span></h2>
              <p className={styles.paragraph}>
                Headquartered in Lucknow, we operate through multiple regional offices across Uttar Pradesh. Our presence allows us to effectively serve healthcare providers across major urban cities and surrounding semi-urban healthcare markets with prompt service delivery.
              </p>
            </div>
          </div>
        </section>

        {/* PRODUCTS & SOLUTIONS */}
        <section id="products" className={styles.section}>
          <div className={styles.centeredHeader}>
            <h2 className={styles.sectionTitle}>Products & <span className={styles.textGradient}>Solutions</span></h2>
            <p className={styles.sectionSubtitle}>We specialize in high-end diagnostic and imaging equipment, featuring a comprehensive Samsung Healthcare portfolio.</p>
          </div>
          
          <div className={styles.productGrid}>
            <div className={styles.productCard}>
              <div className={styles.productIcon}>🩺</div>
              <h4 className={styles.productTitle}>Samsung HS Series</h4>
              <p className={styles.productDesc}>HS2, HS30, HS40, HS50, HS60. Reliable systems for general imaging and routine diagnostics.</p>
            </div>
            <div className={styles.productCard}>
              <div className={styles.productIcon}>🌟</div>
              <h4 className={styles.productTitle}>Advanced RS Series</h4>
              <p className={styles.productDesc}>RS80A. High-end imaging system designed for specialized and superior premium diagnostics.</p>
            </div>
            <div className={styles.productCard}>
              <div className={styles.productIcon}>⚡</div>
              <h4 className={styles.productTitle}>Samsung R Series</h4>
              <p className={styles.productDesc}>R7, R8. Advanced radiology and multi-specialty versatile ultrasound platforms.</p>
            </div>
            <div className={styles.productCard}>
              <div className={styles.productIcon}>🎒</div>
              <h4 className={styles.productTitle}>Portable Solutions</h4>
              <p className={styles.productDesc}>Compact and flexible imaging solutions engineered specifically for point-of-care usage.</p>
            </div>
            <div className={styles.productCard}>
              <div className={styles.productIcon}>☢️</div>
              <h4 className={styles.productTitle}>Digital Radiography</h4>
              <p className={styles.productDesc}>Complete imaging solutions including advanced DR systems and digital X-ray machines under one roof.</p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className={`${styles.section} ${styles.serviceSection}`}>
          <div className={styles.serviceBox}>
            <h2 className={styles.sectionTitle}>Reliable <span className={styles.textGradient}>Services</span></h2>
            <p className={styles.paragraph}>
              Our service philosophy is centered around reliability and long-term support to ensure uninterrupted performance spanning your equipment's lifecycle.
            </p>
            <ul className={styles.serviceList}>
              <li><span className={styles.check}>✓</span> Expert Installation & Setup</li>
              <li><span className={styles.check}>✓</span> AMC / CMC Services</li>
              <li><span className={styles.check}>✓</span> Preventive Maintenance</li>
              <li><span className={styles.check}>✓</span> Breakdown & Technical Support</li>
              <li><span className={styles.check}>✓</span> Clinical Technical Training</li>
            </ul>
          </div>
        </section>

        {/* CULTURE & CAREERS */}
        <section id="careers" className={styles.section}>
          <div className={styles.grid2}>
            <div className={styles.glassCard}>
               <h3 className={styles.cardTitle}>Work Culture & Gallery</h3>
               <p className={styles.cardText}>We believe our people are our greatest strength. We promote a positive, growth-oriented environment through team engagement, recognition, and continuous learning.</p>
               <br />
               <p className={styles.subtext}>* Gallery of awards, activities, and milestones coming soon.</p>
            </div>
            <div className={styles.glassCard}>
               <h3 className={styles.cardTitle}>Careers</h3>
               <p className={styles.cardText}>At AN Medical Systems, we provide a platform for individuals to grow, learn, and build long-term careers. We value dedication, performance, and innovation, offering opportunities across sales, service, and administrative roles.</p>
               <button style={{marginTop:'1.5rem'}} className={styles.primaryButton}>View Openings</button>
            </div>
          </div>
        </section>
      </main>
      
      <footer className={styles.footer}>
         <div className={styles.footerContent}>
            <div className={styles.logo}>
              <span className={styles.logoAccent}>AN</span> Medical Systems
            </div>
            <p className={styles.footerCopyright}>&copy; {new Date().getFullYear()} AN Medical Systems. All rights reserved.</p>
         </div>
      </footer>
    </div>
  );
}
