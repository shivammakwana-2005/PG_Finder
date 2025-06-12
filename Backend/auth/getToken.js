import jwt from "jsonwebtoken";

function getToken(data, role) {
  const { id, email } = data;
  return jwt.sign({ id, email, role }, process.env.JWT_SECRET, {
    expiresIn: 24 * 60 * 60 * 1000,
  });
}

export default getToken;
