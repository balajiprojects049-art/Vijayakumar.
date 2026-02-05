import HeroSection from '../components/HeroSection';
import './HomePage.css';

const HomePage = () => {
    return (
        <div className="homepage">
            <HeroSection />
            <section className="home-summary section">
                <div className="container">
                    <div className="summary-grid">
                        <div className="summary-card vision">
                            <h3>Vision for India</h3>
                            <p>
                                To build an inclusive India where every unorganised worker lives with dignity,
                                social security, and economic stability. A nation where social justice is not just a constitutional promise
                                but a lived reality for Dalits, Adivasis, and marginalized communities.
                            </p>
                        </div>
                        <div className="summary-card mission">
                            <h3>My Mission</h3>
                            <p>
                                To mobilize 45 crore unorganised workers under one banner, ensuring their voices shape national policy.
                                Committed to strengthening the Congress party's grassroot connect and implementing the vision of
                                Rahul Gandhi ji for a fair and just society.
                            </p>
                        </div>
                    </div>

                    <div className="highlights-section">
                        <h3>Recent Highlights</h3>
                        <div className="highlights-grid">
                            <div className="highlight-item">
                                <span className="highlight-date">October 2023</span>
                                <h4>Nationwide Worker Registration Drive</h4>
                                <p>Launched a digital campaign to register gig workers and construction labourers for welfare boards.</p>
                            </div>
                            <div className="highlight-item">
                                <span className="highlight-date">August 2023</span>
                                <h4>Telangana Labour Convention</h4>
                                <p>Addressed a gathering of 50,000+ workers in Hyderabad, demanding implementation of urban employment guarantee.</p>
                            </div>
                            <div className="highlight-item">
                                <span className="highlight-date">June 2023</span>
                                <h4>Dalit Rights March</h4>
                                <p>Led a 300km Padayatra highlighting issues of SC/ST sub-plan fund diversion.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
