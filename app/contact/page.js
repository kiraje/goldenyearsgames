export const metadata = {
    title: "Contact Us | Golden Years Games",
};

export default function Contact() {
    return (
        <main className="section">
            <div className="container" style={{ maxWidth: '800px' }}>
                <h1 className="text-3xl mb-8" style={{ fontFamily: 'var(--font-playfair)' }}>Contact Us</h1>

                <div className="grid-3" style={{ gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
                    <div>
                        <p className="mb-8" style={{ color: '#4B5563' }}>
                            Have questions or suggestions for a new game? We'd love to hear from you! Fill out the form below and we'll get back to you as soon as possible.
                        </p>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3 className="text-xl mb-2">Email</h3>
                            <p style={{ color: '#4B5563' }}>support@goldenyearsgames.com</p>
                        </div>

                        <div>
                            <h3 className="text-xl mb-2">Address</h3>
                            <p style={{ color: '#4B5563' }}>
                                Golden Years Games<br />
                                123 Game Street<br />
                                San Francisco, CA 94107
                            </p>
                        </div>
                    </div>

                    <div className="card" style={{ padding: '2rem' }}>
                        <form>
                            <div className="mb-4">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Name</label>
                                <input type="text" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }} placeholder="Your Name" />
                            </div>
                            <div className="mb-4">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email</label>
                                <input type="email" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }} placeholder="your@email.com" />
                            </div>
                            <div className="mb-4">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message</label>
                                <textarea rows="4" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }} placeholder="How can we help?"></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
}
