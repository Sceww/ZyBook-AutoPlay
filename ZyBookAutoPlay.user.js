// ==UserScript==
// @name         ZyBook AutoPlay
// @namespace    http://tampermonkey.net/
// @version      1
// @description  Auto plays boring animations for you.
// @author       Dylan (SCEWW)
// @match        https://learn.zybooks.com/zybook/*
// @source       https://github.com/Sceww/ZyBook-AutoPlay
// @run-at       document-idle
// ==/UserScript==

(function() {
    // helper functions...
    const normalize = (str) => {
        return str.replace(/\s+/g, ' ').trim();
    }

    const mainContent = document.getElementById("main-content");
    if (!mainContent) {
        console.log("main-content not found!");
        return;
    }

    const callback = (mutationList, observer) => {
        for (const mutation of mutationList) {
            if (mutation.type == "attributes" && mutation.attributeName && normalize(mainContent.className) === "route-container zybook-chapter-section-page no-margin-left") {
                var playButtons = document.getElementsByClassName("zb-button primary raised start-button start-graphic"); // starts animation (itself)
                var contButtons = document.getElementsByClassName("play-button bounce"); // resumes (parent)
                var x2Buttons = document.getElementsByClassName("zb-checkbox-input"); // speeds up animation (toggleable button)

                // first! we want to click playButtons...
                for (const b of playButtons) {
                    b.click();
                }
                // second! we want to click the parent of our resume buttons
                for (const c of contButtons) {
                    c.parentNode.click()
                }
                // last! we want to speed up our animations!
                for (const x of x2Buttons) {
                    const psuedo = window.getComputedStyle(x, "::after");
                    if (psuedo.getPropertyValue("opacity") == 0) {
                        x.click();
                    }
                }
            } // essentially while (loaded) {};
        }
    } // callback

    const config = {attributes: true};
    const observer = new MutationObserver(callback);

    observer.observe(mainContent, config);
})();
