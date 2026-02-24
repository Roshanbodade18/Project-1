import React, { useState } from 'react';
import './FAQ.css';

const faqs = [
    { q: 'How do I buy a car on AutoElite?', a: 'Browse our listings, filter by your preferences, view the car detail page, and click "Contact Seller" to connect directly. Our team also facilitates doorstep test drives in select cities.' },
    { q: 'Is it free to list my car for sale?', a: 'Yes! Listing your car on AutoElite is completely free. We charge a small fee only upon successful sale. You get premium visibility, price estimation, and verified buyer leads.' },
    { q: 'How does the EMI calculator work?', a: 'Our EMI calculator uses the standard reducing balance method. Enter the loan amount, interest rate, and tenure to get your exact monthly installment. We partner with 10+ banks for easy loan approval.' },
    { q: 'Are all cars on AutoElite verified?', a: 'All dealer listings are 100% verified. For individual sellers, we conduct RC verification and a 150-point inspection for certified used cars. Look for the "Verified" badge on listings.' },
    { q: 'Can I compare electric cars with petrol cars?', a: 'Absolutely! Our Compare Cars feature supports side-by-side comparison of any 3 cars regardless of fuel type. We show range/mileage in a standardized format for fair comparison.' },
    { q: 'How accurate is the instant price estimate?', a: 'Our AI-powered price estimation model uses real transaction data, current market trends, and your car\'s condition to provide estimates accurate within ±5%. It\'s updated daily.' },
    { q: 'What is the return/cancellation policy?', a: 'For new cars bought through authorized dealers on AutoElite, the dealer\'s standard policy applies. For used cars, we offer a 7-day satisfaction guarantee through our AutoShield protection.' },
    { q: 'Do you offer car loans?', a: 'Yes! We partner with HDFC, SBI, Axis, ICICI, Kotak, and 5+ other major banks. Apply for car loan directly from the car detail page and get approval within 60 minutes.' },
    { q: 'How do I schedule a test drive?', a: 'On the car detail page, click "Book Test Drive" and select your preferred date and time. For dealer cars, the test drive happens at the showroom. For individual sellers, we coordinate a meeting point.' },
    { q: 'Is my personal data safe on AutoElite?', a: 'Yes. We use 256-bit SSL encryption, follow GDPR guidelines, and never sell your data to third parties. Your phone number is masked until you choose to share it with a seller.' },
];

const FAQ = () => {
    const [open, setOpen] = useState(null);

    return (
        <div className="page-wrapper faq-page">
            <div className="container">
                <div className="faq-header text-center">
                    <div className="section-tag">❓ Help Center</div>
                    <h1 className="section-title">Frequently Asked <span>Questions</span></h1>
                    <p className="section-subtitle">Find answers to the most common questions about AutoElite</p>
                </div>

                <div className="faq-list">
                    {faqs.map((faq, i) => (
                        <div
                            key={i}
                            className={`faq-item ${open === i ? 'faq-item--open' : ''}`}
                        >
                            <button className="faq-item__q" onClick={() => setOpen(open === i ? null : i)}>
                                <span>{faq.q}</span>
                                <span className="faq-item__chevron">{open === i ? '▲' : '▼'}</span>
                            </button>
                            <div className="faq-item__a">
                                <p>{faq.a}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="faq-cta text-center">
                    <h3>Still have questions?</h3>
                    <p>Our support team is just a click away</p>
                    <a href="/contact" className="btn btn-primary" style={{ marginTop: 16 }}>
                        📞 Contact Support
                    </a>
                </div>
            </div>
        </div>
    );
};

export default FAQ;
