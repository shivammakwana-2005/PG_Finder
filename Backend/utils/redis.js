import dotenv from "dotenv"
dotenv.config();

import { createClient } from "redis";

const redisClient = createClient({
  username: "default",
  password: process.env.REDIS_PASS,
  socket: {
    host:process.env.REDIS_HOST_URL,
    port: 10904,
  },
});

export default redisClient;