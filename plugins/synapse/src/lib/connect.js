const sql = require('mssql');

exports.connect = async ({ appOptions }) => {
  const config = {
    user: appOptions.user,
    password: appOptions.password,
    server: appOptions.host,
    database: appOptions.database,
    port: parseInt(appOptions.port || 1433),
    options: {
      encrypt: appOptions.encrypt === "true" || appOptions.encrypt === true,
      trustServerCertificate: appOptions.trustServerCertificate === "true" || appOptions.trustServerCertificate === true,
    },
    connectionTimeout: 30000,
    requestTimeout: 30000,
  };

  const pool = new sql.ConnectionPool(config);
  
  let attempts = 0;
  const maxAttempts = 5;
  
  while (attempts < maxAttempts) {
    try {
      await pool.connect();
      return pool;
    } catch (err) {
      attempts++;
      console.log(`Connection attempt ${attempts} failed: ${err.message}. Retrying...`);
      if (attempts >= maxAttempts) throw err;
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
};
