import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <Container className="py-5 flex-grow-1 d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 76px)' }}>
            <Row className="w-100 justify-content-center">
                <Col xs={12} sm={8} md={6} lg={5} xl={4}>
                    <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
                        <div className="bg-primary text-white text-center py-4">
                            <h3 className="fw-bold mb-0">{isLogin ? 'Welcome Back' : 'Create an Account'}</h3>
                            <p className="mb-0 mt-2 opacity-75">{isLogin ? 'Login to your account' : 'Sign up to get started'}</p>
                        </div>

                        <Card.Body className="p-4 p-md-5">
                            <Form>
                                {!isLogin && (
                                    <Form.Group className="mb-4">
                                        <Form.Label className="fw-semibold text-secondary">Full Name</Form.Label>
                                        <Form.Control type="text" placeholder="Enter your full name" size="lg" className="bg-light border-0" />
                                    </Form.Group>
                                )}

                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-semibold text-secondary">Email address</Form.Label>
                                    <Form.Control type="email" placeholder="name@example.com" size="lg" className="bg-light border-0" />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-semibold text-secondary">Password</Form.Label>
                                    <Form.Control type="password" placeholder="Password" size="lg" className="bg-light border-0" />
                                </Form.Group>

                                <Button variant="primary" size="lg" className="w-100 rounded-pill fw-bold mb-4 shadow-sm" onClick={(e) => e.preventDefault()}>
                                    {isLogin ? 'Log In' : 'Sign Up'}
                                </Button>

                                <div className="text-center">
                                    <span className="text-secondary me-2">
                                        {isLogin ? "Don't have an account?" : 'Already have an account?'}
                                    </span>
                                    <Button variant="link" className="p-0 text-decoration-none fw-semibold" onClick={() => setIsLogin(!isLogin)}>
                                        {isLogin ? 'Sign up' : 'Log in'}
                                    </Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Login;
