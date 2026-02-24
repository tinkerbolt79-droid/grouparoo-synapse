exports.test = async ({ connection }) => {
  try {
    await connection.request().query('SELECT 1');
    return { success: true, message: "Connected" };
  } catch (error) {
    return { success: false, message: error.message };
  }
};
