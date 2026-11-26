const http = require("http");
const fs = require("fs");

const FILE = "./users.json";
if (!fs.existsSync(FILE)) fs.writeFileSync(FILE, "[]");

const read = () => JSON.parse(fs.readFileSync(FILE, "utf-8"));
const write = (data) => fs.writeFileSync(FILE, JSON.stringify(data, null, 2));

const send = (res, status, data) => {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
};

const server = http.createServer((req, res) => {
  const parts = req.url.split("/").filter(Boolean);
  const id = parts[1] !== undefined ? Number(parts[1]) : undefined;

  if (parts[0] !== "user") {
    return send(res, 404, { message: "Route not found." });
  }

  let raw = "";
  req.on("data", (chunk) => (raw += chunk));
  req.on("end", () => {
    const body = raw ? JSON.parse(raw) : {};
    const users = read();

    // 1) Add user
    if (req.method === "POST" && id === undefined) {
      const { name, age, email } = body;
      if (users.some((u) => u.email === email)) {
        return send(res, 400, { message: "Email already exists." });
      }
      const newId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
      users.push({ id: newId, name, age, email });
      write(users);
      return send(res, 201, { message: "User added successfully." });
    }

    // 2) Update user
    if (req.method === "PATCH" && id !== undefined) {
      const user = users.find((u) => u.id === id);
      if (!user) return send(res, 404, { message: "User ID not found." });
      const fields = ["name", "age", "email"].filter(
        (f) => body[f] !== undefined,
      );
      fields.forEach((f) => (user[f] = body[f]));
      write(users);
      const msg =
        fields.length === 1
          ? "User " + fields[0] + " updated successfully."
          : "User updated successfully.";
      return send(res, 200, { message: msg });
    }

    // 3) Delete user
    if (req.method === "DELETE" && id !== undefined) {
      const index = users.findIndex((u) => u.id === id);
      if (index === -1)
        return send(res, 404, { message: "User ID not found." });
      users.splice(index, 1);
      write(users);
      return send(res, 200, { message: "User deleted successfully." });
    }

    // 4) Get all users
    if (req.method === "GET" && id === undefined) {
      return send(res, 200, users);
    }

    // 5) Get user by id
    if (req.method === "GET" && id !== undefined) {
      const user = users.find((u) => u.id === id);
      if (!user) return send(res, 404, { message: "User not found." });
      return send(res, 200, user);
    }

    send(res, 404, { message: "Route not found." });
  });
});

server.listen(4000, () => console.log("Server running on port 4000"));
