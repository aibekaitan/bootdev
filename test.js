console.log("Hello")
const timers=1000
const callback = ()=>{
    console.log(`I print after ${timers}`)
}
setTimeout(callback,timers)

function sleep(ms){
    return new Promise((resolve,reject) => setTimeout(()=>{
        let num=Math.random()
        if(num>0.5){
            resolve(`${num}`)
        }
        else{
            reject(`${num}`)
        }}
        ,ms));
}
// sleep(1000).then((message) => {   
//     console.log(`hello ${message}`)
// }).catch((message)=>{console.log(`hello m ${message}`)})
try{const message = await sleep(1000)
    console.log(message)
}catch (e){
    console.error(e)
}

