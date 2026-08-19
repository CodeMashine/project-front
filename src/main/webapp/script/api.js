"use strict"

export  async function loadPlayers(settings) {
    let response = await fetch(`rest/players?pageNumber=${settings.currentPage}&pageSize=${settings.userPerPage}`);
    if (response.ok) {
        let json = await response.json();
        console.log(json);
        return json;
    } else {
        console.log("download fail");
    }
}

export async function getPlayersAmount(){
    let response = await fetch("rest/players/count");
    if(response.ok){
        let result = await response.json();
        return result;
    }
}

