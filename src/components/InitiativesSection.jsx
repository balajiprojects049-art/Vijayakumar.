import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
    FaBriefcase,
    FaTractor,
    FaStore,
    FaMotorcycle,
    FaShieldAlt,
    FaHandshake
} from 'react-icons/fa';
import './InitiativesSection.css';

const InitiativesSection = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const initiatives = [
        {
            icon: <FaBriefcase />,
            title: 'Unorganised Workers\' Rights',
            description: 'Championing comprehensive labour protections for India\'s 45 crore unorganised workers who currently lack basic job security and benefits.',
            points: [
                'Demanding a National Minimum Wage for all unorganised sectors',
                'Advocating for robust implementation of the Unorganised Workers\' Social Security Act, 2008',
                'Creating a national database for cleaner/construction workers',
                'Ensuring portable social security benefits across states',
                'Legal aid and grievance redressal mechanisms for workers'
            ],
            color: 'saffron'
        },
        {
            icon: <FaTractor />,
            title: 'MGNREGA & Rural Employment',
            description: 'Protecting and strengthening the Mahatma Gandhi National Rural Employment Guarantee Act (2005) as a lifeline for rural India.',
            points: [
                'Increasing guaranteed work days from 100 to 150 days per year',
                'Linking MGNREGA wages to CPI-AL (Consumer Price Index for Agricultural Labourers)',
                'Timely wage payments with compensation for delays',
                'Expanding permissible works to include agriculture-related activities',
                'Using MGNREGA for creating durable rural assets and water conservation'
            ],
            color: 'green'
        },
        {
            icon: <FaStore />,
            title: 'Street Vendors Protection',
            description: 'Ensuring the full implementation of the Street Vendors (Protection of Livelihood and Regulation of Street Vending) Act, 2014.',
            points: [
                'Establishing functional Town Vending Committees (TVCs) in all municipalities',
                'Issuing Certificates of Vending and ID cards to all legitimate vendors',
                'Designating "Vending Zones" with basic amenities like water and sanitation',
                'Access to micro-credit schemes like PM SVANidhi',
                'Stopping illegal evictions and harassment by authorities'
            ],
            color: 'saffron'
        },
        {
            icon: <FaMotorcycle />,
            title: 'Gig & Platform Workers',
            description: 'Pioneering social security frameworks for the emerging gig economy workforce comprising delivery partners, cab drivers, and freelancers.',
            points: [
                'Establishing a Welfare Board specifically for Gig/Platform workers',
                'Mandating platform contribution to social security funds',
                'Ensuring fair algorithms and transparency in work allocation',
                'Accident insurance and health coverage for on-duty workers',
                'Right to form unions and collective bargaining'
            ],
            color: 'green'
        },
        {
            icon: <FaShieldAlt />,
            title: 'Social Security Expansion',
            description: 'Working towards a universal social security net that covers health, life, disability, and old-age pension for all citizens.',
            points: [
                'Universal health coverage model similar to Aarogyasri/Right to Health',
                'Old-age pension enhancement for dignity in retirement',
                'Maternity benefits for women in unorganised sectors',
                'Life and disability insurance coverage for hazardous occupations',
                'Educational scholarships for children of unorganised workers'
            ],
            color: 'saffron'
        },
        {
            icon: <FaHandshake />,
            title: 'Labour Mobilization',
            description: 'Organizing and empowering labour unions across Telangana to create a unified voice for workers rights.',
            points: [
                'Conducting district-level conventions to unite disparate unions',
                'Training workshops on labour laws and leadership skills',
                'Membership drives to increase bargaining power',
                'Connecting trade unions with civil society and student movements',
                'Using digital tools for worker organization and communication'
            ],
            color: 'green'
        }
    ];

    return (
        <section id="initiatives" className="initiatives-section section">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: -20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Key Political Agenda & Initiatives</h2>
                    <p>Fighting for Worker Rights and Social Justice</p>
                </motion.div>

                <motion.div
                    ref={ref}
                    className="initiatives-grid"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                >
                    {initiatives.map((initiative, index) => (
                        <motion.div
                            key={index}
                            className={`initiative-card ${initiative.color}`}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: index * 0.15, duration: 0.5 }}
                        >
                            <div className="initiative-icon">{initiative.icon}</div>
                            <h3>{initiative.title}</h3>
                            <p className="initiative-description">{initiative.description}</p>
                            <ul className="initiative-points">
                                {initiative.points.map((point, idx) => (
                                    <li key={idx}>{point}</li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default InitiativesSection;
