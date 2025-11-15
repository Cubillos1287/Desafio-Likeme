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
    res.status(500).json({ok: false, msg: "Error al obtener los posts"});
  }
});


app.post("/posts", async (req, res) => {
  try {
    const { titulo, url, descripcion } = req.body;

    console.log("Datos recibidos:", req.body);
    if (!titulo || !url || !descripcion) {
      return res.status(400).json({ ok: false, msg: "Faltan datos obligatorios" });
    }
    const consulta= `
      INSERT INTO posts (titulo, url, descripcion, likes)
      VALUES ($1, $2, $3, 0)
      RETURNING *;
    `;
    const values = [titulo, url, descripcion];
    const result = await pool.query( consulta, values);

    res.status(201).json({ ok: true, data: result.rows[0] });
  } catch (error) {
    console.log("Error en POST /posts:", error);
    res.status(500).json({ ok: false, msg: "Error al crear el post" });
  }
});

app.put("/posts/like/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const consulta = `
      UPDATE posts SET likes = likes + 1 WHERE id = $1 RETURNING *;
    `;

    const values = [id];
    const result = await pool.query(consulta, values);
    if (result.rowCount === 0) {
      return res.status(404).json({ ok: false, msg: "Post no encontrado" });
    }
    res.json({ ok: true, data: result.rows[0] });

  } catch (error) {
    console.error("Error en PUT /posts/like/:id:", error);
    res.status(500).json({ ok: false, msg: "Error al dar like al post" });
  }
});

app.delete("/posts/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const consulta = `
      DELETE FROM posts WHERE id = $1;
    `;

    const values = [id];
    const result = await pool.query(consulta, values);

    if (result.rowCount === 0) {
      return res.status(404).json({ ok: false, msg: "Post no encontrado" });
    }
    res.json({ ok: true, msg: "Post eliminado correctamente" });

  } catch (error) {
    console.error("Error en DELETE /posts/:id:", error);
    res.status(500).json({ ok: false, msg: "Error al eliminar el post" });
  }
});



app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

