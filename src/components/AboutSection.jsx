import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaFlag, FaHandsHelping, FaUsers, FaBalanceScale } from 'react-icons/fa';
import './AboutSection.css';

const AboutSection = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const milestones = [
        {
            year: '2020',
            title: 'National Coordinator - KKC',
            description: 'Appointed as National Coordinator of Kamgar & Karamchari Congress, spearheading nationwide worker mobilization'
        },
        {
            year: '2021',
            title: 'Telangana State In-Charge',
            description: 'Assumed responsibility for coordinating all KKC activities across Telangana state'
        },
        {
            year: '2022',
            title: 'Social Justice Advocacy',
            description: 'Launched major campaigns for Dalit rights and marginalized community empowerment'
        },
        {
            year: '2023-Present',
            title: 'Leading Worker Welfare Initiatives',
            description: 'Driving policy changes for MGNREGA, street vendors, gig workers, and unorganised labour across India'
        }
    ];

    return (
        <section id="about" className="about-section section">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: -20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2>About Vijaykumar Nagineni</h2>
                    <p>A Dedicated Leader for Workers' Rights and Social Justice</p>
                </motion.div>

                <div className="about-content" ref={ref}>
                    <motion.div
                        className="about-image-section"
                        initial={{ opacity: 0, x: -50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="about-image-frame">
                            <img
                                src="/images/event-4.jpg"
                                alt="Vijaykumar Nagineni"
                                className="about-profile-img"
                            />
                            <div className="image-tricolor-border"></div>
                        </div>
                        <div className="congress-symbol-wrapper">
                            <img
                                src="/images/congress Symbol.png"
                                alt="Indian National Congress Symbol"
                                className="congress-symbol"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-text-section"
                        initial={{ opacity: 0, x: 50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h3>Political Background</h3>
                        <p className="about-intro">
                            Vijaykumar Nagineni is a prominent political leader and social activist dedicated to the welfare
                            of India's unorganised workers. As the <strong>National Coordinator of Kamgar & Karamchari Congress (KKC)</strong>
                            and <strong>Telangana State In-Charge</strong>, he has been instrumental in championing labour rights, social
                            justice, and inclusive development under the Indian National Congress umbrella.
                        </p>

                        <p className="about-description">
                            With a deep commitment to the principles of equality and social justice, Vijaykumar has emerged as a
                            powerful voice for India's 45 crore unorganised workers - including street vendors, gig workers,
                            construction labourers, agricultural workers, and other marginalized communities. His work focuses on
                            ensuring dignified livelihoods, social security benefits, and political representation for those who
                            have historically been excluded from the mainstream development narrative.
                        </p>

                        <p className="about-description">
                            As a member of the Congress SC Cell, he has been particularly active in advancing the rights of
                            Scheduled Castes and other oppressed communities, working tirelessly to translate the vision of
                            Dr. B.R. Ambedkar and the Congress party's commitment to social transformation into ground reality.
                        </p>

                        <h3>Political Affiliations</h3>
                        <div className="affiliation-tags">
                            <span className="affiliation-tag inc">Indian National Congress</span>
                            <span className="affiliation-tag kkc">Kamgar & Karamchari  Congress</span>
                            <span className="affiliation-tag sc">Congress SC Cell</span>
                            <span className="affiliation-tag worker">Worker Welfare Advocate</span>
                        </div>

                        <h3>Core Values & Mission</h3>
                        <div className="values-grid">
                            <div className="value-card">
                                <FaUsers className="value-icon" />
                                <h4>Worker Empowerment</h4>
                                <p>Fighting for the rights and dignity of 45 crore unorganised workers across India</p>
                            </div>
                            <div className="value-card">
                                <FaBalanceScale className="value-icon" />
                                <h4>Social Justice</h4>
                                <p>Championing equality and justice for Dalits and marginalized communities</p>
                            </div>
                            <div className="value-card">
                                <FaHandsHelping className="value-icon" />
                                <h4>Inclusive Development</h4>
                                <p>Ensuring government schemes and policies benefit the most vulnerable sections</p>
                            </div>
                            <div className="value-card">
                                <FaFlag className="value-icon" />
                                <h4>Congress Ideology</h4>
                                <p>Upholding the secular, socialist, and democratic principles of the Indian National Congress</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    className="timeline-section"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <h3>Political Journey</h3>
                    <div className="timeline">
                        {milestones.map((milestone, index) => (
                            <motion.div
                                key={index}
                                className="timeline-item"
                                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                            >
                                <div className="timeline-year">{milestone.year}</div>
                                <div className="timeline-content">
                                    <h4>{milestone.title}</h4>
                                    <p>{milestone.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutSection;
