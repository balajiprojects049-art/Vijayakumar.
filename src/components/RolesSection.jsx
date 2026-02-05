import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaSitemap, FaMapMarkerAlt, FaGavel } from 'react-icons/fa';
import './RolesSection.css';

const RolesSection = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const roles = [
        {
            icon: <FaSitemap />,
            title: 'KKC National Coordinator',
            description: 'Leads the Kamgar & Karamchari Congress at the national level, coordinating labor wing activities across India. Responsible for strategizing and implementing nationwide campaigns to connect 45 crore unorganised workers with the Indian National Congress party.',
            responsibilities: [
                'Coordinating national-level KKC activities and membership drives',
                'Formulating policies and strategies for unorganised worker mobilization',
                'Liaising with central leadership of the Indian National Congress',
                'Organizing national conventions and worker seminars',
                'Building a strong network of state-level coordinators',
                'Advocating for legislative changes to benefit the working class'
            ]
        },
        {
            icon: <FaMapMarkerAlt />,
            title: 'Telangana State In-Charge',
            description: 'Oversees all KKC activities, organization, and expansion within Telangana state. focused on strengthening the party\'s labor wing at the grassroots level and addressing local worker issues.',
            responsibilities: [
                'Managing state-wide organizational structure and appointments',
                'Leading mobilization efforts for Assembly and Parliament elections',
                'Addressing grievances of local labour unions and worker groups',
                'Implementing Congress party welfare schemes and guarantees',
                'Coordinating with district and block-level party functionaries',
                'Organizing state-level protests and awareness rallies'
            ]
        },
        {
            icon: <FaGavel />,
            title: 'Social Justice Leader',
            description: 'A staunch advocate for social justice, actively working with the Congress SC Cell and civil society groups to empower marginalized communities, specifically Dalits and Adivasis.',
            responsibilities: [
                'Championing the rights of Scheduled Castes and Scheduled Tribes',
                'Fighting against caste-based discrimination and atrocities',
                'Promoting educational and economic empowerment programs',
                'Ensuring fair representation in political contributions',
                'Collaborating with Ambedkarite organizations and activists',
                'Leading campaigns for land rights and social dignity'
            ]
        }
    ];

    return (
        <section id="roles" className="roles-section section">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: -20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Leadership & Responsibilities</h2>
                    <p>Key Roles in Labour Welfare and Social Justice</p>
                </motion.div>

                <motion.div
                    ref={ref}
                    className="roles-grid"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.8, staggerChildren: 0.2 }}
                >
                    {roles.map((role, index) => (
                        <motion.div
                            key={index}
                            className="role-card"
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                        >
                            <div className="role-header">
                                <div className="role-icon">{role.icon}</div>
                                <h3>{role.title}</h3>
                            </div>
                            <p className="role-description">{role.description}</p>
                            <div className="role-responsibilities">
                                <h4>Key Responsibilities:</h4>
                                <ul>
                                    {role.responsibilities.map((resp, idx) => (
                                        <li key={idx}>{resp}</li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default RolesSection;
