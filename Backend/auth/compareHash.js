import bcrypt, { hash } from "bcrypt";

async function compareHash(password, hashPassword) {
  return await bcrypt.compare(password, hashPassword);
}

export default compareHash;
