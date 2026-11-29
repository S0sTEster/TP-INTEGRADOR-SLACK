import mysql from 'mysql2/promise'
import ENVIRONMENT from './environment.config.js'


export const pool = mysql.createPool({
    host: ENVIRONMENT.MYSQL_DB_HOST,
    user: ENVIRONMENT.MYSQL_DB_USER,
    password: ENVIRONMENT.MYSQL_DB_PASSWORD,
    database: ENVIRONMENT.MYSQL_DB_NAME,
    port: ENVIRONMENT.MYSQL_DB_PORT,
    connectionLimit: 3,
    waitForConnections: true,
    queueLimit: 0
})

export async function testMysqlConnection (){
    try{
        await pool.query('SELECT 1')

        console.log('MYSQL conectado correctamente')
        return 
    }
    catch (error){
        console.error('ERROR en la conexion con MYSQL ', error)
        return 
    }
}
