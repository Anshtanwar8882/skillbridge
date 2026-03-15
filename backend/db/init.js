// db/init.js — re-exports initDB from database.js for backward compat
const { initDB } = require('./database');
module.exports = { initDB };
