const User = require("../model/loginmodel");
const Admin = require("../model/adminmodel");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");


// Register User / Admin / Superadmin
const registerUser = async (req, res) => {
    try {

        const { name, email, password, role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all fields"
            });
        }

        const userExists = await User.findOne({ email });
        const adminExists = await Admin.findOne({ email });

        if (userExists || adminExists) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);


        // Create Superadmin
        if (role === "superadmin") {

            const superAdminExists = await Admin.findOne({
                role: "superadmin"
            });

            if (superAdminExists) {
                return res.status(403).json({
                    success: false,
                    message: "Superadmin already exists"
                });
            }


            const admin = await Admin.create({
                name,
                email,
                password: hashedPassword,
                role: "superadmin",
                status: "approved"
            });


            return res.status(201).json({
                success: true,
                message: "Superadmin created successfully",
                admin: {
                    id: admin._id,
                    name: admin.name,
                    email: admin.email,
                    role: admin.role,
                    status: admin.status
                },
                token: generateToken(admin)
            });
        }



        // Create Admin
        if (role === "admin") {

            const admin = await Admin.create({
                name,
                email,
                password: hashedPassword,
                role: "admin",
                status: "pending"
            });


            return res.status(201).json({
                success: true,
                message: "Admin registered. Waiting for superadmin approval",
                admin: {
                    id: admin._id,
                    name: admin.name,
                    email: admin.email,
                    role: admin.role,
                    status: admin.status
                }
            });
        }



        // Create User
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            status: "pending"
        });


        return res.status(201).json({
            success: true,
            message: "Registration successful. Waiting for admin approval",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                status: user.status
            }
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};



// User Login
const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;


        const user = await User.findOne({ email });


        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid Email or Password"
            });
        }


        const match = await bcrypt.compare(
            password,
            user.password
        );


        if (!match) {
            return res.status(401).json({
                success: false,
                message: "Invalid Email or Password"
            });
        }


        if (user.status !== "approved") {
            return res.status(403).json({
                success: false,
                message: "Account waiting for admin approval"
            });
        }


        res.json({
            success: true,
            message: "Login Successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                status: user.status
            },
            token: generateToken(user)
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
// Admin / Superadmin Login
const adminLogin = async (req, res) => {

    try {

        const { email, password } = req.body;

        const admin = await Admin.findOne({ email });


        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Admin not found"
            });
        }


        const match = await bcrypt.compare(
            password,
            admin.password
        );


        if (!match) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            });
        }


        if (admin.status !== "approved") {
            return res.status(403).json({
                success: false,
                message: "Waiting for superadmin approval"
            });
        }


        res.json({
            success: true,
            message: `${admin.role} Login Successful`,
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: admin.role,
                status: admin.status
            },
            token: generateToken(admin)
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Users
const getAllUsers = async (req, res) => {

    try {

        const users = await User.find()
            .select("-password");


        res.json({
            success: true,
            users
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
const getAllAdmins = async (req, res) => {
    try {
        const admins = await Admin.find({
            role: "admin"
        })
            .select("-password");
        res.json({
            success: true,
            admins
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// Get Pending Users
const getPendingUsers = async (req, res) => {

    try {

        const users = await User.find({
            status: "pending"
        }).select("-password");


        res.json({
            success: true,
            users
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};



// Approve User
const approveUser = async (req, res) => {

    try {

        const user = await User.findById(req.params.id);


        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }


        user.status = "approved";

        await user.save();


        res.json({
            success: true,
            message: "User approved successfully"
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};



// Reject User
const rejectUser = async (req, res) => {

    try {

        const user = await User.findById(req.params.id);


        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }


        user.status = "rejected";

        await user.save();


        res.json({
            success: true,
            message: "User rejected successfully"
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
// Get Pending Admins
const getPendingAdmins = async (req, res) => {

    try {

        const admins = await Admin.find({
            role: "admin",
            status: "pending"
        }).select("-password");


        res.json({
            success: true,
            admins
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};



// Approve Admin
const approveAdmin = async (req, res) => {

    try {

        const admin = await Admin.findById(req.params.id);
        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }
        admin.status = "approved";
        await admin.save();
        res.json({
            success: true,
            message: "Admin approved successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// Reject Admin
const rejectAdmin = async (req, res) => {
    try {
        const admin = await Admin.findById(req.params.id);
        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }
        admin.status = "rejected";
        await admin.save();
        res.json({
            success: true,
            message: "Admin rejected successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// Export
module.exports = {

    registerUser,
    loginUser,
    adminLogin,

    getAllUsers,
    getAllAdmins,
    getPendingUsers,

    approveUser,
    rejectUser,

    getPendingAdmins,
    approveAdmin,
    rejectAdmin

};