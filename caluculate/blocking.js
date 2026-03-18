const crypto = require('crypto');

console.log("start of the program");

const a =100;
const b = 200;

//no call back for sync function, it will block the event loop until the key is generated
crypto.pbkdf2Sync('password', 'salt', 1000000, 50, 'sha512');
console.log("first key generated");

// setTimout will be executed after the current call stack is empty, it will not block the event loop until the key is generated
setTimeout(() => {
    console.log("call me right now !!!!");
}, 0);

//call back for async function, it will not block the event loop until the key is generated
crypto.pbkdf2('password', 'salt', 100000, 50, 'sha512', (err, derivedKey) => {
    console.log("second key generated");
});
//call back for async function, it will not block the event loop until the key is generated
function multipy(a, b) {
    result = a * b
    return result
}
multipy(a, b);
 console.log("multipy function called",result);
