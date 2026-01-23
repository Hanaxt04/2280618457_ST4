//Câu 1:
var Product = function(id, name, price, quantity, category, isAvailable){
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}
//Câu 2:
var products = [
    new Product(1, "áo Gucci", 520000, 5, "áo", true),
    new Product(2, "quần Chanel", 780000, 3, "quần", false),
    new Product(3, "dây chuyền Pandora", 31000000, 7, "Accessories", true),
    new Product(4, "lắc chân PNJ", 12000000, 0, "Accessories", false),
    new Product(5, "vòng tay Hermes", 40000000, 0, "Accessories", true),
    new Product(6, "áo Dior", 30000001, 1, "áo", false),

];
//Câu 3:
var newProducts = products.map(p => {
    return {
        name: p.name, price: p.price  
    };
});
console.log(newProducts);
//Câu 4:
var nullQuantity =  products.filter(p => p.quantity > 0);
console.log(nullQuantity);
//Câu 5:
var checkPrice =  products.some(p => p.price > 30000000);
console.log(checkPrice);
//Câu 6:
var checkAccessories = products.filter(p => p.category === "Accessories").every(p => p.isAvailable === true);
console.log(checkAccessories);
//Câu 7:
var sum = products.reduce((total, p) => { return total + p.price * p.quantity;}, 0);
console.log(sum);
//Câu 8:
for (var p of products) {
    console.log(p.name, "-", p.category, "-", p.isAvailable);
}
//Câu 9:
for (var p in products) {
    console.log(products[p].name, "-", products[p].price);
}
//Câu 10:
var productName = products.filter (p=>p.quantity>0 && p.isAvailable === true).map(p=>p.name);
console.log(productName);