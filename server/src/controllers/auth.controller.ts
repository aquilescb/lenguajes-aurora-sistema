import { Request, Response } from "express";
import { pool } from "../config/database";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/jwt";

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const [rows]: any = await pool.query(
      "SELECT * FROM usuario WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      // Mensaje genérico: no revela si el email existe
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const user = rows[0];

    // Comparar password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    // Verificar que el usuario esté activo
    if (!user.activo) {
      return res.status(403).json({ message: "Usuario inactivo. Contacte a un administrador." });
    }

    // Generar token
    const token = jwt.sign(
      { id: user.id, rol: user.rol_id },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error en login" });
  }
};