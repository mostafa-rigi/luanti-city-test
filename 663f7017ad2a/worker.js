/*
 * Pthread worker shell from paradust7/luanti-wasm, MIT License,
 * Copyright (c) 2022 paradust7. Mirrored same-origin; modified only to
 * take the mirrored luanti.js/luanti.wasm URLs from placeholders the
 * host page fills in before creating the worker blob URL.
 */
var Module = typeof Module != "undefined" ? Module : {};

function workerPrint(text) {
    console.log(text);
    try {
        postMessage({ luantiLog: `${text}` });
    } catch (e) {
        // The line still reached the javascript console.
    }
}

Module['print'] = workerPrint;
Module['printErr'] = workerPrint;

(function() {
    var wasm = 'luanti.wasm';
    Module['locateFile'] = function(path) {
        return path === 'luanti.wasm' ? wasm : path;
    };
    importScripts('luanti.js');
})();
