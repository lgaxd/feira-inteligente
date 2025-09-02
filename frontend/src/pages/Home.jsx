import React, { useEffect, useState } from "react";

export default function Home() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3000/produtos")
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch((err) => console.error(err));
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
            <h1 className="text-4xl font-bold text-green-700 mb-6">
                Feira Moderna 🌱 
            </h1>
            <h2 className="text-lg text-gray-700 mb-4">
                Produtos disponíveis na sua feira inteligente:
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
                {products.map((product) => (
                    <div
                        key={product.id}
                        className="bg-white p-5 shadow-lg rounded-xl hover:scale-105 transition-all"
                    >
                        <h3 className="mt-3 text-xl font-semibold">{product.name}</h3>
                        <p className="text-green-600 font-bold text-lg mt-2">
                            R$ {product.price}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}