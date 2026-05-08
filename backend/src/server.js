const dotenv = require("dotenv");
dotenv.config({ path: ".env.local" });
dotenv.config({ path: "backend/.env", override: true });
const { app } = require("./app");
const { connectToDatabase } = require("./db");

const PORT = Number(process.env.BACKEND_PORT || 5000);

async function start() {
  await connectToDatabase();
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Backend API server running on http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  // eslint-disable-next-line no-console
  console.error("Failed to start backend:", error);
  process.exit(1);
});
