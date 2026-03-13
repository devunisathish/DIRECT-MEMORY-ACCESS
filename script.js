let cpuOps = 0;
let cpuOpsDMA = 0;
let dataSize = 10; // simulate 10 bytes

function startSimulation(){

cpuOps = 0;
cpuOpsDMA = 0;

document.getElementById("status").innerText =
"Simulation started: transferring 10 bytes from Disk";

let i = 0;

let interval = setInterval(function(){

if(i >= dataSize){

clearInterval(interval);

cpuOpsDMA = 2;

document.getElementById("cpuOpsDMA").innerText = cpuOpsDMA;

document.getElementById("status").innerText =
"Transfer Complete! DMA used only 2 CPU operations.";

return;
}

cpuOps += 2;

document.getElementById("cpuOps").innerText = cpuOps;

document.getElementById("cpu1").style.background = "#ff6666";

setTimeout(()=>{
document.getElementById("cpu1").style.background = "#ffcccc";
},300);

i++;

},700);

}