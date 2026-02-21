import React from 'react';
import { Container, Row, Col, Card, Button, ListGroup } from 'react-bootstrap';
import { Trash2, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = ({ cart, removeFromCart }) => {
    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    if (cart.length === 0) {
        return (
            <Container className="py-5 text-center min-vh-100 d-flex flex-column justify-content-center align-items-center">
                <ShoppingBag size={64} className="text-muted mb-4" />
                <h2 className="fw-bold mb-3">Your Cart is Empty</h2>
                <p className="text-secondary mb-4">Looks like you haven't added anything to your cart yet.</p>
                <Button as={Link} to="/products" variant="primary" size="lg" className="rounded-pill px-4">
                    Start Shopping
                </Button>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <h2 className="fw-bold mb-5 d-flex align-items-center">
                <ShoppingBag className="me-3" /> Your Shopping Cart
            </h2>
            <Row className="g-4">
                <Col lg={8}>
                    <Card className="border-0 shadow-sm rounded-4">
                        <ListGroup variant="flush" className="rounded-4">
                            {cart.map((item, index) => (
                                <ListGroup.Item key={`${item.id}-${index}`} className="p-4 border-bottom">
                                    <Row className="align-items-center">
                                        <Col xs={3} sm={2}>
                                            <img src={item.image} alt={item.name} className="img-fluid rounded-3" style={{ objectFit: 'cover', height: '80px', width: '100%' }} />
                                        </Col>
                                        <Col xs={9} sm={6}>
                                            <h5 className="mb-1 fw-semibold text-truncate">{item.name}</h5>
                                            <span className="text-secondary">Qty: {item.quantity}</span>
                                        </Col>
                                        <Col xs={12} sm={4} className="d-flex justify-content-between align-items-center mt-3 mt-sm-0">
                                            <span className="fw-bold fs-5 text-primary">${(item.price * item.quantity).toFixed(2)}</span>
                                            <Button variant="outline-danger" size="sm" onClick={() => removeFromCart(item.id)} className="rounded-circle p-2">
                                                <Trash2 size={18} />
                                            </Button>
                                        </Col>
                                    </Row>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </Card>
                </Col>

                <Col lg={4}>
                    <Card className="border-0 shadow-sm rounded-4 bg-light">
                        <Card.Body className="p-4">
                            <h4 className="fw-bold mb-4">Order Summary</h4>
                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-secondary">Subtotal ({cart.length} items)</span>
                                <span className="fw-semibold">${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-secondary">Shipping</span>
                                <span className="text-success fw-semibold">Free</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between mb-4">
                                <span className="fs-5 fw-bold">Total</span>
                                <span className="fs-5 fw-bold text-primary">${cartTotal.toFixed(2)}</span>
                            </div>
                            <Button variant="primary" size="lg" className="w-100 rounded-pill fw-bold">
                                Proceed to Checkout
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Cart;
