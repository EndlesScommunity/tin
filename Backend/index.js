const express = require("express");
const cors = require("cors");
const db = require("./firebase");

const app = express();
app.use(cors());
app.use(express.json());

// ==========================
// CONFIGURACIÓN
// ==========================
app.get("/configuracion", async (req, res) => {
  try {
    const snapshot = await db.collection("configuracion").get();
    const registros = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(registros);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.post("/configuracion", async (req, res) => {
  try {
    const data = req.body;
    const ref = await db.collection("configuracion").add(data);
    res.json({ id: ref.id, ...data });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.put("/configuracion/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    await db.collection("configuracion").doc(id).update(data);
    res.json({ success: true });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// ==========================
// IDIOMAS
// ==========================
app.get("/idiomas", async (req, res) => {
  try {
    const snapshot = await db.collection("idiomas").get();
    const registros = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(registros);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.post("/idiomas", async (req, res) => {
  try {
    const data = req.body;
    const ref = await db.collection("idiomas").add(data);
    res.json({ id: ref.id, ...data });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.put("/idiomas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    await db.collection("idiomas").doc(id).update(data);
    res.json({ success: true });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.delete("/idiomas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection("idiomas").doc(id).delete();
    res.json({ success: true });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// ==========================
// JUEGOS
// ==========================
app.get("/juegos", async (req, res) => {
  try {
    const snapshot = await db.collection("juegos").get();
    const registros = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(registros);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.post("/juegos", async (req, res) => {
  try {
    const data = req.body;
    const ref = await db.collection("juegos").add(data);
    res.json({ id: ref.id, ...data });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.put("/juegos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    await db.collection("juegos").doc(id).update(data);
    res.json({ success: true });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.delete("/juegos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection("juegos").doc(id).delete();
    res.json({ success: true });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// ==========================
// PREGUNTAS
// ==========================
app.get("/preguntas", async (req, res) => {
  try {
    const snapshot = await db.collection("preguntas").get();
    const registros = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(registros);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.post("/preguntas", async (req, res) => {
  try {
    const data = req.body;
    const ref = await db.collection("preguntas").add(data);
    res.json({ id: ref.id, ...data });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.put("/preguntas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    await db.collection("preguntas").doc(id).update(data);
    res.json({ success: true });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.delete("/preguntas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection("preguntas").doc(id).delete();
    res.json({ success: true });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// ==========================
// RESULTADOS
// ==========================
app.get("/resultados", async (req, res) => {
  try {
    const snapshot = await db.collection("resultados").get();
    const registros = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(registros);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.post("/resultados", async (req, res) => {
  try {
    const data = req.body;
    const ref = await db.collection("resultados").add(data);
    res.json({ id: ref.id, ...data });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.put("/resultados/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    await db.collection("resultados").doc(id).update(data);
    res.json({ success: true });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.delete("/resultados/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await db.collection("resultados").doc(id).delete();
    res.json({ success: true });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// ==========================
// SERVIDOR
// ==========================
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
