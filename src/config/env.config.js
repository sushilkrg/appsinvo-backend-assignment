import dotenv from "dotenv";

dotenv.config();

export const config = {
  env: process.env.NODE_ENV || "development",
  port: process.env.PORT || 8000,
  mongodb: {
    uri: process.env.MONGODB_URI || "mongodb://localhost:27017/appsinvo_assignment_db",
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expire: process.env.JWT_EXPIRE || "30d",
  },
};

