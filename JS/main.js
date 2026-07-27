let singers = [
    {
        name: "The Weeknd",
        dob: "2/16/1990",
        songs: "Blinding Lights, Starboy"
    },

    {
        name: "PARTYNEXTDOOR",
        dob: "7/3/1993",
        songs: "Break From Toronto, Come and See Me"
    },

    {
        name: "Bryson Tiller",
        dob: "1/2/1993",
        songs: "Don't, Exchange"
    },

    {
        name: "Drake",
        dob: "10/24/1986",
        songs: "God's Plan, One Dance"
    }
];

let table = document.querySelector("#tblSingers");

for (let singer of singers) {

    table.innerHTML += `
    <tr>
        <td>${singer.name}</td>
        <td>${singer.dob}</td>
        <td>${singer.songs}</td>
    </tr>
    `;

}