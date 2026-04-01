import React from 'react';

const ProductItem = ({ product, onIncrement, onDecrement, onRemove }) => {
    return (
        <div style={{
            backgroundColor: '#C8A2C8',
            color: 'white',
            border: '1px solid #ccc',
            padding: '10px',
            marginBottom: '10px',
            width: '250px',
            borderRadius: '5px'
        }}>
            <h2>{product.name}</h2>
            <p>Цена: {product.totalPrice} ₽</p> {/* totalPrice меняется при count */}
            <p>Количество: {product.count}</p>
            <button onClick={onIncrement}>+</button>
            <button onClick={onDecrement}>-</button>
            <button onClick={onRemove} style={{ marginLeft: '10px' }}>Удалить</button>
        </div>
    );
};

export default ProductItem;