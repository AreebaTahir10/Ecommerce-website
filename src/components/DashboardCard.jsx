import React from 'react';
import { Card } from 'react-bootstrap';

const DashboardCard = ({ title, value, icon, color = "primary" }) => {
    return (
        <Card className={`text-white bg-${color} mb-3 shadow-sm border-0`}>
            <Card.Body>
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <Card.Title className="text-white-50 fs-6 text-uppercase fw-bold">{title}</Card.Title>
                        <Card.Text className="fs-2 fw-bold mb-0">
                            {value}
                        </Card.Text>
                    </div>
                    <div className="opacity-50">
                        {icon}
                    </div>
                </div>
            </Card.Body>
        </Card>
    );
};

export default DashboardCard;
