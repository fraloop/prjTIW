# Notes & Tips
this file will among all the notes & tips usefull(4 me)

## sql:
**pool.execute** & **pool.query** can run sql queries, the difference between the two is about how they reach the db.
- .query(): all of the code inside the "()" will be sended to the db as query(parsed and sended), even if we call two same consequential query
- .execute(): it can collect sql statemets in the connection cache, so for the same statement it wont parse all the quey again, it'll use the cached ones instead.

to avoid the SQL injection we have to avoid the use string parameters in queries:

**vulnerable**:

    pool.query("SELECT FROM users WHERE username = '${username}' ");
        #if username = "OR 1=1" all the query will return "true"...

**correct use**:

    const username = req.module.username;
    pool.query("SELECT FROM users WHERE username = ? ", 
    [username]
    );
