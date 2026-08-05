function isPrime(num){
    if(num <= 1){
        return false;
    }
    let arr = []
    for(let i=2; i <= Math.round(Math.sqrt(num)); i++){
        if(num % i == 0){
            arr.push(i);
        }
    }
    return arr.length != 0 ? false : true;
}

module.exports = {
    isPrime
}