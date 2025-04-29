function verifyRole(requiredRole){
    return (req,res,next)=>{
        if(!req.role){
            res.status(404).json({message:"User Not Found"});
            return;
        }
        if(req.role === requiredRole){
            next();
        }
        else{
            res.status(401).json({message:"You Don't Have Authorized Acess"})
            return;
        }
    }
}
export default verifyRole;