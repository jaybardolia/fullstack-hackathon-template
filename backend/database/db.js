// Simulated database

let users = [
  { id: 1, name: "Jay", email: "jay@test.com" },
  { id: 2, name: "Aryan", email: "aryan@test.com" },
  { id: 3, name: "Mira", email: "mira@test.com" }
];

const connectDB = () => {
  console.log("Database connected (in-memory)");
};

const getUsers = () => users;

const setUsers = (newUsers) => {
  users = newUsers;
};

module.exports = {
  connectDB,
  getUsers,
  setUsers
};
