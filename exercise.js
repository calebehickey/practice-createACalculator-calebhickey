function absValue(n){Math.abs(n)
    return console.log(Math.abs(n))
};

function powerCalc(x,y){Math.pow(x,y)
    return console.log(Math.pow(x,y))
};

function squareRoot(n){Math.sqrt(n)
    return console.log(Math.sqrt(n))
};

function minMaxFinder(...numbers){
    Math.min(...numbers)
    Math.max(...numbers)
    return console.log(Math.min(...numbers), "&", Math.max(...numbers))
};

function rngMachine(){
    Math.round(Math.random() *10)
    return console.log(Math.round(Math.random() *10))
};

function rounder(n){
    n.toFixed(2)
    return console.log(n.toFixed(2))
};

absValue(-45.67);
powerCalc(5,3);
squareRoot(144);
minMaxFinder(3,78,-12,0.5,27)
rngMachine();
rounder(23.67891);