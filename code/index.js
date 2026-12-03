const pool = require('./utils/db.js');



async function testConnection() {
    try {
        await pool.query(`
           drop table mango
        `);

    } catch (err) {
        console.error('ERRORE:', err);
    } finally {
        await pool.end();
        console.log('- Pool chiuso');
    }
}

testConnection();