import express from "express";
import cors from "cors";
import { initAuth } from "./auth_utils.js";
import routes from "./routes.js";

const app = express();

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin ||
        origin === "http://localhost:3000" ||
        origin === "https://dont-lookup-frontend-610bf8bee294.herokuapp.com" ||
        origin === "https://dont-lookup-frontend.netlify.app") {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"))
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.use(express.json());

const initializeApp = async () => {
  // Initialize authentication
  const users = await initAuth();
  app.locals.users = users;

  app.use(routes);

  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(`Express server running on port ${PORT}`);
  });
};

initializeApp().catch(error => {
  console.error("Failed to initialize the application:", error);
  process.exit(1);
});