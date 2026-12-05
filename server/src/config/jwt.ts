import dotenv from "dotenv";

dotenv.config();

// El secreto es obligatorio: sin él cualquiera podría firmar tokens válidos.
const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 16) {
  throw new Error(
    "Falta JWT_SECRET en server/.env (mínimo 16 caracteres). Ver .env.example"
  );
}

export const JWT_SECRET: string = secret;
