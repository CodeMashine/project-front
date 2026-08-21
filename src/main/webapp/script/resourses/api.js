export async function loadPlayers(settings) {
    let response = await fetch(`rest/players?pageNumber=${settings.currentPage}&pageSize=${settings.userPerPage}`);
    if (response.ok) {
        let json = await response.json();
        console.log(json);
        return json;
    } else {
        console.log("download fail");
    }
}

export async function getPlayersAmount() {
    let response = await fetch("rest/players/count");
    if (response.ok) {
        let result = await response.json();
        return result;
    }
}

export async function deletePlayer(id) {
    let response = await fetch(`rest/players/${id}`, {
        method: 'DELETE'
    });
    if (response.ok) {
        let result = await response.json();
        return result;
    }
}

export async function updatePlayer(player) {
    let id = player.id ;
    let response = await fetch(`rest/players/${id}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body:JSON.stringify(player)
    });
    if (response.ok) {
        await response.json();
        console.log(`player ${id} updated`);
        return true;
    }else{
        return false ;
    }
}

export async function createPlayer(player){
    let response = await fetch("/rpg_war_exploded/rest/players", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body:JSON.stringify(player)
    });
    if (response.ok) {
        await response.json();
        console.log(`player ${player.name} created`);
        return true;
    }else{
        return false ;
    }
}
