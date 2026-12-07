const pool = require('./config/db.js');
const express = require('express');
const app = express();

async function dbInit() {
    try {
        await pool.query(`
           create table if not exists users(
             id int auto_increment primary key ,
             nickname varchar(100) not null,
             email varchar(100) unique not null,
             passwordHash varchar(255) not null
           );`
        );
        await pool.query(`
           create table if not exists expense_groups(
            id int auto_increment primary key ,
            name varchar(100) not null,
            created_by_id int not null,
            foreign key(created_by_id) references users(id) on delete cascade
            );`
         );


         await pool.query(`
           create table if not exists members_group (
            id int auto_increment primary key ,
            user_id int not NULL,
            group_id int not NULL,
            role varchar(30) not null,

            foreign key(user_id) references users(id),
            foreign key(group_id) references expense_groups(id),

            unique(user_id, group_id) )`
        );
        await pool.query(`
            CREATE TABLE IF NOT EXISTS expenses (
            id INT AUTO_INCREMENT PRIMARY KEY,
            group_id INT NOT NULL,
            user_id INT NOT NULL,
            description VARCHAR(255) NOT NULL,
            amount DECIMAL(10, 2) NOT NULL CHECK (amount >= 0),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (group_id) REFERENCES expense_groups(id) ON DELETE CASCADE,
            FOREIGN KEY (user_id) REFERENCES users(id) )`
        );


        //table for all the items that create an expense, ../../draws/expenseDiagram is a good rapresentation of the suituation 
    await pool.query(`
            CREATE TABLE IF NOT EXISTS expense_items (
            id INT AUTO_INCREMENT PRIMARY KEY,
            expense_id INT NOT NULL,
            user_payer_id INT NOT NULL,
            description VARCHAR(255) NOT NULL,
            amount DECIMAL(10, 2) NOT NULL CHECK (amount >= 0),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (expense_id) REFERENCES expenses(id) ON DELETE CASCADE ,
            FOREIGN KEY (user_payer_id) REFERENCES users(id))`
            
        );

    } catch (err) {
        console.error('ERROR:', err);
    } finally {
        await pool.end();
    }
}


dbInit();
