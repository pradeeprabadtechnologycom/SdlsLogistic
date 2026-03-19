import { Col, Container, Form, Row, Card, Button, Spinner } from "react-bootstrap";
import { } from "react";
import "react-toastify/dist/ReactToastify.css";

const ContactUs = () => {


    return (
        <Container className="my-5">
            <h3 className="text-center mb-4">Contact Us</h3>

            <Row>
                {/* LEFT SIDE FORM */}
                <Col lg={6}>
                    <Card className="p-4">
                        <Form >
                            <Form.Group className="mb-3">
                                <Form.Label>Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="from_name"
                                    placeholder="Enter your Name"
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    type="email"
                                    name="from_email"
                                    placeholder="name@example.com"
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Contact Number</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="contact_number"
                                    placeholder="Enter your Number"
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Subject</Form.Label>
                                <Form.Control as="textarea" rows={1} name="subject" />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Description</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={2}
                                    name="message"
                                    required
                                />
                            </Form.Group>

                            <Button type="submit" >

                                Submit
                            </Button>
                        </Form>
                    </Card>
                </Col>

                {/* RIGHT SIDE – SDLS Logistic INFO */}
                <Col lg={6} className="mt-4 mt-lg-0">
                    <h5 className="fw-bold">SDLS Logistic</h5>
                    <p>(A Unit of Fast Logistics & Delivery Services)</p>

                    <p>
                        <strong>Address:</strong> Mahesh ICE Ratangarh Ke Pass
                        Churu,( Rajasthan )
                    </p>

                    <p>
                        <strong>Mobile:</strong> +919024063230
                    </p>

                    <p>
                        <strong>Office Email:</strong> info@SDLS Logistic.com
                    </p>

                    {/* <p>
            <strong>Helpdesk Email:</strong> help@SDLS Logistic.com
          </p> */}

                    {/* GOOGLE MAP EMBED */}
                    <iframe
                        src="https://www.google.com/maps?q=28.0656882,74.6110373&z=17&output=embed"
                         width="100%"
                        height="300"
                        style={{ borderRadius: 10 }}
                        allowFullScreen
                        loading="lazy"
                        title="SDLS Logistic Location"
                    />

                </Col>
            </Row>
        </Container>
    );
};

export default ContactUs;
