import jwt from "jsonwebtoken"

const authMiddleware = async (req,res,next) => {

    if (!req.body) req.body = {};

    const {token} = req.headers;
    if(!token){
        return res.json({success:false,message:"Not Authorized Login Again"})
    }
    try {
        // console.log(req.body);
        const token_decode = jwt.verify(token,process.env.JWT_SECRET); 
        req.body.userId = token_decode.id;
        next();
    } catch (error) {
        console.log(error);
        res.json({success:false,message:{token}})
        res.json({success:false,message:"Error"})
    }

}

export default authMiddleware;