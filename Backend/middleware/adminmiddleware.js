const jwt = require("jsonwebtoken");
const Admin = require("../model/adminmodel");


// Admin + Superadmin access
const adminProtect = async (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;


        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success:false,
                message:"No token"
            });
        }


        const token = authHeader.split(" ")[1];


        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        console.log(decoded);


        const admin = await Admin.findById(decoded.id)
            .select("-password");


        if (!admin) {
            return res.status(401).json({
                success:false,
                message:"Admin not found"
            });
        }


        req.admin = admin;

        return next();


    } catch(error) {

        return res.status(401).json({
            success:false,
            message:"Not authorized"
        });

    }

};



// Only Superadmin access
const superAdminOnly = (req,res,next)=>{


    if(!req.admin){

        return res.status(401).json({
            success:false,
            message:"Unauthorized"
        });

    }


    if(req.admin.role !== "superadmin"){

        return res.status(403).json({
            success:false,
            message:"Superadmin access required"
        });

    }


    next();

};


module.exports = {
    adminProtect,
    superAdminOnly
};