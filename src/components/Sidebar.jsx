import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, Users, ShoppingCart, Settings } from 'lucide-react';

const Sidebar = () => {
    const location = useLocation();

    return (
        <div className="sidebar p-3 d-flex flex-column">
            <h5 className="text-white mb-4 ps-2">Admin Panel</h5>
            <Nav className="flex-column mb-auto">
                <Nav.Item className="mb-2">
                    <Nav.Link as={Link} to="/admin" className={`d-flex align-items-center rounded ${location.pathname === '/admin' ? 'active' : ''}`}>
                        <LayoutDashboard size={20} className="me-2" />
                        Dashboard
                    </Nav.Link>
                </Nav.Item>
                <Nav.Item className="mb-2">
                    <Nav.Link href="#" className="d-flex align-items-center rounded">
                        <Package size={20} className="me-2" />
                        Products
                    </Nav.Link>
                </Nav.Item>
                <Nav.Item className="mb-2">
                    <Nav.Link href="#" className="d-flex align-items-center rounded">
                        <ShoppingCart size={20} className="me-2" />
                        Orders
                    </Nav.Link>
                </Nav.Item>
                <Nav.Item className="mb-2">
                    <Nav.Link href="#" className="d-flex align-items-center rounded">
                        <Users size={20} className="me-2" />
                        Customers
                    </Nav.Link>
                </Nav.Item>
                <Nav.Item className="mb-2">
                    <Nav.Link href="#" className="d-flex align-items-center rounded">
                        <Settings size={20} className="me-2" />
                        Settings
                    </Nav.Link>
                </Nav.Item>
            </Nav>
        </div>
    );
};

export default Sidebar;
