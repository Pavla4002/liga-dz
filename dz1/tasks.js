// Задача №1
// Функция, которая складывает переданные числа по цепочке
function sumChain(first) {

    let total = first
    function sum () {

         // Сложение будет продолжаться пока аргумент передан
         if (arguments.length!==0) {
             total+=arguments[0]
             return sum
         }

         return total
    }

    return sum
}

console.log(sumChain(2)(3)(5)())
console.log(sumChain(2)(3)(5)())


// Задача №2

const str = 'one.two.three.four.five'

// Функция, которая разделяет строку по точкам и создает из разделенных ключей объект
function convertToObject(str) {
    if (!str.trim()) {
        return 'Пустое значение'
    }

    const splitStr = str.split('.')
    let obj = {};
    let nestedObj = obj;

    for (let i = 0; i<=splitStr.length-1; i++) {
        nestedObj[splitStr[i]] = {};
        nestedObj = nestedObj[splitStr[i]];
    }

    return obj

}

console.log(JSON.stringify(convertToObject(str), null, 2))
