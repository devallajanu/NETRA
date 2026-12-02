//====================
//clock
//====================
function updateClock() 
{
    const clock = document.getElementById("clock");
    if(clock) {
       clock.textContent = new Date().toLocaleTimeString();

    }
}
updateClock();
setInterval(updateClock, 1000);
//====================
//ROVER DATA
//====================
const rovers= [
    {id:"R-01",zone:"Library",status:"Offline",battery:90,temperature:"25°C",distance: 120},
    {id:"R-02",zone:"Admin Block",status:"Online",battery:15,temperature:"25°C",distance: 80},
    {id:"R-03",zone:"FED",status:"Online",battery:90,temperature:"25°C",distance: 150},
    {id:"R-04",zone:"R&D",status:"Online",battery:90,temperature:"25°C",distance: 200},
    {id:"R-05",zone:"Sports Complex",status:"Online",battery:90,temperature:"25°C",distance: 300},
    {id:"R-06",zone:"Canteen",status:"Online",battery:38,temperature:"25°C",distance: 50},
    {id:"R-07",zone:"Hostel",status:"Online",battery:90,temperature:"25°C",distance: 100},
    {id:"R-08",zone:"Parking Lot",status:"Online",battery:90,temperature:"25°C",distance: 75},
    {id:"R-09",zone:"Auditorium",status:"Online",battery:90,temperature:"25°C",distance: 125},
    {id:"R-10",zone:"Gymnasium",status:"Online",battery:90,temperature:"25°C",distance: 175}
];
function updateDashboard(){



//====================
//change Online Count
//====================
const online =rovers.filter(rover => rover.status === "Online").length;
const onlineCount = document.getElementById("online-count");
onlineCount.textContent = online + "/" + rovers.length;


//====================
//change total Battery
//====================
const TotalBattery = document.getElementById("average-battery");
const totalBattery = rovers.reduce((sum, rover) => sum + rover.battery, 0);
const avgBattery = (totalBattery / rovers.length).toFixed(2);
TotalBattery.textContent = Math.round(avgBattery) + "%";



//====================
//calculate Alert Count
//====================
const AlertCount =rovers.reduce((count, rover) => {
    return count + (rover.battery < 20 ? 1 : 0) + (parseInt(rover.temperature) > 50 ? 1 : 0);
}, 0);
const alertCountElement = document.getElementById("alert-count");
alertCountElement.textContent = AlertCount;


//====================
//change Distance Covered
//====================

const distanceCovered = document.getElementById("distance");
const totalDistance = rovers.reduce((sum, rover) => sum + (rover.distance || 0), 0);
distanceCovered.textContent = totalDistance + " km";
}
updateDashboard();
//====================
//create Selected Rover
//====================
let selectedRover = rovers[0];

//====================
//Render Fleet Data
//====================
function renderFleet(rovers) {
    const fleetBody = document.getElementById("fleet-body");
    fleetBody.innerHTML = "";

    for (let rover of rovers) {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${rover.id}</td>
            <td>${rover.zone}</td>
            <td>${rover.status}</td>
            <td>${rover.battery}%</td>
            <td>${rover.temperature}</td>
            <td>${rover.distance} km</td>
        `;
        fleetBody.appendChild(row);
    }

}
renderFleet(rovers)