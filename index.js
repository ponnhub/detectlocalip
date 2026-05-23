'use strict';

const { networkInterfaces } = require('os');
const notifier_tokens_botdev = '0b3ypfpKzdL5RWzr0w5Ae7bX1zAGiAN96wN36U4LY1M' //'pifN6ZpAyNDVWXIsz6hq616OFA7mC6fT2Txewjvd1mY' // 'GBFlaxHuiUP5ZVa4RZvvbpbFsBB9vPbKqJgIFcHSvF6' // 
const notifySystemAdmin = require('line-notify-nodejs')(notifier_tokens_botdev);
const nets = networkInterfaces();
const results = Object.create(null); // Or just '{}', an empty object

const checkIPs = () => {

    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            // Skip over non-IPv4 and internal (i.e. 127.0.0.1) addresses
            // 'IPv4' is in Node <= 17, from 18 it's a number 4 or 6
            const familyV4Value = typeof net.family === 'string' ? 'IPv4' : 4
            if (net.family === familyV4Value && !net.internal) {
                if (!results[name]) {
                    results[name] = [];
                }
                if (!results[name].length || (results[name].pop() !== net.address)) {
                    notifySystemAdmin.notify({
                        message: `SKY RASP : IP of ${name} changed to: ${net.address}`
                    }).catch(results[name] = [])
                }
                results[name].push(net.address);
            }
        }
    }
}

checkIPs()
setInterval(checkIPs, 10000);

console.log('====================================');
console.log(JSON.stringify(results));
console.log('====================================');