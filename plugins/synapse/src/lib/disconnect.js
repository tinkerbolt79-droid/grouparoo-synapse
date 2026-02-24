exports.disconnect = async ({ connection }) => {
  await connection.close();
};
