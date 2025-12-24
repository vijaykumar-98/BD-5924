let firstArr=[{
    id:1,
    userName:"test1",
    firstName:"test2",
    lastName:"test3"
},
{
    id:1,
    userName:"test4",
    firstName:"test5",
    lastName:"test6"
},{
    id:1,
    userName:"test7",
    firstName:"test8",
    lastName:"test9"
},{
    id:2,
    userName:"test10",
    firstName:"test11",
    lastName:"test12"
}]

let newArray = {};

firstArr.forEach((item)=> {

    // if(newArray[item.id]){
    //    newArray[item.id].push(item)
    // }

    if( newArray[item.id]?.length){
        newArray[item.id].push(item)
    }
    else {
        newArray[item.id]=[]
    newArray[item.id].push(item)
    }
})

console.log(newArray);

