import jwt from "jsonwebtoken"

function verifyToken(req,res,next){
    const token = req.cookies.token;
    if(!token){
        res.status(404).json({message:"Token Not Found"});
        return;
    }
    const data = jwt.verify(token,process.env.JWT_SECRET);
    if(!data){
        res.status(401).json({message:"Unauthorized Acess"})
        return;
    }
    req.id = data.id;
    req.email = data.email;
    req.role = data.role;
    next();
}

export default verifyToken;