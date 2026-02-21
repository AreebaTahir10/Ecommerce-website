import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Home = () => {
    // Get first 4 products for featured section
    const featuredProducts = products.slice(0, 4);

    return (
        <div>
            {/* Hero Section */}
            <section className="hero-section text-center">
                <Container>
                    <Row className="justify-content-center">
                        <Col md={8}>
                            <h1 className="display-4 fw-bold mb-4 text-dark">Welcome to TechShop</h1>
                            <p className="lead text-secondary mb-5">
                                Discover the latest in premium electronics and accessories.
                                Upgrade your lifestyle with our curated selection of high-quality tech gear.
                            </p>
                            <Button as={Link} to="/products" variant="primary" size="lg" className="px-5 rounded-pill shadow">
                                Shop Now
                            </Button>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Featured Products Section */}
            <Container className="mb-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="fw-bold mb-0">Featured Products</h2>
                    <Link to="/products" className="text-decoration-none fw-semibold">View All &rarr;</Link>
                </div>
                <Row className="g-4">
                    {featuredProducts.map((product) => (
                        <Col key={product.id} xs={12} sm={6} md={4} lg={3}>
                            <ProductCard product={product} />
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default Home;
