// Core Library v1.0
function greet(name) { return "Hello, " + name + "!"; }
module.exports = { greet };
function farewell(name) { return "Goodbye, " + name + "!"; }
module.exports = { greet: greet, farewell: farewell };
