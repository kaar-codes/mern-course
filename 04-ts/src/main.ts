let user: User | Supervisor | Admin = {
  firstName: "Logesh",
  lastName: "B",
  permissions: ["READ", "WRITE"],
  auth: async () => {
    return { userid: 109 };
  },
  email: "abc@example.com",
};

const subjects: subjectDetails = {
  BIOLOGY: { code: 111, total: 100 },
  "COMPUTER SCIENCE": { code: 222, total: 100 },
  CHEMISTRY: { code: 333, total: 200 },
  PHYSICS: { code: 444, total: 200 },
};

const nameVar: { serial: number } = { serial: 100 };
console.log(typeof nameVar, nameVar);

console.log(123 > 2);
