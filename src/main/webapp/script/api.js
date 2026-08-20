"use strict"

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


// export async function updatePlayer(player) {
//     try {
//         // 1. Используем player.id вместо id
//         let response = await fetch(`rest/players/${player.id}`, {
//             method: 'POST', // Можно использовать POST или PUT в зависимости от вашего Java контроллера
//             headers: {
//                 'Content-Type': 'application/json' // Обязательно для передачи JSON в Spring
//             },
//             // 2. Превращаем объект игрока в JSON-строку и передаем в теле запроса
//             body: JSON.stringify(player)
//         });
//
//         if (response.ok) {
//             let result = await response.json();
//             return result; // Возвращаем обновленного игрока от сервера
//         } else {
//             console.error("Не удалось обновить игрока. Статус:", response.status);
//             return null;
//         }
//     } catch (error) {
//         console.error("Ошибка при отправке POST-запроса на обновление:", error);
//         return null;
//     }
// }

