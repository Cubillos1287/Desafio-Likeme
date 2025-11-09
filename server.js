import express from "express";
import cors from "cors";
import pg from "pg";

const app = express();
const PORT = 3000;


app.use(cors());          
app.use(express.json());   


const pool = new pg.Pool({
  user: "postgres",
  host: "localhost",
  database: "likeme",
  port: 5432,
});


app.get("/posts", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM posts ORDER BY id ASC");
    res.json(result.rows);
  } catch (error) {
    console.log("Error en GET /posts:", error);
    res.status(500).send("Error al obtener los posts");
  }
});


app.post("/posts", async (req, res) => {
  try {
    const { titulo, url, descripcion } = req.body;

    console.log("Datos recibidos:", req.body);
    if (!titulo || !url || !descripcion) {
      return res.status(400).send("Faltan campos requeridos");
    }

    const result = await pool.query(
      "INSERT INTO posts (titulo, img, descripcion, likes) VALUES ($1, $2, $3, 0) RETURNING *",
      [titulo, url, descripcion]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.log("Error en POST /posts:", error);
    res.status(500).send("Error al crear el post");
  }
});


app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

