const cors = require("cors");
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productroutes');
const authRoutes = require('./routes/authRoutes');
const { notFound, errorHandler } = require('./Middleware/errorMiddleware');
const app = express();
app.use(cors());
app.use(express.json());

connectDB();
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.use('/api/auth', authRoutes);
app.use("/api/products", productRoutes);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
