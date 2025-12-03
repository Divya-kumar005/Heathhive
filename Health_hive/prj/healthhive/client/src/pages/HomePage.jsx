import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton, SecondaryButton } from '../components/common/Button';
import './HomePage.css';

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <div className="homepage">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-background">
                    <div className="hero-overlay"></div>
                </div>
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-text">
                            <div className="hero-badge">
                                <span>🏥</span> Healthcare Innovation
                            </div>
                            <h1 className="hero-title">
                                Your Health, <span className="brand-highlight">Simplified</span>
                            </h1>
                            <p className="hero-subtitle">
                                HealthHive is your personal health companion that makes managing medications, tracking wellness, and staying healthy effortless and enjoyable.
                            </p>
                            <div className="hero-stats">
                                <div className="stat-item">
                                    <span className="stat-number">10K+</span>
                                    <span className="stat-label">Active Users</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">99%</span>
                                    <span className="stat-label">Accuracy</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">24/7</span>
                                    <span className="stat-label">Support</span>
                                </div>
                            </div>
                            <div className="hero-actions">
                                <PrimaryButton onClick={() => navigate('/signup')} className="hero-btn primary">
                                    <span>🚀</span> Get Started Free
                                </PrimaryButton>
                                <SecondaryButton onClick={() => navigate('/login')} className="hero-btn secondary">
                                    <span>🔑</span> Sign In
                                </SecondaryButton>
                            </div>
                        </div>
                        <div className="hero-visual">
                            <div className="hero-illustration">
                                <div className="floating-card card-1">
                                    <span>💊</span>
                                    <p>Medication Reminder</p>
                                </div>
                                <div className="floating-card card-2">
                                    <span>📱</span>
                                    <p>Smart Tracking</p>
                                </div>
                                <div className="floating-card card-3">
                                    <span>📊</span>
                                    <p>Health Analytics</p>
                                </div>
                                <div className="main-hero-icon">🏥</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Indicators */}
            <section className="trust-section">
                <div className="container">
                    <div className="trust-content">
                        <p className="trust-text">Trusted by healthcare professionals and patients worldwide</p>
                        <div className="trust-badges">
                            <div className="trust-badge">
                                <span>🔒</span>
                                <span>HIPAA Compliant</span>
                            </div>
                            <div className="trust-badge">
                                <span>🛡️</span>
                                <span>256-bit Encryption</span>
                            </div>
                            <div className="trust-badge">
                                <span>✅</span>
                                <span>FDA Approved</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section" id="features">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Why Choose HealthHive?</h2>
                        <p className="section-subtitle">Experience the future of healthcare management with our cutting-edge features</p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">💊</div>
                            <h3>Smart Medication Management</h3>
                            <p>Never miss a dose with our intelligent reminder system that adapts to your schedule and lifestyle.</p>
                            <div className="feature-highlight">AI-Powered</div>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">📱</div>
                            <h3>Mobile-First Design</h3>
                            <p>Access your health information anywhere, anytime with our responsive and intuitive mobile application.</p>
                            <div className="feature-highlight">Cross-Platform</div>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🔔</div>
                            <h3>Smart Notifications</h3>
                            <p>Get timely alerts for medication doses, refills, and important health appointments with smart scheduling.</p>
                            <div className="feature-highlight">Real-time</div>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">📊</div>
                            <h3>Health Insights</h3>
                            <p>Track your medication history, monitor progress, and gain valuable insights into your health journey.</p>
                            <div className="feature-highlight">Analytics</div>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🛡️</div>
                            <h3>Enterprise Security</h3>
                            <p>Your health data is protected with military-grade encryption and complete privacy controls.</p>
                            <div className="feature-highlight">Bank-Level Security</div>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">👥</div>
                            <h3>Family Management</h3>
                            <p>Manage medications for family members and share health information safely and securely.</p>
                            <div className="feature-highlight">Multi-User</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="how-it-works-section" id="how-it-works">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">How It Works</h2>
                        <p className="section-subtitle">Get started in minutes with our simple 3-step process</p>
                    </div>
                    <div className="steps-container">
                        <div className="step">
                            <div className="step-number">1</div>
                            <div className="step-icon">👤</div>
                            <h3>Create Account</h3>
                            <p>Sign up in seconds with just your email and basic information. No complex forms or lengthy processes.</p>
                        </div>
                        <div className="step-connector"></div>
                        <div className="step">
                            <div className="step-number">2</div>
                            <div className="step-icon">💊</div>
                            <h3>Add Medications</h3>
                            <p>Input your prescriptions, dosages, and schedules. Our smart system learns your patterns.</p>
                        </div>
                        <div className="step-connector"></div>
                        <div className="step">
                            <div className="step-number">3</div>
                            <div className="step-icon">🎯</div>
                            <h3>Stay Healthy</h3>
                            <p>Receive smart reminders and track your medication adherence for better health outcomes.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="testimonials-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">What Our Users Say</h2>
                        <p className="section-subtitle">Join thousands of satisfied users who trust HealthHive</p>
                    </div>
                    <div className="testimonials-grid">
                        <div className="testimonial-card">
                            <div className="testimonial-content">
                                <p>"HealthHive has completely transformed how I manage my medications. The reminders are life-changing!"</p>
                            </div>
                            <div className="testimonial-author">
                                <div className="author-avatar">👩‍⚕️</div>
                                <div className="author-info">
                                    <h4>Dr. Sarah Johnson</h4>
                                    <span>Cardiologist</span>
                                </div>
                            </div>
                        </div>
                        <div className="testimonial-card">
                            <div className="testimonial-content">
                                <p>"As a busy professional, I love how HealthHive keeps me on track with my health goals."</p>
                            </div>
                            <div className="testimonial-author">
                                <div className="author-avatar">👨‍💼</div>
                                <div className="author-info">
                                    <h4>Michael Chen</h4>
                                    <span>Software Engineer</span>
                                </div>
                            </div>
                        </div>
                        <div className="testimonial-card">
                            <div className="testimonial-content">
                                <p>"Managing my family's medications has never been easier. Highly recommend!"</p>
                            </div>
                            <div className="testimonial-author">
                                <div className="author-avatar">👩‍👧‍👦</div>
                                <div className="author-info">
                                    <h4>Emily Rodriguez</h4>
                                    <span>Parent</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <div className="cta-badge">🚀 Ready to Transform Your Health?</div>
                        <h2>Start Your Health Journey Today</h2>
                        <p>Join thousands of users who trust HealthHive to manage their medications and improve their health outcomes. It's free to start!</p>
                        <div className="cta-actions">
                            <PrimaryButton onClick={() => navigate('/signup')} className="cta-btn">
                                <span>🎯</span> Start Free Trial
                            </PrimaryButton>
                            <SecondaryButton onClick={() => navigate('/login')} className="cta-btn secondary">
                                <span>🔑</span> Sign In
                            </SecondaryButton>
                        </div>
                        <div className="cta-features">
                            <div className="cta-feature">
                                <span>✅</span>
                                <span>No Credit Card Required</span>
                            </div>
                            <div className="cta-feature">
                                <span>✅</span>
                                <span>14-Day Free Trial</span>
                            </div>
                            <div className="cta-feature">
                                <span>✅</span>
                                <span>Cancel Anytime</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="homepage-footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <h3>HealthHive</h3>
                            <p>Empowering better health through intelligent medication management and personalized care.</p>
                            <div className="social-links">
                                <a href="#" className="social-link">📘</a>
                                <a href="#" className="social-link">🐦</a>
                                <a href="#" className="social-link">📷</a>
                                <a href="#" className="social-link">💼</a>
                            </div>
                        </div>
                        <div className="footer-links">
                            <div className="footer-section">
                                <h4>Product</h4>
                                <a href="#features">Features</a>
                                <a href="#how-it-works">How It Works</a>
                                <a href="#pricing">Pricing</a>
                                <a href="#api">API</a>
                            </div>
                            <div className="footer-section">
                                <h4>Support</h4>
                                <a href="#help">Help Center</a>
                                <a href="#contact">Contact Us</a>
                                <a href="#faq">FAQ</a>
                                <a href="#community">Community</a>
                            </div>
                            <div className="footer-section">
                                <h4>Company</h4>
                                <a href="#about">About</a>
                                <a href="#careers">Careers</a>
                                <a href="#privacy">Privacy</a>
                                <a href="#terms">Terms</a>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2024 HealthHive. All rights reserved. | Made with ❤️ for better health</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;
