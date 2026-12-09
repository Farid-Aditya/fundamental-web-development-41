// .1
function titleToNumber(columnTitle: string): number {
    let result = 0;

    for (const char of columnTitle) {
        const value = char.charCodeAt(0) - 'A'.charCodeAt(0) + 1;

        result = result * 26 + value;
    }

    return result;
}

// Contoh penggunaan
console.log(titleToNumber("AB"));
console.log(titleToNumber("A"));  
console.log(titleToNumber("B")); 
console.log(titleToNumber("C")); 
console.log(titleToNumber("DD")); 
console.log(titleToNumber("EA")); 
console.log(titleToNumber("FA")); 



// .2
function singleNumber(nums: number[]): number {
    let hasil: number = 0;

    for (let angka of nums) {
        hasil ^= angka;
    }

    return hasil;
}

// Pengujian
console.log(singleNumber([2, 2, 1]));     
console.log(singleNumber([4, 1, 2, 1, 2])); 
console.log(singleNumber([1, 7, 1,7,9]));       

// .3
