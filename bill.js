// restornis angarishi
const billText = "87";
const friends = 4 ;
const wallet = 25 ;
const bill = Number(billText) ;
const leftover = bill % friends  ;
const billFriend = bill/4 ;
const forFriend = (bill - leftover) / friends ;
const isFriend = friends % 2 ===0
const pay = wallet >= forFriend || bill > 0
console.log (bill)
console.log (leftover)
console.log (billFriend)
console.log (forFriend)
console.log (isFriend)
console.log (pay)
console.log ( Number("ten")) // "ten" teqstia da ricxvad ar gardaiqmneba. amitom abrunebs NaN