//read content from file
const fs = require('fs');

fs.readFile('mahima.txt','utf8',(err,data) => {
    if (err){
        return err;
    }
    console.log(data);
} )

//append to a file
fs.appendFile('mahima.txt','Mahima shifted to Bangalore. ', (err)=>{
    if (err) throw err;
    console.log("data appended successfully");

})



