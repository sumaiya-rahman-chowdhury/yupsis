import app from "./app";

const port = process.env.PORT || 4000;
app.get("/", (req, res) => {
  res.send("Hello, World! 🚀");
});
console.log("Database URL:", process.env.DATABASE_URL);

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
