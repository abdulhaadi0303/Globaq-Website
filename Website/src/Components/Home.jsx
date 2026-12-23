/* eslint-disable react/prop-types -- Homepage headings and carousel controls use local data. */
import laboratory from "./Pages/Laboratory Quality Management System Services/landing-content.json";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FiAward, FiBookOpen, FiChevronLeft, FiChevronRight, FiEye, FiShield, FiSun, FiTarget, FiTool, FiUsers, FiZap } from "react-icons/fi";
import { BLOG_PATH } from "./Blog/blog";
import { landing as auditAssistance } from "./Pages/Audit Assistance/content.json";
import SEO from "./SEO";
import "./styles/Home.css";

const heroSlides = [
    { image: "industrial-inspection", alt: "Two engineers inspecting a steel flange against a technical drawing" },
    { image: "iso-audit-readiness", alt: "An auditor and a quality manager reviewing an evidence register and process map" },
    { image: "workplace-safety", alt: "A hard hat, safety goggles, gloves, and a rolled site plan on a workbench" },
    { image: "hands-on-training", alt: "An instructor and participants working through an audit checklist" },
    { image: "quality-control-dial", alt: "A hand turning an illuminated quality control dial toward Excellent" },
    { image: "iso-standards-gears", alt: "A blue ISO gear surrounded by quality management and verification symbols" },
    { image: "training-skills-workshop", alt: "Participants pointing to a training, skills, and development graphic on a worktable" },
];

const clientImages = [
    { image: "/client1.webp", name: "Bin Quraya Construction" },
    { image: "/client2.webp", name: "Denys" },
    { image: "/client3.webp", name: "Saudi Scales & Equipment" },
    { image: "/client4.webp", name: "AMAC Group" },
    { image: "/aramcologo.webp", name: "Saudi Aramco" },
];

// Services data with descriptions
const services = [
    {
        title: "MS Audits (EPC Projects)",
        description: "Comprehensive management system audits for EPC projects ensuring compliance and quality standards.",
        route: "/services/ms-audits"
    },
    {
        title: "Trainings (ISO, QHSE, Process Improvement)",
        description: "Professional training programs covering ISO standards, QHSE practices, and process improvement methodologies.",
        route: "/services/trainings/"
    },
    {
        title: "Audit Assistance & Solutions",
        description: "Expert audit assistance and comprehensive solutions to ensure successful compliance assessments.",
        route: auditAssistance.path
    },
    {
        title: "Laboratory Management System Services",
        description: "Complete laboratory management services and ISO/IEC 17025:2017 accreditation support.",
        route: laboratory.path
    },
    {
        title: "ISO Consultancy",
        description: "Expert ISO consultancy services helping organizations achieve and maintain ISO certifications.",
        route: "/services/iso-consultancy"
    },
    {
        title: "CCC Consultancy",
        description: "Specialized CCC consultancy services for regulatory compliance and market access solutions.",
        route: "/services/ccc-consultancy"
    },
    {
        title: "AI Solutions",
        description: "Cutting-edge artificial intelligence solutions to optimize operations and enhance business intelligence.",
        route: "/services/ai-solutions"
    },
    {
        title: "ERP Solutions",
        description: "Comprehensive enterprise resource planning solutions for streamlined business operations.",
        route: "/services/erp-solutions"
    },
    {
        title: "IT Solutions",
        description: "Complete IT infrastructure and software solutions tailored to your business requirements.",
        route: "/services/it-solutions"
    },
    {
        title: "Sustainability & ESG Integration",
        description: "Environmental, social, and governance consulting for sustainable business transformation.",
        route: "/services/sustainability-esg"
    },
    {
        title: "Circular Economy Solutions",
        description: "Innovative circular economy strategies for sustainable resource management and waste reduction.",
        route: "/services/circular-economy"
    },
    {
        title: "CSR Solutions",
        description: "Corporate social responsibility consulting to build impactful community engagement programs.",
        route: "/services/csr-solutions"
    }
];

const qualityCommitments = [
    [FiUsers, "Meeting and exceeding customer requirements"],
    [FiShield, "Ensuring compliance with legal, regulatory, and industry standards"],
    [FiZap, "Fostering continuous improvement in all our processes"],
    [FiBookOpen, "Empowering our team through training and development"],
    [FiSun, "Promoting sustainability in our operations and services"],
];

