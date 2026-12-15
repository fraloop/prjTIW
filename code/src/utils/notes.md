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

mySQL's queries'll return an array, so in controllers we'll check for result.length === 0 


### Query return
The mySQL queries(with mysql2/promise) will return a bidimentional arrays, first part with rows and the second with metadatas, so to extract datas correctly we'll use const [result] = await db.query(...). This is called as destructuring.
 
 result of **db queries** :  

    [
        [
            { id: 1, name: "Amici" },
            { id: 2, name: "Famiglia" },
            { id: 3, name: "Colleghi" }
        ],
        [
            { name: "id", type: 3 },
            { name: "name", type: 253 }
        ]
    ]

**Using [result]** allows us to get only the raws:

    [
        { id: 1, name: "Amici" },
        { id: 2, name: "Famiglia" },
        { id: 3, name: "Colleghi" }
    ]

Have u ever asked ur self wt is the return of a ìn Insert ? this : 

    {
        affectedRows: 1,
        insertId: 42,
        warningStatus: 0
    }
 After a POST method I usually return the insertId bc i can show the inserted result with findById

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


## JS Logic: 
there're some values called as falsy, which will result false in a truthiness test.
if(falsy) ==> return false
if(!falsy) ==> return true

falsy = [false,0,"",null,undefined]

There're some truty too, the exact opposite of falsy value, they are [(),[],{}]


the return of the model determinate the return of the controller functions:
    if the findById return result --> in GetById we'll return retuls.rows[0]
    if rhe findByID return result.rows --> in GetById we'll return result[0]