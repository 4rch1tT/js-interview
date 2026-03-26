// 1.

// function reverseWords(str){
//   return str.split(" ").reverse().join(" ")
// }

// console.log(reverseWords("Hello world from JS"))

// 2.

// function removeDuplicates(arr){
//  return arr.reduce((acc,curr)=>{
//   if(!acc.includes(curr)){
//    acc.push(curr)
//   }
//   return acc
//  },[])
// }

// console.log(removeDuplicates([1,2,3,2,4,1,5]))

// 3.

// function secondLargest(arr){
//  if(arr.length<2) return null

//  let largest = -Infinity
//  let second = -Infinity

//  for(let num of arr){
//   if(num>largest){
//    second = largest
//    largest = num
//   }else if(num>second && num !== largest){
//    second = num
//   }
//  }

//  return second === -Infinity?null:second
// }

// console.log(secondLargest([10,5,8,20,15]))

// 4.

// function flatten(arr){
//  return [..]
// }

// console.log(flatten([1,[2,[3,4],5]]));

// 5.

// function charCount(str){
//  let freq ={}
//   for(let char of str){
//    freq[char] = (freq[char]||0) + 1;
//   }
//   return freq
// }

// console.log(charCount("hello"))

// 7.

// function debounce(fn, delay) {
//  let timer;

//  return function (...args){
//   clearTimeout(timer)

//   timer = setTimeout(()=>{
//    fn.apply(this,args)
//   },delay)
//  }
// }

// const fn = () => {
//   console.log("called");
// };

// const debounced = debounce(fn,1000);
// console.log(debounced)

