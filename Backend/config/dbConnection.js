const sql = require('mssql');

const dbConfig = {
    user: "sa",
    password: "pass123",
    server: "Yara",
    database: "clubSystem",
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
}


async function connectDB() {
    try {
        await sql.connect(dbConfig);
        console.log("SQL Server Connected");
    } catch (err) {
        console.error("Error connecting to SQL Server:", err);
    }
}

module.exports = { sql, connectDB };
