import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductPage() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:3000/produtos/${id}`)
            .then((res) => res.json())
            .then((data) => setProduct(data))
            .catch((err) => console.error(err));
    }, [id]);

    if (!product) return <div>Carregando...</div>;

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-green-700 mb-4">
                {product.name}
            </h1>
            <img
                src={product.image}
                alt={product.name}
                className="h-48 w-48 object-cover rounded-lg"
            />
            <h2 className="mt-6 text-xl font-semibold">Anúncios disponíveis</h2>
            <div className="mt-3 space-y-4">
                {product.sellers
                    .sort((a, b) => a.price - b.price)
                    .map((seller) => (
                        <div
                            key={seller.id}
                            className="bg-white p-4 shadow-md rounded-lg flex justify-between items-center"
                        >
                            <div>
                                <h3 className="font-bold">{seller.name}</h3>
                                <p className="text-green-600 font-semibold">
                                    R$ {seller.price.toFixed(2)} / Kg
                                </p>
                                <p className="text-yellow-500">
                                    {"★".repeat(Math.round(seller.rating))}{" "}
                                    <span className="text-gray-500 text-sm">
                                        ({seller.totalReviews} avaliações)
                                    </span>
                                </p>
                            </div>
                            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg">
                                Adicionar ao Carrinho
                            </button>
                        </div>
                    ))}
            </div>
        </div>
    );
}