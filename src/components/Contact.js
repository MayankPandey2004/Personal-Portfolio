import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import contactImg from "../assets/img/contact-img.svg";
import { resetPointerEffects, updatePointerEffects } from "../utils/pointerEffects";

const WEB3FORMS_KEY = "bd0d6d02-72df-43ed-bbdc-66028b8448b4"; // public by design

const Contact = () => {
    const formInitialDetails = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: ''
    };
    const [formDetails, setFormDetails] = useState(formInitialDetails);
    const [buttonText, setButtonText] = useState('Send');
    const [status, setStatus] = useState({});

    const onFormUpdate = (category, value) => {
        setFormDetails({ ...formDetails, [category]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { firstName, lastName, email, phone, message } = formDetails;

        if (!firstName || !lastName || !email || !phone || !message) {
            setStatus({ success: false, message: 'Please fill in all fields.' });
            return;
        }
        if (!/^\+?\d{10,15}$/.test(phone)) {
            setStatus({ success: false, message: 'Please enter a valid phone number (10–15 digits).' });
            return;
        }

        setButtonText("Sending...");
        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    access_key: WEB3FORMS_KEY,
                    subject: "Portfolio contact form",
                    name: `${firstName} ${lastName}`,
                    email, phone, message,
                }),
            });
            const data = await res.json();
            if (!data.success) throw new Error(data.message);
            setFormDetails(formInitialDetails);
            setStatus({ success: true, message: 'Message sent successfully!' });
        } catch (err) {
            console.error(err);
            setStatus({ success: false, message: 'Failed to send message. Try again.' });
        }
        setButtonText("Send");
    };

    return (
        <section className="contact" id="connect">
            <Container>
                <Row className="align-items-center">
                    <Col size={12} md={6}>
                        <div className="contact-art" onMouseMove={(event) => updatePointerEffects(event, 12)} onMouseLeave={resetPointerEffects}>
                            <img src={contactImg} alt="Contact Us" />
                        </div>
                    </Col>
                    <Col size={12} md={6}>
                        <div className="animate__animated animate__fadeIn">
                            <h2>Get In Touch</h2>
                            <form onSubmit={handleSubmit}>
                                <Row>
                                    <Col sm={6} className="px-1">
                                        <input type="text" value={formDetails.firstName} placeholder="First Name"
                                            onChange={(e) => onFormUpdate('firstName', e.target.value)} required />
                                    </Col>
                                    <Col sm={6} className="px-1">
                                        <input type="text" value={formDetails.lastName} placeholder="Last Name"
                                            onChange={(e) => onFormUpdate('lastName', e.target.value)} required />
                                    </Col>
                                    <Col sm={6} className="px-1">
                                        <input type="email" value={formDetails.email} placeholder="Email Address"
                                            onChange={(e) => onFormUpdate('email', e.target.value)} required />
                                    </Col>
                                    <Col sm={6} className="px-1">
                                        <input type="tel" value={formDetails.phone} placeholder="Phone No."
                                            onChange={(e) => onFormUpdate('phone', e.target.value)} required />
                                    </Col>
                                    <Col size={12} className="px-1">
                                        <textarea rows="6" value={formDetails.message} placeholder="Message"
                                            onChange={(e) => onFormUpdate('message', e.target.value)} required></textarea>
                                        <button type="submit"><span>{buttonText}</span></button>
                                    </Col>
                                    {
                                        status.message &&
                                        <Col>
                                            <p className={status.success === false ? "danger" : "success"}>
                                                {status.message}
                                            </p>
                                        </Col>
                                    }
                                </Row>
                            </form>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default Contact;
