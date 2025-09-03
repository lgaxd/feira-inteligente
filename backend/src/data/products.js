const products = [
    {
        id: 1,
        name: "Banana",
        image: "http://localhost:3000/images/banana.png",
        sellers: [
            {
                id: 1,
                name: "Feirante João",
                price: 3.99,
                rating: 4.8,
                totalReviews: 12
            },
            {
                id: 2,
                name: "Feirante Maria",
                price: 4.49,
                rating: 4.2,
                totalReviews: 8
            }
        ]
    },
    {
        id: 2,
        name: "Laranja",
        image: "http://localhost:3000/images/laranja.png",
        sellers: [
            {
                id: 1,
                name: "Feirante Lucas",
                price: 2.99,
                rating: 4.6,
                totalReviews: 5
            }
        ]
    }
];

module.exports = { products };