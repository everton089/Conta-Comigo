const express = require("express");
const path = require("path");
const bcrypt = require("bcryptjs");
const db = require("./bd");

const app = express();
const PORT = 5000;

// permitir JSON e formulários
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// servir arquivos da pasta public
app.use(express.static(path.join(__dirname, "public")));

// rota raiz → envia o login.html
app.get("/", (req, res) => {
  console.log("➡️ Acessaram / (página inicial)");
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

// rota de registro
app.post("/register", (req, res) => {
  console.log("📩 Requisição recebida em /register");
  const { username, password, fullname, email } = req.body;

  if (!username || !password) {
    console.log("❌ Faltando username ou password");
    return res.status(400).json({ error: "Usuário e senha obrigatórios" });
  }

  db.getAlunoByUsername(username, (err, existingUser) => {
    if (err) {
      console.error("❌ Erro no banco:", err.message);
      return res.status(500).json({ error: "Erro no banco de dados" });
      
    }

    

    if (existingUser) {
      console.log("⚠️ Usuário já existe:", username);
      return res.status(409).json({ error: "Usuário já existe" });
    }

    const hash = bcrypt.hashSync(password, 10);
    db.insertAluno(username, hash, fullname || "", email || "", (err2) => {
      if (err2) {
        console.error("❌ Erro ao inserir aluno:", err2.message);
        return res.status(500).json({ error: "Erro ao inserir aluno" });
      }

      console.log("✅ Aluno criado:", username);
      res.json({ success: true, message: "Aluno registrado com sucesso!" });
    });
  });
});

app.post("/login", (req, res) => {
  console.log("📩 Requisição recebida em /login");
  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).json({ error: "Usuário e senha obrigatórios" });

  db.getAlunoByUsername(username, (err, user) => {
    if (err) {
      console.error("❌ Erro no banco:", err.message);
      return res.status(500).json({ error: "Erro no banco de dados" });
    }

    if (!user) return res.status(401).json({ error: "Usuário não encontrado" });

    const ok = bcrypt.compareSync(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: "Senha incorreta" });

    console.log("✅ Login bem-sucedido:", username);
    res.json({ success: true, message: "Login bem-sucedido" });
  });
});

app.listen(PORT, () =>
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`)
);
