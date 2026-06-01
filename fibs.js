const fibs = (n) => {
    if (n <= 0) return [];
    if (n == 1) return [0];
    let array = [0,1]
    for (let i = 2; i < n; i++) {
        const next = array[i - 1] + array[i - 2];
        array.push(next);
    }   
    return array;
}

console.log(fibs(8));