"use strict"

import * as htmlBuilder from "./renderWorkers/htmlBuilder.js";

document.addEventListener("DOMContentLoaded", () => {
    htmlBuilder.renderUserAmount();
    htmlBuilder.renderTable ();
    htmlBuilder.renderFooter();
    // loadPlayers(settings);
});


