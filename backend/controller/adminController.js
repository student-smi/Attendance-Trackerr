const ADMIN_PASSWORD = "321020"

// POST /api/admin/login  -> admin password check
const adminLogin = async (req, res) => {
    try {
        const { password } = req.body

        if (password !== ADMIN_PASSWORD) {
            return res.status(401).json({
                message: "Incorrect password! Please try again.",
                status: 401
            })
        }

        res.status(200).json({
            message: "Login successful",
            status: 200
        })
    } catch (error) {
        res.status(500).json({
            message: "internal server error " + error,
            status: 500
        })
    }
}

module.exports = adminLogin
