import React from 'react';
import { Navbar as BsNavbar, Nav, Container, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

const Navbar = ({ cartCount }) => {
    return (
        <BsNavbar bg="dark" variant="dark" expand="lg" sticky="top" className="py-3 shadow-sm">
            <Container>
                <BsNavbar.Brand as={Link} to="/" className="fw-bold fs-4">TechShop</BsNavbar.Brand>
                <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
                <BsNavbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/">Home</Nav.Link>
                        <Nav.Link as={Link} to="/products">Products</Nav.Link>
                    </Nav>
                    <Nav>
                        <Nav.Link as={Link} to="/admin" className="me-2 text-warning">Admin Dashboard</Nav.Link>
                        <Nav.Link as={Link} to="/login" className="me-3">Login</Nav.Link>
                        <Nav.Link as={Link} to="/cart" className="d-flex align-items-center">
                            <ShoppingCart size={20} className="me-1" /> Cart
                            {cartCount > 0 && (
                                <Badge bg="danger" pill className="ms-1">
                                    {cartCount}
                                </Badge>
                            )}
                        </Nav.Link>
                    </Nav>
                </BsNavbar.Collapse>
            </Container>
        </BsNavbar>
    );
};

export default Navbar;
