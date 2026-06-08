import { createApp } from "./server.js";
import { connectDb } from "./config/db.js";
import { env } from "./config/env.js";
import { setDbAvailable } from "./repositories/state.js";

const dbAvailable = await connectDb();
setDbAvailable(dbAvailable);

const app = createApp();

app.listen(env.port, () => {
  console.log(`AI Venture Studio API running on http://localhost:${env.port}`);
});
