// Initial Data

const cart = [
  { id: 1, name: "Pizza", price: 300, quantity: 2 },
  { id: 2, name: "Burger", price: 150, quantity: 1 },
];

const customer = {
  name: "Karthik",
  city: "Kochi",
  membership: "Silver",
};

// 1. Array Spread

const updatedCart = [...cart, { id: 3, name: "Noodles", price: 200 }];

console.log(updatedCart);

// 2. Object Spread

const premiumCustomer = {
  ...customer,
  membership: "Gold",
  coupon: "FOOD50",
};

console.log(premiumCustomer);

// 3. Destructuring

const { name, city } = customer;

const [firstItem, secondItem] = updatedCart;

console.log(name);
console.log(firstItem.name);

// 4. Default Parameter

const calculateItemTotal = (price, quantity = 1) => price * quantity;

console.log(calculateItemTotal(firstItem.price, firstItem.quantity));
console.log(calculateItemTotal(updatedCart[2].price));

// 5. Higher-Order Function + Callback

const noDiscount = (total) => total;

const festivalDiscount = (total) => total - total * 0.1;

const printBill = (customerName, amount) => {
  console.log(`${customerName} has to pay Rs.${amount}`);
};

const processCart = (cartItems, discountFn, callbackFn) => {
  const total = cartItems.reduce(
    (sum, { price, quantity = 1 }) => sum + price * quantity,
    0,
  );

  const finalAmount = discountFn(total);

  callbackFn(customer.name, finalAmount);
};

// Testing

console.log("No Discount");
processCart(updatedCart, noDiscount, printBill);

console.log("Festival Discount");
processCart(updatedCart, festivalDiscount, printBill);
