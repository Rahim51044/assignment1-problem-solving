1.What are some differences between interfaces and types in TypeScript?

interface এবং type:

Interface:
Interface অবজেক্টের গঠন ডিফাইন করার জন্য ব্যবহৃত হয়। এটি class বা object-এর জন্য বেশি ব্যবহার করা হয়।

Example:
interface User {
  name: string;
  age: number;
}

Types:
Type দিয়ে object বা class ছাড়াও union, intersection অনেক কিছুই করা যায়। interface দিয়ে এমন union  তৈরি করা যায় না।

Example:
type Status = "success" | "error" | "loading";
type ID = string | number;

Interface Extends করা যায় খুব সহজে।
interface User {
  name: string;
}

interface Admin extends User {
  role: string;
}

type এর দুটি value কে intersection এর মাধ্যমে সহজে add করা যায়।





2. Provide an example of using union and intersection types in TypeScript.

 Union এবং Intersectio

একটি ভ্যালু একাধিক ধরনের হলে (type) Union Type ব্যবহার করা হয়।
অর্থাৎ, “string | number | boolean” এগুলোর যেকোনো একটি হবে।

Intersection Type হলো দুটি বা তার বেশি টাইপকে intersection type এর মাধ্যমে নতুন টাইপ তৈরি করা।
এটা “string & number” এভাবে দুটি বা অধিক টাইপ কে যোগ করা।

for example:
type Person = {
  name: string;
};

type Employee = {
  employeeId: number;
};

type Staff = Person & Employee;

const staffMember: Staff = {
  name: "korim",
  employeeId: 101,
};


মাঝে মাঝে Union এবং Intersection দুটোকেই এক সাথে কাজ কেরতে হয়। যেমন:

type User = {
  name: string;
};

type Admin = {
  role: "admin" | "superadmin";
};

// Intersection → admin user must have both
type AdminUser = User & Admin;

মোট কথা যখন একটি value একাধিক টাইপের হবে তখন Union ব্যবহার করব এবং যখন দুটি type এর সব properties একসাথে লাগবে তখন Intersection ব্যবহার করব।