function HomeSectionHeading({ id, Icon, title, accent, description }) {
    return (
        <header className="home-section-header">
            <div className="home-heading-row">
                <span className="home-icon-box"><Icon aria-hidden="true" /></span>
                <h2 className="home-heading" id={id}>{title} <span>{accent}</span></h2>
            </div>
            {description && <p>{description}</p>}
        </header>
    );
}

function CarouselDots({ entries, activeIndex, onSelect, label, itemName }) {
    return (
        <div className="home-carousel-dots" role="group" aria-label={label}>
            {entries.map(({ image }, index) => (
                <button
                    type="button"
                    key={image}
                    aria-label={"Go to " + itemName + " " + (index + 1)}
                    aria-current={index === activeIndex ? "true" : undefined}
                    onClick={() => onSelect(index)}
                />
            ))}
        </div>
    );
}

function Home() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [clientCurrentIndex, setClientCurrentIndex] = useState(0);
    const [imageLoadErrors, setImageLoadErrors] = useState({});
    const [clientImageLoadErrors, setClientImageLoadErrors] = useState({});
    const sectionsRef = useRef([]);
    const [visibleSections, setVisibleSections] = useState({});
    const heroSlide = heroSlides[currentIndex];

    // Hero Carousel functions
    const nextImage = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % heroSlides.length);
    };

    const prevImage = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + heroSlides.length) % heroSlides.length);
    };

    // Client Carousel functions
    const nextClient = () => {
        setClientCurrentIndex((prevIndex) => (prevIndex + 1) % clientImages.length);
    };

    const prevClient = () => {
        setClientCurrentIndex((prevIndex) => (prevIndex - 1 + clientImages.length) % clientImages.length);
    };

    // Auto-slide effect for hero carousel
    useEffect(() => {
        const interval = setInterval(nextImage, 1500);
        return () => clearInterval(interval);
    }, []);

    // Auto-slide effect for client carousel
    useEffect(() => {
        const interval = setInterval(nextClient, 3000);
        return () => clearInterval(interval);
    }, []);

    // Handle image load errors
    const handleImageError = (index) => {
        setImageLoadErrors(prev => ({ ...prev, [index]: true }));
    };

    // Handle client image load errors
    const handleClientImageError = (index) => {
        setClientImageLoadErrors(prev => ({ ...prev, [index]: true }));
    };

    // Intersection Observer for scroll animations - FIXED
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisibleSections((prev) => ({
                            ...prev,
                            [entry.target.id]: true,
                        }));
                    } else {
                        // Reset visibility when section leaves viewport
                        setVisibleSections((prev) => ({
                            ...prev,
                            [entry.target.id]: false,
                        }));
                    }
                });
            },
            { 
                threshold: 0.05,
                rootMargin: '0px'
            }
        );

        sectionsRef.current.forEach((section) => {
            if (section) observer.observe(section);
        });

        return () => {
            sectionsRef.current.forEach((section) => {
                if (section) observer.unobserve(section);
            });
        };
    }, []);

    // Get visible client images (responsive: 1 on mobile, 2 on tablet, 3 on desktop)
    const getVisibleClients = () => {
        const visibleClients = [];
        for (let i = 0; i < 3; i++) {
            const index = (clientCurrentIndex + i) % clientImages.length;
            visibleClients.push({ ...clientImages[index], index });
        }
        return visibleClients;
    };

    return (
        <div className="home-page">
            <SEO
                title="Globaq | ISO Certification & Quality Assurance Consultancy in Saudi Arabia"
                description="Globaq provides ISO certification support, quality management system audits, and accreditation consultancy across Saudi Arabia."
                path="/"
            />

            <div className="home-hero">
                <div className="home-shell">
                    <div className="home-hero-frame">
                        <button className="home-carousel-arrow home-carousel-prev" type="button" onClick={prevImage} aria-label="Previous image">
                            <FiChevronLeft aria-hidden="true" />
                        </button>
                        {imageLoadErrors[currentIndex] ? (
                            <div className="home-hero-fallback">Image not available</div>
                        ) : (
                            <picture>
                                <source media="(max-width: 540px)" srcSet={"/home-media/" + heroSlide.image + "-mobile.webp"} />
                                <img
                                    src={"/home-media/" + heroSlide.image + ".webp"}
                                    alt={heroSlide.alt}
                                    fetchPriority={currentIndex === 0 ? "high" : "auto"}
                                    onError={() => handleImageError(currentIndex)}
                                />
                            </picture>
                        )}
                        <div className="home-hero-caption">
                            <div>
                                <h1>GLOBAQ</h1>
                                <p>Quality Assurance Excellence</p>
                            </div>
                        </div>
                        <button className="home-carousel-arrow home-carousel-next" type="button" onClick={nextImage} aria-label="Next image">
                            <FiChevronRight aria-hidden="true" />
                        </button>
                    </div>
                    <CarouselDots entries={heroSlides} activeIndex={currentIndex} onSelect={setCurrentIndex} label="Homepage images" itemName="image" />
                </div>
            </div>

            <section
                id="vision"
                aria-labelledby="home-vision-title"
                ref={(el) => (sectionsRef.current[0] = el)}
                className={"home-section transition-all duration-1000 " + (visibleSections.vision ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10")}
            >
                <div className="home-shell">
                    <HomeSectionHeading id="home-vision-title" Icon={FiEye} title="Our" accent="Vision" />
                    <div className="home-panel home-vision-panel">
                        <figure className="home-vision-media">
                            <img
                                className="home-vision-photo"
                                src="/home-media/saudi-industrial-vision.webp"
                                alt="Illustrative view of a Saudi industrial campus at sunrise"
                                width="1200"
                                height="600"
                                loading="lazy"
                                decoding="async"
                            />
                            <figcaption className="home-vision-caption">
                                <img src="/Logo.webp" alt="GLOBAQ" width="1600" height="398" loading="lazy" decoding="async" />
                                <span>Vision 2030</span>
                            </figcaption>
                        </figure>
                        <p className="home-lead">
                            To be a global market leader in the conformance and compliance industry, contributing to a
                            sustainable future by delivering innovative and reliable quality assurance solutions. This vision
                            aligns with <strong>Saudi Vision 2030&apos;s</strong> focus on sustainable development and a high quality of life.
                        </p>
                    </div>
                </div>
            </section>

            <section
                id="mission"
                aria-labelledby="home-mission-title"
                ref={(el) => (sectionsRef.current[1] = el)}
                className={"home-section home-section-soft transition-all duration-1000 " + (visibleSections.mission ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10")}
            >
                <div className="home-shell">
                    <HomeSectionHeading id="home-mission-title" Icon={FiTarget} title="Our" accent="Mission" />
                    <div className="home-panel home-mission-panel">
                        <p className="home-lead">
                            To provide <strong>SET (Simple, Efficient, and Timely)</strong> quality
                            assurance solutions, continuously improving our services through professionalism, accuracy, competency,
                            and a relentless focus on customer satisfaction, ensuring sustainable and quality services for consumers.
                        </p>
                    </div>
                </div>
            </section>

            <section
                id="services"
                aria-labelledby="home-services-title"
                ref={(el) => (sectionsRef.current[2] = el)}
                className={"home-section transition-all duration-1000 " + (visibleSections.services ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10")}
            >
                <div className="home-shell">
                    <HomeSectionHeading
                        id="home-services-title"
                        Icon={FiTool}
                        title="Our"
                        accent="Services"
                        description="Comprehensive solutions tailored to meet your business needs with excellence and innovation"
                    />
                    <ul className="home-services-grid">
                        {services.map((service) => (
                            <li key={service.route}>
                                <Link to={service.route} className="home-panel home-service-card">
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                    <span className="home-card-action">Learn More</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="home-panel home-callout">
                        <h3>Need a Custom Solution?</h3>
                        <p>We provide tailored solutions to meet your unique business requirements. Contact us to discuss your specific needs.</p>
                        <Link className="home-button" to="/ContactUs">Get in Touch</Link>
                    </div>
                </div>
            </section>

            <section
                id="clients"
                aria-labelledby="home-clients-title"
                ref={(el) => (sectionsRef.current[3] = el)}
                className={"home-section home-section-soft transition-all duration-1000 " + (visibleSections.clients ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10")}
            >
                <div className="home-shell">
                    <HomeSectionHeading
                        id="home-clients-title"
                        Icon={FiUsers}
                        title="Key Clients"
                        accent="& Approvals"
                        description="Building partnerships with industry leaders who trust us to deliver excellence and innovation"
                    />
                    <div className="home-panel home-client-carousel">
                        <div className="home-client-frame">
                            <button className="home-carousel-arrow home-carousel-prev" type="button" onClick={prevClient} aria-label="Previous clients">
                                <FiChevronLeft aria-hidden="true" />
                            </button>
                            <ul className="home-client-grid">
                                {getVisibleClients().map(({ image, name, index }) => (
                                    <li key={image}>
                                        {clientImageLoadErrors[index] ? (
                                            <span>{name}</span>
                                        ) : (
                                            <img src={image} alt={name} loading="lazy" onError={() => handleClientImageError(index)} />
                                        )}
                                    </li>
                                ))}
                            </ul>
                            <button className="home-carousel-arrow home-carousel-next" type="button" onClick={nextClient} aria-label="Next clients">
                                <FiChevronRight aria-hidden="true" />
                            </button>
                        </div>
                        <CarouselDots entries={clientImages} activeIndex={clientCurrentIndex} onSelect={setClientCurrentIndex} label="Client logos" itemName="client" />
                    </div>
                    <div className="home-panel home-callout">
                        <h3>Ready to Join Our Success Story?</h3>
                        <p>Join the growing list of satisfied clients who trust GLOBAQ for their quality assurance needs. Experience the difference that our SET approach brings to your business.</p>
                        <Link className="home-button" to="/ContactUs">Start Your Partnership</Link>
                    </div>
                </div>
            </section>

            <section
                id="quality"
                aria-labelledby="home-quality-title"
                ref={(el) => (sectionsRef.current[4] = el)}
                className={"home-section transition-all duration-1000 " + (visibleSections.quality ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10")}
            >
                <div className="home-shell">
                    <HomeSectionHeading id="home-quality-title" Icon={FiAward} title="Our Commitment to" accent="Quality" />
                    <div className="home-panel home-quality-panel">
                        <p className="home-lead">
                            <strong>At GLOBAQ,</strong> quality is at the heart of everything we do.
                            We are dedicated to adhering to the principles of total quality management, ensuring that our services
                            meet the highest standards of excellence. Our quality policy emphasizes:
                        </p>
                        <ul className="home-quality-grid">
                            {qualityCommitments.map(([Icon, text]) => (
                                <li key={text}>
                                    <span className="home-icon-box"><Icon aria-hidden="true" /></span>
                                    <span>{text}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="home-lead">
                            By upholding these commitments, we aim to build long-term relationships with our customers,
                            stakeholders, and the community, contributing to a sustainable and quality-focused future while
                            ensuring mutual growth and success, in line with the overarching goals of <strong>Saudi Vision 2030.</strong>
                        </p>
                    </div>
                </div>
            </section>

            <div className="home-section-soft home-closing">
                <div className="home-shell">
                    <section className="home-section" aria-labelledby="home-insight-title">
                        <h2 id="home-insight-title" className="home-heading home-blog-heading">From the blog</h2>
                        <Link className="home-panel home-blog-card" to={BLOG_PATH}>
                            <div className="home-blog-photo">
                                <img
                                    src="/blog-media/management-system-audit-768.webp"
                                    alt=""
                                    width="768"
                                    height="512"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                            <div className="home-blog-copy">
                                <h3>Practical guides on audits, ISO &amp; quality</h3>
                                <p>Browse checklists and guidance on audit preparation, ISO standards, quality, and safety for teams in Saudi Arabia.</p>
                                <span className="home-card-action">View all articles</span>
                            </div>
                        </Link>
                    </section>

                    <section className="home-project" aria-labelledby="home-project-title">
                        <div>
                            <h2 id="home-project-title">Let’s discuss your project</h2>
                            <p>Tell us what you’re preparing for and the scope you have in mind.</p>
                        </div>
                        <Link className="home-button" to="/ContactUs">Talk to our team</Link>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default Home;
