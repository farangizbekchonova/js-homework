// 13
let ages =[12,15,22,16]
console.log(ages.includes(n=>n>18))

// 14
let arr =['middle']
arr.unshift('start')
arr.push('end')
console.log(arr)

// 15
let langs=['HTML','CSS','JS']
console.log(langs.indexOf('CSS'))

// 16
let colors=['red','green','blue','yellow']
colors.reverse()
colors.shift()
console.log(colors)

// 17
let nums = [4, 8, 10, 6, 12]
let s = nums.reduce((a, b) => a + b) / nums.length
console.log(s)

// 19
let fruits=['apple','banana','orange']
let r = fruits.map(word => word.toUpperCase()).reverse()
console.log(r)
