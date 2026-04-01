import React, { useState } from 'react';
import ProductItem from './ProductItem';

const App = () => {
    const [products, setProducts] = useState([
        { id: 1, name: "Велосипед", pricePerUnit: 1000, count: 1, totalPrice: 1000 },
        { id: 2, name: "Самокат", pricePerUnit: 700, count: 1, totalPrice: 700 },
        { id: 3, name: "Ролики", pricePerUnit: 1300, count: 2, totalPrice: 2600 },
        { id: 4, name: "Сноуборд", pricePerUnit: 19000, count: 4, totalPrice: 76000 },
        { id: 5, name: "Грильница", pricePerUnit: 29000, count: 6, totalPrice: 174000 },
    ]);

    const addProduct = () => {
        const input = prompt("Введите товар в формате: Имя Цена", "Велосипед 1000");
        if (!input) return;

        const [name, price] = input.split(" ");
        if (!name || isNaN(price)) {
            alert("Неверный формат");
            return;
        }

        const newProduct = {
            id: Date.now(),
            name,
            pricePerUnit: Number(price),
            count: 1,
            totalPrice: Number(price),
        };

        setProducts([...products, newProduct]);
    };

    const updateCount = (id, delta) => {
        setProducts(prev =>
            prev.map(p => {
                if (p.id === id) {
                    const newCount = Math.min(Math.max(p.count + delta, 0), 25);
                    return {
                        ...p,
                        count: newCount,
                        totalPrice: newCount * p.pricePerUnit
                    };
                }
                return p;
            }).filter(p => p.count > 0)
        );
    };

    const removeProduct = (id) => {
        setProducts(products.filter(p => p.id !== id));
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-violet-300 via-violet-400 to-violet-500 text-white p-8 font-sans">
            <h1 style={{
                color: '#6A0DAD',
                fontSize: '48px',
                fontWeight: 'bold',
                marginBottom: '30px',
                textAlign: 'center',
                textShadow: '1px 1px 5px rgba(0,0,0,0.3)'
            }}>
                🌌 Мой Фиолетовый Магазин
            </h1>

            <div className="text-center mb-6">
                <button
                    onClick={addProduct}
                    style={{
                        background: 'linear-gradient(135deg, #B28DFF, #D6A4F0)',
                        color: 'white',
                        fontSize: '20px',
                        fontWeight: 'bold',
                        padding: '15px 40px',
                        border: 'none',
                        borderRadius: '15px',
                        cursor: 'pointer',
                        boxShadow: '0 6px 15px rgba(0,0,0,0.3)',
                        marginBottom: '40px',
                        transition: 'transform 0.2s, box-shadow 0.2s'
                    }}
                    onMouseEnter={e => {
                        e.currentTarget.style.transform = 'scale(1.05)';
                        e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.4)';
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = '0 6px 15px rgba(0,0,0,0.3)';
                    }}
                >
                    Добавить товар
                </button>
            </div>

            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {products.map(product => (
                    <ProductItem
                        key={product.id}
                        product={product}
                        onIncrement={() => updateCount(product.id, +1)}
                        onDecrement={() => updateCount(product.id, -1)}
                        onRemove={() => removeProduct(product.id)}
                    />
                ))}
            </div>

            <footer className="text-center mt-12 text-purple-200">
                © 2026 Мой Сиреневый Магазин 💜
            </footer>
        </div>
    );
};

export default App;