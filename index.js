// 1. course
const course = {
  title: "Full-Stack JS",
  teacher: "Alona Harnyk",
  students: ["Vladyslav", "Maksym", "Illia", "Marharyta", "Anastasiya"],
  isActive: true,
  details: { duration: "7 months", level: "primary", format: "online" },
};

console.log(course.title);
console.log(course.teacher);

console.log(course.details.duration);
console.log(course["details"]["duration"]);

course.students.push("Anna", "Olexandr");

course.isActive = false;

course.price = 5000;

course.details.startDate = "14.09.2026";

delete course.details.format;

console.log(course);

// 2. User object

const name = "Rita";
const age = 25;
const city = "Kyiv";
const email = "exampleemail@gmail.com";

const user = {
  name,
  age,
  city,
  email,
};

user.getInfo = function () {
  return `${this.name} is ${this.age} years old and lives in ${this.city}.`;
};

console.log(user.getInfo());

// 3. Order
const order = {
  id: 101,
  customer: "John",
  products: [
    { name: "Laptop", price: 1200, quantity: 1 },
    { name: "Mouse", price: 30, quantity: 2 },
    { name: "Keyboard", price: 80, quantity: 1 },
  ],
  status: "pending",
};

order.addProduct = function (name, price, quantity) {
  const newProduct = { name, price, quantity };
  this.products.push(newProduct);
  return this;
};

order.addProduct("TV", 2000, 1);
console.log(order.products);

order.changeStatus = function (newStatus) {
  this.status = newStatus;
  return this;
};

order.changeStatus("ready");
console.log(order.status);

order.getTotalPrice = function () {
  let totalPrice = 0;
  for (let i = 0; i < this.products.length; i++) {
    const product = this.products[i];
    totalPrice += product.price * product.quantity;
  }
  return totalPrice;
};

console.log(order.getTotalPrice());

// // 4. Object properties
const employee = {
  firstName: "Anna",
  lastName: "Smith",
  position: "Developer",
  salary: 3000,
  department: "IT",
};

for (const key in employee) {
  console.log(key);
}

for (const key in employee) {
  console.log(employee[key]);
}

console.log(Object.keys(employee));
console.log(Object.values(employee));
console.log(Object.entries(employee));

// 5. Own and inherited properties
const vehicle = {
  wheels: 4,
  fuel: "petrol",
  maxSpeed: 200,
};

const car = Object.create(vehicle);

car.brand = "Mazda";
car.model = "CX-5";

for (const key in car) {
  console.log(key);
}

for (const key in car) {
  if (car.hasOwnProperty(key)) {
    console.log(key);
  }
}

console.log("wheels", car.hasOwnProperty("wheels"));

// 6. Configuring object properties
const account = {
  username: "developer",
  balance: 1500,
};

Object.defineProperty(account, "role", {
  value: "admin",
  writable: false,
  configurable: false,
  enumerable: false,
});

console.log(account);

console.log(Object.keys(account));

account.role = "user";
console.log(account.role);

console.log(delete account.role);

console.log(Object.getOwnPropertyDescriptors(account));
