// const connection = require("../db/dbConnection");
// const util = require("util");
// const jwt = require("jsonwebtoken");

// module.exports = async (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;
    
//     if (!authHeader) {
//       return res.status(401).json({ message: 'No authorization header provided' });
//     }

//     const token = authHeader.split(' ')[1];
//     if (!token) {
//       return res.status(401).json({ message: 'No token provided' });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
//     const userId = decoded.user_id;

//     const query = util.promisify(connection.query).bind(connection);
//     const userCheck = await query('SELECT id, profile_complete, email FROM users WHERE id = ?', [userId]);
    
//     if (userCheck.length === 0) {
//       return res.status(401).json({ message: 'User not found' });
//     }

//     if (userCheck[0].profile_complete === 0) {
//       return res.status(403).json({
//         message: 'Profile completion required to perform this action',
//         required_action: 'complete_profile',
//         phase: 1,
//         next_endpoint: '/members/complete-profile'
//       });
//     }

//     req.user_id = userId;
//     req.email = userCheck[0].email;
//     next();
//   } catch (error) {
//     console.log(error);
//     res.status(401).json({ message: 'Invalid or expired token' });
//   }
// };
