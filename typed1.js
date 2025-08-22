const orders = [
    { id: 1, customer: "Andi", menu: "Nasi Goreng", qty: 2, price: 20000 },
    { id: 2, customer: "Budi", menu: "Mie Ayam", qty: 1, price: 15000 },
    { id: 3, customer: "Citra", menu: "Es Teh", qty: 3, price: 5000 },
    { id: 4, customer: "Andi", menu: "Es Jeruk", qty: 1, price: 8000 },
];


const ordersWithTotal = orders.map(order => ({
    ...order,
    total: order.qty * order.price
}));


const moreThanOne = ordersWithTotal.filter(order => order.qty > 1);

console.log("Pesanan dengan qty > 1 ");
console.log(moreThanOne);
