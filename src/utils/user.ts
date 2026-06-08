export function createUniqueUser() {
  const unique = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return {
    firstName: 'Auto',
    lastName: 'User',
    email: `auto.user.${unique}@example.com`,
    password: 'Pass@12345',
  };
}
