let text = prompt("Soz yoki matn kiriting")

let array = text.split(" ")

let uzun = array[0]

for (let i = 0; i < array.length; i++) {
    if (array[i].length > uzun) {
        uzun = array[i]
    }
}

console.log(uzun)