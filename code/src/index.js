const pool = require('./config/db.js');
const express = require('express');
const app = express();

async function dbInit() {
    try {
        await pool.query(`
           create table if not exists users(
             id varchar(100) primary key,
             nickname varchar(100) not null,
             email varchar(100) unique not null,
             passwordHash varchar(255) not null
           );`
        );
        await pool.query(`
           create table if not exists expense_groups(
            id varchar(100) primary key,
            name varchar(100)
            );`
         );


         await pool.query(`
           create table if not exists members_group (
            id varchar(100) primary key,
            user_id varchar(100) not NULL,
            group_id varchar(100) not NULL,
            role varchar(30) not null,

            foreign key(user_id) references users(id),
            foreign key(group_id) references expense_groups(id),

            unique(user_id, group_id) )`
    );

    } catch (err) {
        console.error('ERROR:', err);
    } finally {
        await pool.end();
    }
}


dbInit();
