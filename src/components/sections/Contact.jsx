import { useState, useRef, useEffect } from 'react';
import WindowFrame from '../ui/WindowFrame';
import './Contact.css';

const FORM_STATES = {
  IDLE: 'idle',
  SENDING: 'sending',
  SENT: 'sent',
  ERROR: 'error',
};

function Contact() {
  const sectionRef = useRef(null);
  const nameInputRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [formState, setFormState] = useState(FORM_STATES.IDLE);

  // Scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Focus name input when section becomes visible
  useEffect(() => {
    if (isVisible && nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, [isVisible]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState(FORM_STATES.SENDING);

    try {
      const response = await fetch('https://formspree.io/f/xrevzbzo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormState(FORM_STATES.SENT);
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormState(FORM_STATES.ERROR);
      }
    } catch (err) {
      setFormState(FORM_STATES.ERROR);
    }
  };

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <WindowFrame title="C:\GURNOOR\contact">
        <div className={`contact__content ${isVisible ? 'contact__content--visible' : ''}`}>

          <h2 className="contact__heading">get_in_touch.exe</h2>
          <p className="contact__subtext">
            Have a project in mind or just want to say hi? Drop a message below.
          </p>

          {formState === FORM_STATES.SENT ? (
            <div className="contact__success">
              <span className="contact__success-icon">✓</span>
              <p>Message sent! I'll get back to you soon.</p>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit}>

              <div className="contact__field">
                <label className="contact__label" htmlFor="name">name //</label>
                <input
                  ref={nameInputRef}
                  className="contact__input"
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="your name"
                  required
                />
              </div>

              <div className="contact__field">
                <label className="contact__label" htmlFor="email">email //</label>
                <input
                  className="contact__input"
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="contact__field">
                <label className="contact__label" htmlFor="message">message //</label>
                <textarea
                  className="contact__input contact__textarea"
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="what's on your mind..."
                  rows={5}
                  required
                />
              </div>

              {formState === FORM_STATES.ERROR && (
                <p className="contact__error">
                  Something went wrong. Please try again or email me directly.
                </p>
              )}

              <button
                className="contact__submit"
                type="submit"
                disabled={formState === FORM_STATES.SENDING}
              >
                {formState === FORM_STATES.SENDING ? 'sending...' : 'send_message.exe'}
              </button>

            </form>
          )}

        </div>
      </WindowFrame>
    </section>
  );
}

export default Contact;