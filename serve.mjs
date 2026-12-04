import next from "next";
import { createServer } from "node:http";

const hostname = "localhost";
const port = 3000;
const app = next({ dev: process.env.NODE_ENV !== "production", hostname, port });
await app.prepare();
createServer(app.getRequestHandler()).listen(port, hostname, () => {
  console.log(`SocialDesk is available at http://${hostname}:${port}`);
});
