const socket = io();

// for creating map
const map = L.map("map").setView([0,0],15);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© Harshit.H'
}).addTo(map);

const markers = {};

if(navigator.geolocation){
    navigator.geolocation.watchPosition((position) => {
        const{latitude , longitude} = position.coords;
        socket.emit("send-location",{latitude,longitude});

    },
    (error)=>{
        console.error(error);
    },
    {
        enableHighAccuracy:true,
        timeout:5000,
        maximumAge:0

    }
);
}


// exact location 
socket.on("receive-location",(data)=>{
    const{id,latitude,longitude} = data;
    map.setView([latitude,longitude]);

    if(markers[id]){
        markers[id].setLatLng([latitude,longitude]);
    }
    else{
        markers[id] = L.marker([latitude,longitude]).addTo(map);

    }
    

});

// Real Time marker will gonna remove
socket.on("user-disconnected",(id) => {
    if(markers[id]){
        map.removeLayer(markers[id]);
        delete markers[id];
    }
});
