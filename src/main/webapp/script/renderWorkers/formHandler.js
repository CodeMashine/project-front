import * as playerApi from "../resourses/api.js";
import {renderUserAmount} from "./renderUserAmount.js";
import {renderTable} from "./renderTable/renderTable.js";
import {renderPageLine} from "./renderPageLine.js";

export function formHandler() {
    let formBtn = document.querySelector(".create-user-block-btn");
    let form = document.querySelector(".create-user-form");

    formBtn.addEventListener("click", async (e) => {
        e.preventDefault();
        let formData = new FormData(form);
        let player = Object.fromEntries(formData.entries())
        let timestamp = new Date(player.birthday).getTime()
        player.birthday = timestamp + "";
        let  result =  await playerApi.createPlayer(player);
        if(result){
            form.reset();
            renderUserAmount();
            renderTable();
            renderPageLine();
        }
    })
}