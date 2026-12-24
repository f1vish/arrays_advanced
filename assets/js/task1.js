const users = [
  { name: "John", age: 25, isMale: true },
  { name: "Jane", age: 30, isMale: false },
  { name: "Mike", age: 20, isMale: true },
  { name: "Emily", age: 27, isMale: false },
  { name: "Tom", age: 35, isMale: true },
  { name: "Alex", age: 22 },
  { name: "Sophia", isMale: false },
  { name: "Daniel", age: 28, isMale: true },
  { name: "Olivia" },
  { name: "Liam", age: 19 },
  { name: "Emma", age: 24, isMale: false },
  { name: "Noah", isMale: true },
  { name: "Ava", age: 31 },
  { name: "Ethan", age: 26, isMale: true },
  { name: "Mia", isMale: false },
];

const getUsersOlderThan = (usersList, minAge) => usersList.filter((user) => typeof user.age === "number" && user.age > minAge).sort((a, b) => a.age - b.age);

const targetAge = 18;
const olderUsers = getUsersOlderThan(users, targetAge);

console.log(`Користувачі старші за ${targetAge}:`);
console.table(olderUsers);
