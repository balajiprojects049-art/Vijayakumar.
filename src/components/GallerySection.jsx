import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaTimes } from 'react-icons/fa';
import './GallerySection.css';

const GallerySection = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const [selectedImage, setSelectedImage] = useState(null);

    const galleryItems = [
        {
            image: '/images/workers-1.jpg',
            title: 'Worker Rights Rally',
            description: 'Leading a massive rally for unorganised workers demanding better social security and minimum wage implementation across Telangana.',
            category: 'Workers Rally'
        },
        {
            image: '/images/rally-1.jpg',
            title: 'MGNREGA Awareness Campaign',
            description: 'Conducting awareness programs about MGNREGA benefits and worker rights in rural areas of Telangana state.',
            category: 'Campaign'
        },
        {
            image: '/images/event-1.jpg',
            title: 'Congress Party Convention',
            description: 'Participating in INC state-level convention discussing labour welfare policies and social justice initiatives.',
            category: 'Party Event'
        },
        {
            image: '/images/meeting-1.jpg',
            title: 'KKC National Coordination Meeting',
            description: 'Coordinating with national KKC leadership to strategize worker mobilization across India.',
            category: 'Leadership'
        },
        {
            image: '/images/community-1.jpg',
            title: 'Dalit Community Outreach',
            description: 'Engaging with SC communities to promote social justice and political empowerment through Congress initiatives.',
            category: 'Community'
        },
        {
            image: '/images/campaign-1.jpg',
            title: 'Street Vendor Rights Protest',
            description: 'Leading demonstrations for implementing Street Vendors Act 2014 and protecting vendor livelihoods.',
            category: 'Protest'
        },
        {
            image: '/images/event-2.jpg',
            title: 'Gig Workers Welfare Meeting',
            description: 'Advocating for social security benefits for gig economy workers including delivery partners and cab drivers.',
            category: 'Workers Welfare'
        },
        {
            image: '/images/rally-2.jpg',
            title: 'Labour Union Mobilization',
            description: 'Organizing and strengthening labour unions across Telangana for collective bargaining and worker representation.',
            category: 'Rally'
        },
        {
            image: '/images/workers-2.jpg',
            title: 'Rural Employment Program',
            description: 'Promoting rural employment guarantees and ensuring timely wage payments under various government schemes.',
            category: 'Employment'
        },
        {
            image: '/images/event-3.jpg',
            title: 'Social Justice Conference',
            description: 'Addressing social justice conference on inclusive development and marginalized community empowerment.',
            category: 'Conference'
        },
        {
            image: '/images/meeting-2.jpg',
            title: 'Policy Discussion Forum',
            description: 'Participating in policy forums to shape worker-friendly legislation and welfare programs.',
            category: 'Policy'
        },
        {
            image: '/images/community-2.jpg',
            title: 'Grassroots Community Connect',
            description: 'Direct interaction with local communities to understand ground-level issues and worker challenges.',
            category: 'Outreach'
        }
    ];

    return (
        <section id="gallery" className="gallery-section section">
            <div className="container">
                <motion.div
                    className="section-title"
                    initial={{ opacity: 0, y: -20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Gallery & Media</h2>
                    <p>Documenting Political Activism and Community Engagement</p>
                </motion.div>

                <motion.div
                    ref={ref}
                    className="gallery-grid"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                >
                    {galleryItems.map((item, index) => (
                        <motion.div
                            key={index}
                            className="gallery-item"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            onClick={() => setSelectedImage(item)}
                        >
                            <div className="gallery-image-wrapper">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="gallery-img"
                                />
                                <div className="gallery-overlay">
                                    <span className="gallery-category">{item.category}</span>
                                </div>
                            </div>
                            <div className="gallery-info">
                                <h4>{item.title}</h4>
                                <p>{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        className="gallery-modal"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.div
                            className="modal-content"
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="modal-close" onClick={() => setSelectedImage(null)}>
                                <FaTimes />
                            </button>
                            <div className="modal-image-wrapper">
                                <img
                                    src={selectedImage.image}
                                    alt={selectedImage.title}
                                    className="modal-img"
                                />
                            </div>
                            <div className="modal-info">
                                <span className="modal-category">{selectedImage.category}</span>
                                <h3>{selectedImage.title}</h3>
                                <p>{selectedImage.description}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default GallerySection;
