type FormatValueType = string | number | boolean;
function formatValue(value: FormatValueType ): FormatValueType {
  if (typeof value === "string") {
    return value.toUpperCase();
  } 
  else if (typeof value === "number") {
    return value * 10;
  } 
  else {

    return !value;
  }
}







type GetLengthType = string | number[]
function getLength(value: GetLengthType):number {
  if (typeof value === "string") {
    return value.length;
  }

  if (Array.isArray(value)) {
    return value.length;
  }

  return 0; 
}








class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails() {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}
const person1 = new Person('John Doe', 30);
const person2 = new Person('Alice', 25);






type Item = {
  title: string;
  rating: number;
};

const filterByRating = (items: Item[]): Item[]  => {
  return items.filter((item)=> item.rating >=4) 
}
const books = [
  { title: 'Book A', rating: 4.5 },
  { title: 'Book B', rating: 3.2 },
  { title: 'Book C', rating: 5.0 },
];







interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

function filterActiveUsers(users: User[]): User[] {
  return users.filter(user => user.isActive);
}

const users: User[] = [
  { id: 1, name: 'Rakib', email: 'rakib@example.com', isActive: true },
  { id: 2, name: 'Asha', email: 'asha@example.com', isActive: false },
  { id: 3, name: 'Rumi', email: 'rumi@example.com', isActive: true },
];







interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
const printBookDetails = (book: Book) => {
  const yesOrNo = book.isAvailable ? 'Yes' : 'No';
  console.log(`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${yesOrNo}`);
}
const myBook: Book = {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  publishedYear: 1925,
  isAvailable: true,
};
printBookDetails(myBook);








function getUniqueValues(arr1: number[], arr2: number[]): number[] {
  const addBothArrayValue: number[] = [];
  const uniqueArray: number[] = [];

  for (let i = 0; i < arr1.length; i++) {
    addBothArrayValue[addBothArrayValue.length] = arr1[i];
  }

  for (let i = 0; i < arr2.length; i++) {
    addBothArrayValue[addBothArrayValue.length] = arr2[i];
  }

  for (let i = 0; i < addBothArrayValue.length; i++) {
    let isSameValue = false;
    for (let j = 0; j < uniqueArray.length; j++) {
      if (addBothArrayValue[i] === uniqueArray[j]) {
        isSameValue = true;
        break;
      }
    }
    if (!isSameValue) {
      uniqueArray[uniqueArray.length] = addBothArrayValue[i];
    }
  }

  return uniqueArray;
}
const value1 = [1, 2, 3, 4, 5];
const value2 = [3, 4, 5, 6, 7];








type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number; 
};

function calculateTotalPrice(products: Product[]): number {
  return products.reduce((total, product) => {
    const TotalPrice = product.price * product.quantity;
    const finalPrice = product.discount
      ? TotalPrice * (1 - product.discount / 100)
      : TotalPrice;
      const returnPrice =total + finalPrice;
    return returnPrice
  }, 0);
}
const products: Product[] = [
  { name: 'Pen', price: 10, quantity: 2 },
  { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
  { name: 'Bag', price: 50, quantity: 1, discount: 20 },
];









