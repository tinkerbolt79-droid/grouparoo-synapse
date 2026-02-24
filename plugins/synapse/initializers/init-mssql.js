const { Initializer } = require("actionhero");
const { api } = require("actionhero");
const sql = require('mssql');

exports.MssqlInitializer = class MssqlInitializer extends Initializer {
  constructor() {
    super();
    this.name = "mssql-initializer";
    this.loadPriority = 1000;
    this.startPriority = 1000;
  }

  async initialize() {
    // Define configuration (preferably from env variables)
    const config = {
      user: process.env.MSSQL_USER || 'sa',
      password: process.env.MSSQL_PASSWORD || 'Password123!',
      server: process.env.MSSQL_HOST || 'localhost',
      port: 1433,
      database: process.env.MSSQL_DB || 'master',
      options: {
        encrypt: false,
        trustServerCertificate: false
      }
    };

    console.log(`Connecting to MSSQL at ${config}...`);

    try {
      const pool = new sql.ConnectionPool(config);
      await pool.connect();
      api.mssql = pool;

      console.log("MSSQL Connected");
      const request = pool.request();
      
      // Create table
      await request.query(`
        IF OBJECT_ID('users', 'U') IS NULL
        CREATE TABLE users (
          user_id INT PRIMARY KEY,
          name NVARCHAR(100),
          email NVARCHAR(100)
        )
      `);
      
      // Insert data
      await request.query(`
        TRUNCATE TABLE users;
        INSERT INTO users (user_id, name, email) VALUES 
        (1, 'Alice', 'alice@example.com'),
        (2, 'Bob', 'bob@example.com');
      `);
      
      console.log("MSSQL initialized with users table.");
    } catch (err) {
      console.log(`Error initializing MSSQL: ${err}`);
      throw err; // Let Grouparoo handle failure
    }

  }

  async stop() {
    if (api.mssql) {
      await api.mssql.close();
      console.log("MSSQL connection closed.");
    }
  }
}