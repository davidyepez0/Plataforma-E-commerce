async function checkRole (roleName) {
    return (req, res, next) => {
        const requiredRole = req.role;

        if (!requiredRole || requiredRole !== roleName) {
            return res.status(403).json({ success: false, message: "Access denied" });
        }

        next();
    };
};

export default checkRole;