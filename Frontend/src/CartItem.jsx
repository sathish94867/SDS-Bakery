import React from 'react';
import { Button, Card } from 'react-bootstrap';

const CartItem = ({ item, onRemove, onQuantityChange }) => {
    return (
        <Card className="mb-3">
            <Card.Body>
                <Card.Title>{item.name}</Card.Title>
                <Card.Text>Price: ${item.price}</Card.Text>
                <Card.Text>
                    Quantity:
                    <input
                        type="number"
                        value={item.qty}
                        onChange={(e) => onQuantityChange(item.productId, parseInt(e.target.value))}
                        min="1"
                    />
                </Card.Text>
                <Button variant="danger" onClick={() => onRemove(item.productId)}>Remove</Button>
            </Card.Body>
        </Card>
    );
};

export default CartItem;
