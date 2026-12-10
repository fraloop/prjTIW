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

    const username = req.body.username;
    pool.query("SELECT FROM users WHERE username = ? ", 
    [username]
    );



## HTTP Param:
all the "GET" methods usually take params from the URL, so the request'll send it via req.params. the next field'll be the name of the parameter in the URL like : localhost:8080/api/list/me?id=ciao&name=ciaociao. 

And so the POST methods will use the body of the request instead.
[
    name : "fraloop",
    age: 22,
] 
this filed will be aviable using req.body."paramname"
    example:
        - req.body.name || req.body.age