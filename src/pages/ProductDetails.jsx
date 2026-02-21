import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { products } from '../data/products';

const ProductDetails = ({ addToCart }) => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return (
            <Container className="py-5 text-center">
                <h2>Product not found</h2>
                <Button as={Link} to="/products" variant="primary" className="mt-3">
                    Return to Products
                </Button>
            </Container>
        );
    }

    const inStock = product.stockStats === "In Stock";

    return (
        <Container className="py-5">
            <Link to="/products" className="text-decoration-none text-secondary d-flex align-items-center mb-4">
                <ArrowLeft size={20} className="me-2" /> Back to Products
            </Link>

            <Row className="g-5">
                <Col md={6}>
                    <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
                        <Card.Img
                            variant="top"
                            src={product.image}
                            alt={product.name}
                            style={{ height: '400px', objectFit: 'cover' }}
                        />
                    </Card>
                </Col>
                <Col md={6}>
                    <div className="d-flex flex-column h-100 justify-content-center">
                        <Badge bg={inStock ? "success" : product.stockStats === "Low Stock" ? "warning" : "danger"} className="mb-3 align-self-start fs-6">
                            {product.stockStats}
                        </Badge>
                        <h1 className="fw-bold display-5 mb-3">{product.name}</h1>
                        <h2 className="text-primary fw-bold mb-4">${product.price.toFixed(2)}</h2>
                        <p className="lead text-secondary mb-5">
                            {product.description}
                        </p>

                        <div className="mt-auto">
                            <Button
                                variant="primary"
                                size="lg"
                                className="w-100 py-3 rounded-pill fw-bold shadow-sm d-flex align-items-center justify-content-center"
                                onClick={() => addToCart(product)}
                                disabled={!inStock && product.stockStats !== "Low Stock"}
                            >
                                <ShoppingCart className="me-2" />
                                {inStock || product.stockStats === "Low Stock" ? 'Add to Cart' : 'Out of Stock'}
                            </Button>
                        </div>
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default ProductDetails;
