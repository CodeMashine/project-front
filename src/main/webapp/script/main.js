"use strict"

import * as htmlBuilder from "./htmlBuilder.js";

document.addEventListener("DOMContentLoaded", () => {
    htmlBuilder.constructUserPerPageBlock();
    htmlBuilder.fillTable();
    htmlBuilder.fillFooter();
    // loadPlayers(settings);
});


