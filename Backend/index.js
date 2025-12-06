const express = require('express');
const app = express();
const multer = require('multer');
const path = require('path');

const PORT = process.env.PORT || 4000;
const HOST = process.env.HOST || 'localhost';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('upload'));

const cors = require('cors');
app.use(cors());

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'upload/profiles/')
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.fieldname + path.extname(file.originalname))
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb('Only images are allowed (jpeg, jpg, png, gif)');
    }
  }
});

const { connectDB } = require('./config/dbConnection');
const authRoutes = require('./routes/authRoutes');
const registrationRoutes = require('./routes/registrationRoutes');
const registrationFormRoutes = require('./routes/registrationFormRoutes');
const memberTypeRoutes = require('./routes/memberTypeRoutes');
const memberRoutes = require('./routes/memberRoutes');
const universityRoutes = require('./routes/universityRoutes');
const facultyRoutes = require('./routes/facultyRoutes');
const adminRoutes = require('./routes/adminRoutes');

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/registration", registrationRoutes);
app.use("/api/registration-form", registrationFormRoutes);
app.use("/api/member-types", memberTypeRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/universities", universityRoutes);
app.use("/api/faculties", facultyRoutes);
app.use("/api/admin", adminRoutes);

// const auth = require('./routes/auth');
// const memberManagement = require('./routes/memberManagement');
// const memberActions = require('./routes/memberActions');
// const sportsManagement = require('./routes/sportsManagement');
// const guestManagement = require('./routes/guestManagement');

// app.use("/auth", auth);
// app.use("/member", upload.fields([
//   { name: 'photo', maxCount: 1 },
//   { name: 'national_id_front', maxCount: 1 },
//   { name: 'national_id_back', maxCount: 1 }
// ]), memberActions);
// app.use("/members", upload.fields([
//   { name: 'photo', maxCount: 1 },
//   { name: 'national_id_front', maxCount: 1 },
//   { name: 'national_id_back', maxCount: 1 }
// ]), memberManagement);
// app.use("/admin/memberManagement", upload.fields([
//   { name: 'photo', maxCount: 1 },
//   { name: 'national_id_front', maxCount: 1 },
//   { name: 'national_id_back', maxCount: 1 }
// ]), memberManagement);
// app.use("/admin/sports", sportsManagement);
// app.use("/admin/guests", guestManagement);

app.use((err, req, res, next) => {
    console.error('Error:', err);
    
    if (err.status === 400) {
        return res.status(400).json({ 
            message: err.message,
            errors: err.errors 
        });
    }
    
    if (err.status === 401 || err.status === 403) {
        return res.status(err.status).json({ 
            message: err.message 
        });
    }
    
    if (err.status === 404) {
        return res.status(404).json({ 
            message: err.message 
        });
    }
    
    res.status(500).json({ 
        message: 'Server error',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
    });
});

app.use((req, res) => {
    res.status(404).json({ 
        message: 'Route not found',
        path: req.originalUrl,
        method: req.method
    });
});

app.listen(PORT, HOST, () => {
    console.log(`✅ SERVER IS RUNNING on http://${HOST}:${PORT}`);
});
