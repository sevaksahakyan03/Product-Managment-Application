import express from "express";
import cors from "cors"
import validation from "./validator.js";
import fs from "fs";

const app = express();
const PORT = 5000;


app.use(cors());
app.use(express.json());
app.use(validation);

app.get("/products", (req, res) => {
    const data = fs.readFileSync("products.json", "utf8");
    res.send(JSON.parse(data));
});

app.post("/products", (req, res) => {
    const { name, price } = req.body;
    if (!name || !price) {
        return res.status(400).json({ error: "Name and price are required." });
    }
    const data = fs.readFileSync("./products.json", "utf8");
    const newData = JSON.parse(data);
    newData.push({ name, price });
    fs.writeFileSync("./products.json", JSON.stringify(newData), "utf8");
    res.json({ message: "Product added successfully", product: { name, price } });
});

app.listen(PORT, () => {
    console.log(`The server is listening on port: ${PORT}`);
});
