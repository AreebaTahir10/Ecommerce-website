import React from 'react';
import { Container, Row, Col, Table, Badge } from 'react-bootstrap';
import { Package, Users, ShoppingCart, DollarSign } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import DashboardCard from '../components/DashboardCard';
import { products } from '../data/products';

const AdminDashboard = () => {
    return (
        <div className="d-flex flex-column flex-md-row">
            <div className="col-md-3 col-lg-2 p-0">
                <Sidebar />
            </div>

            <div className="col-md-9 col-lg-10 bg-light p-4" style={{ minHeight: 'calc(100vh - 76px)' }}>
                <Container fluid>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h2 className="fw-bold text-dark m-0">Dashboard Overview</h2>
                    </div>

                    <Row>
                        <Col sm={6} lg={3}>
                            <DashboardCard title="Total Products" value="124" icon={<Package size={40} />} color="primary" />
                        </Col>
                        <Col sm={6} lg={3}>
                            <DashboardCard title="Total Users" value="1,492" icon={<Users size={40} />} color="success" />
                        </Col>
                        <Col sm={6} lg={3}>
                            <DashboardCard title="Total Orders" value="854" icon={<ShoppingCart size={40} />} color="info" />
                        </Col>
                        <Col sm={6} lg={3}>
                            <DashboardCard title="Total Revenue" value="$42,890" icon={<DollarSign size={40} />} color="warning" />
                        </Col>
                    </Row>

                    <Row className="mt-4">
                        <Col>
                            <div className="bg-white p-4 rounded-4 shadow-sm">
                                <h4 className="fw-bold mb-4">Recent Products</h4>
                                <div className="table-responsive">
                                    <Table hover className="align-middle mb-0">
                                        <thead className="text-secondary bg-light">
                                            <tr>
                                                <th className="fw-semibold border-0 rounded-start">Product Name</th>
                                                <th className="fw-semibold border-0">Price</th>
                                                <th className="fw-semibold border-0">Stock Status</th>
                                                <th className="fw-semibold border-0 text-end rounded-end">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {products.slice(0, 5).map((product) => (
                                                <tr key={product.id}>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <img src={product.image} alt={product.name} className="rounded-3 me-3" style={{ width: '40px', height: '40px', objectFit: 'cover' }} />
                                                            <span className="fw-medium text-truncate" style={{ maxWidth: '250px' }}>{product.name}</span>
                                                        </div>
                                                    </td>
                                                    <td className="fw-semibold">${product.price.toFixed(2)}</td>
                                                    <td>
                                                        <Badge
                                                            bg={product.stockStats === 'In Stock' ? 'success' : product.stockStats === 'Low Stock' ? 'warning' : 'danger'}
                                                            pill className="px-3 py-2 fw-normal"
                                                        >
                                                            {product.stockStats}
                                                        </Badge>
                                                    </td>
                                                    <td className="text-end">
                                                        <button className="btn btn-sm btn-outline-secondary me-2">Edit</button>
                                                        <button className="btn btn-sm btn-outline-danger">Delete</button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
        </div>
    );
};

export default AdminDashboard;
