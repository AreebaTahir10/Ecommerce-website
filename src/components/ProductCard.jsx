import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <Card className="product-card h-100 border-0 shadow-sm">
            <div className="position-relative overflow-hidden">
                <Card.Img variant="top" src={product.image} className="product-image" />
            </div>
            <Card.Body className="d-flex flex-column">
                <Card.Title className="fs-5 text-truncate" title={product.name}>{product.name}</Card.Title>
                <Card.Text className="text-secondary mb-3 fs-5 fw-bold text-primary">
                    ${product.price.toFixed(2)}
                </Card.Text>
                <div className="mt-auto d-grid gap-2">
                    <Button as={Link} to={`/product/${product.id}`} variant="outline-primary">
                        View Details
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
};

export default ProductCard;
