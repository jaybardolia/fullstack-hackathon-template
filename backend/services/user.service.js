const { getUsers, setUsers } = require("../database/db");

const getUsersService = (page = 1, limit = 10, filters = {}) => {
  let users = getUsers();

  // 🔎 Filtering
  if (filters.name) {
    users = users.filter(user =>
      user.name.toLowerCase().includes(filters.name.toLowerCase())
    );
  }

  if (filters.email) {
    users = users.filter(user =>
      user.email.toLowerCase().includes(filters.email.toLowerCase())
    );
  }

  // 📄 Pagination
  const start = (page - 1) * limit;
  const end = start + limit;

  return {
    total: users.length,
    data: users.slice(start, end)
  };
};


const createUser = (name, email) => {
  const users = getUsers();

  const newUser = {
    id: users.length + 1,
    name,
    email
  };

  const updatedUsers = [...users, newUser];
  setUsers(updatedUsers);

  return newUser;
};

const deleteUser = (id) => {
  const users = getUsers();
  const updatedUsers = users.filter(user => user.id !== id);
  setUsers(updatedUsers);
};

const updateUser = (id, name, email) => {
  const users = getUsers();

  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) return null;

  if (name) users[userIndex].name = name;
  if (email) users[userIndex].email = email;

  setUsers(users);

  return users[userIndex];
};

module.exports = {
  getUsers: getUsersService,
  createUser,
  deleteUser,
  updateUser
};
