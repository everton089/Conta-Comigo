const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(path.join(__dirname, "banco.db"), (err) => {
  if (err) console.error("❌ Erro ao conectar ao banco:", err.message);
  else console.log("✅ Banco conectado");
});

db.run(
  `CREATE TABLE IF NOT EXISTS alunos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password_hash TEXT,
    fullname TEXT,
    email TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`
);

function insertAluno(username, password_hash, fullname, email, cb) {
  const query = `INSERT INTO alunos (username, password_hash, fullname, email)
                 VALUES (?, ?, ?, ?)`;
  db.run(query, [username, password_hash, fullname, email], cb);
}

function getAlunoByUsername(username, cb) {
  db.get(`SELECT * FROM alunos WHERE username = ?`, [username], cb);
}

module.exports = { insertAluno, getAlunoByUsername };
