const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser,
    adminLogin,
    getPendingUsers,
    getAllUsers,
    getAllAdmins,
    approveUser,
    rejectUser,
    approveAdmin,
    rejectAdmin,
    getPendingAdmins
} = require("../controller/logincontroller");


const protect = require("../middleware/loginmiddleware");

const {
    adminProtect,
    superAdminOnly
} = require("../middleware/adminmiddleware");



// =======================
// User Registration
// =======================

router.post(
    "/register",
    registerUser
);



// =======================
// Normal User Login
// =======================

router.post(
    "/login",
    loginUser
);



// =======================
// Admin / Superadmin Login
// =======================

router.post(
    "/admin/login",
    adminLogin
);




// =======================
// Admin Dashboard Routes
// Admin + Superadmin Access
// =======================


// Get All Users
router.get(
    "/admin/all-users",
    adminProtect,
    getAllUsers
);
router.get(
    "/admin/all-admins",
    adminProtect,
    superAdminOnly,
    getAllAdmins
);

// Get Pending Users
router.get(
    "/admin/pending-users",
    adminProtect,
    getPendingUsers
);



// Approve User
// Admin + Superadmin
router.put(
    "/admin/approve-user/:id",
    adminProtect,
    approveUser
);



// Reject User
// Admin + Superadmin
router.put(
    "/admin/reject-user/:id",
    adminProtect,
    rejectUser
);






// =======================
// Superadmin Only Routes
// =======================



// Create Admin / Superadmin
router.post(
    "/admin/create-admin",
    adminProtect,
    superAdminOnly,
    registerUser
);



// Get Pending Admins
router.get(
    "/admin/pending-admins",
    adminProtect,
    superAdminOnly,
    getPendingAdmins
);



// Approve Admin
router.put(
    "/admin/approve-admin/:id",
    adminProtect,
    superAdminOnly,
    approveAdmin
);



// Reject Admin
router.put(
    "/admin/reject-admin/:id",
    adminProtect,
    superAdminOnly,
    rejectAdmin
);






// =======================
// User Profile
// =======================

router.get(
    "/profile",
    protect,
    (req,res)=>{

        res.status(200).json(req.user);

    }
);


module.exports = router;