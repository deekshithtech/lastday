// src/server.ts
import app from "./app"; // import the app
import { env } from "./config/env";

app.listen(env.port, () => {
  console.log(`🚀 Server running on port ${env.port}`);
});
