const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");
const readline = require("readline");

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "", // <-- your MySQL password
  database: "kiro", // <-- your database name
};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ask = (question) => new Promise((resolve) => rl.question(question, resolve));

async function resetPassword() {
  try {
    console.log("💡 Password Reset Utility\n");

    const email = await ask("Enter your email: ");
    const newPassword = await ask("Enter your new password: ");

    if (!email || !newPassword) {
      console.log("❌ Email and password are required!");
      rl.close();
      return;
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    const connection = await mysql.createConnection(dbConfig);

    const [result] = await connection.execute(
      "UPDATE users SET password = ? WHERE email = ?",
      [hashed, email]
    );

    if (result.affectedRows === 0) {
      console.log(`❌ No user found with email: ${email}`);
    } else {
      console.log(`✅ Password updated successfully for ${email}!`);
    }

    await connection.end();
    rl.close();
  } catch (err) {
    console.error("❌ Error:", err.message);
    rl.close();
  }
}

resetPassword();
