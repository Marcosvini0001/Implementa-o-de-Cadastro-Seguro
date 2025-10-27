// Simulação simples de armazenamento de usuários em memória
const users = [];
let nextId = 1;

export function addUser({ username, email, passwordHash }) {
  const user = {
    id: nextId++,
    username,
    email,
    passwordHash
  };
  users.push(user);
  return user;
}

export function findByUsername(username) {
  return users.find(u => u.username === username);
}

// utilitário para desenvolvimento / debug (não expor em produção)
export function getAllUsers() {
  return users.slice();
}
