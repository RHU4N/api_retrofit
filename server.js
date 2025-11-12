const express = require("express");
const cors = require("cors");
const { sequelize } = require("./db");
const rotasFuncionario = require("./routes/FuncionarioControl");
const rotasEstudante = require("./routes/EstudanteControl");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) =>
  res.send("API Funcionário (Sequelize + CommonJS) - OK")
);
app.use("/funcionarios", rotasFuncionario);
app.use("/estudantes", rotasEstudante);
app.use((req, res) => {
  res.status(404).send({ erro: "Rota não encontrada." });
});

const PORT = 3000;

(async () => {
  try {
    await sequelize.authenticate();
    app.listen(PORT, () => console.log(`Servidor: http://localhost:${PORT}`));
  } catch (err) {
    console.error("Erro ao conectar no banco:", err);
    process.exit(1);
  }
})();
