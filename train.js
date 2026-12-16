//MITASK
//TASK - E
//Masala izohi
/* Shunday function tuzing, u bitta string argumentni qabul qilib osha stringni teskari qilib return qilsin.
MASALAN: getReverse("hello") return qilsin "olleh" */

//Masala yechimi
function getReverse(str) {
    const reversed = str.split("").reverse().join("");
    return reversed;
}

console.log(getReverse("hello")); //"olleh"

// TASK F:

//  Yagona string argumentga ega findDoublers nomli function tuzing
//  Agar stringda bittadan ortiq bir xil harflar ishtirok etgan bo'lsa
// true yokida false natija qaytarsin.

//  MASALAN: findDoublers("hello"); natija true qaytadi. Sababi ikki marotaba takrorlangan 'll' harfi mavjud!
function findDoublers(str) {
    for (let i = 0; i < str.length; i++) {
        for (let j = i + 1; j < str.length; j++) {
            if (str[i] === str[j]) {
                return true;
            }
        }
    }
    return false;
}

console.log(findDoublers("hello"));
console.log(findDoublers("helo"));
