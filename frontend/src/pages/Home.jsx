import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3000/produtos")
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch((err) => console.error(err));
    }, []);

    return (
        <div className="flex">
            {/* Sidebar */}
            <aside className="w-1/4 bg-gray-200 p-5 min-h-screen">
                <h1 className="text-2xl font-bold text-green-700">Feira Moderna</h1>
                <div className="mt-5">
                    <input
                        type="text"
                        placeholder="Buscar produto..."
                        className="w-full p-2 rounded-lg border"
                    />
                </div>
            </aside>

            {/* Conteúdo Principal */}
            <main className="flex-1 p-6 bg-gray-100">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            to={`/produto/${product.id}`}
                            className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center hover:scale-105 transition"
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                className="h-32 w-32 object-cover rounded-lg"
                            />
                            <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
}