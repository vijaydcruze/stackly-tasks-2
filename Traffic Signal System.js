let signalColor = prompt("Enter Traffic Signal Color (Red, Yellow, Green):");

// Convert input to lowercase to handle mixed casing gracefully
switch (signalColor ? signalColor.toLowerCase() : "") {
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Ready");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Invalid Signal");
}