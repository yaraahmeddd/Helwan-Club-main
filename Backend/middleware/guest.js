// guest

// const connection = require("../db/dbConnection");
// const util = require("util");

// const guest = async (req, res, next) => {
//     try {
//         const query = util.promisify(connection.query).bind(connection);
//         const token = req.headers.authorization?.substring(7) || req.headers.token;
        
//         if (!token) {
//             return res.status(401).json({ message: "No token provided" });
//         }

//         const users = await query(
//             "SELECT id, email, name, role, status FROM users WHERE token = ? AND role = 4", 
//             [token]
//         );
        
//         if (users.length === 0) {
//             return res.status(401).json({ message: "Unauthorized: Guest access required" });
//         }

//         const user = users[0];

//         if (user.status !== 1) {
//             return res.status(403).json({ message: "Forbidden: Guest account is not active" });
//         }

//         const guestData = await query(
//             "SELECT valid_from, valid_until, max_visits, visit_count FROM guests WHERE user_id = ?",
//             [user.id]
//         );

//         if (guestData.length === 0) {
//             return res.status(403).json({ message: "Forbidden: Guest information not found" });
//         }

//         const guestInfo = guestData[0];
//         const now = new Date();
//         const validFrom = new Date(guestInfo.valid_from);
//         const validUntil = new Date(guestInfo.valid_until);

//         if (now < validFrom || now > validUntil) {
//             return res.status(403).json({ message: "Forbidden: Guest pass is expired or not yet valid" });
//         }

//         if (guestInfo.max_visits && guestInfo.visit_count >= guestInfo.max_visits) {
//             return res.status(403).json({ message: "Forbidden: Maximum visits exceeded" });
//         }

//         req.user_id = user.id;
//         req.guest_id = user.id;
//         req.user = user;

//         const ip_address = req.ip || req.connection.remoteAddress;
//         const user_agent = req.headers['user-agent'] || '';
        
//         await query(`
//             INSERT INTO website_access_logs (user_id, action_type, endpoint, method, ip_address, user_agent, status, created_at)
//             VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
//         `, [user.id, 3, req.originalUrl, req.method, ip_address, user_agent, 1]);

//         next();
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Server error", error: err.message });
//     }
// };

// module.exports = guest;
