//--------------------------ARRAY METHODS--------------------------

//1)------------------------length------------------------------
//length method is used to display or store the length of an array.
let arrlen = ["Awaiz",18,"Kurla",0];  //Creating an array
console.log(arrlen.length); //Displaying length of above created array

//2)-----------------------toString()---------------------------
//toString() method is used to convert array into string datatype by placing comma(,) between each elements. 
let arrtostr = ["Mohit",17,"Bhandup",12000];    //Creating an array
console.log(arrtostr.toString());   //Displaying above created array which is now a string

//3)----------------------join()-------------------------------
//join() method is used to convert array into string datatype by placing something which user wants in between.
//It is same like toString() function but provides flexibility for placing characters in between.
let arrjoin = ["Mohan",19,"Malegaon",200000];   //Creating an array     
console.log(arrjoin.join("+")); //Displaying above created array which is now a string by placing programmer defined character in between 

//4)-----------------------pop()--------------------------------
//pop() method is used to remove an array element from last.
let arrpop = ["Rahil",20,"Mahim",300000];   //Creating an array
console.log(arrpop);    //Displaying above created array
arrpop.pop()    //Removing last element of an array
console.log(arrpop);  //Displaying array whose last element is removed

//5)----------------------push()--------------------------------
//push() method is used to add an array element at last position.
let arrpush = ["Riaz",18,"Bandra",600000];  //Creating an Array
console.log(arrpush);    //Displaying above created array
arrpush.push(true); //Adding an element at the last podition of an array
console.log(arrpush);   //Displaying array in which element is added at last position

//6)------------------------shift()------------------------------
//shift() method is used to remove an array element from 0th position.
let arrshf = ["Mirza",22,"Byculla",900000]; //Creating an Array
console.log(arrshf);    //Displaying above created array
arrshf.shift(); //Removing element from the 0th position of an array 
console.log(arrshf);    //Displaying an array element whose 0th position element is removed

//7)--------------------------unshift()----------------------------
//unshift() method is used to add an element at the beginning of an array.
let arrunshf = ["Moin",21,"Belapur",3000000];   //Creating an array
console.log(arrunshf);  //Displaying above created array
arrunshf.unshift(false);    //Adding an element at the beginning of an array
console.log(arrunshf);  //Displaying an array in which an element is added at beginning

//8)---------------------------concat()-----------------------------
//concat() method is used to concat/join two or more array together and create a new array.
let arrcon = ["Emp1","Mohsin",18,"Bandra",500000];  //Creating an array
let arrcon0 = ["Emp2","Mayank",19,"Panvel",600000]; //Creating an array
let arrcon1 = ["Emp3","Rohit",21,"Govandi",200000]; //Creating an array
let conarr = arrcon.concat(arrcon0,arrcon1);    //Concatinating array
console.log(conarr);    //Displaying concatinated array

//9)-------------------------------slice()------------------------------
//slice() method is used to create a new array by slicing an existing array.
//slice(arg1,arg2) method have 2 parameters to be passed.
//arg1 - it is mandatory argument that should be passed.
//arg2 - it is optional argument, program will run regardless if it is passed or not.
// if SINGLE ARGUMENT is passed than it will slice elements from beginning, example - slice(how much element should be sliced from an array), it takes element as per array lenth.
//if BOTH ARGUMENT is passed than it will slice element from first arg till second arg, IT WILL NOT INCLUDE SECOND ARG TILL SECOND ARG, eg - slice(beginning,end), it takes element as per the array index.
let arrslice = ["Awaiz","Abrar","Mohsin","Raza","Malik","Moin"];    //Creating an array
let arrslice1arg = arrslice.slice(3); //Slicing first three elements from above created array
console.log("Displaying normal array: "+arrslice);  //displaying arrslice array 
console.log(arrslice1arg);  //Displaying arrslice1arg array
let arrslice2arg = arrslice.slice(2,5); //slicing array element from pos 2 till pos 5
console.log(arrslice2arg); //Displaying arrslice2arg array 

//10)------------------------------------splice()---------------------------------
//splice() method is used to Add/remove elements in/from an array.
//splice() method can accept n number of arguments.
//splice() methods first two arguments play important role for Adding or removing elements.
//arg1 - Postition to be specified from where elements should be removed or added.
//arg2 - how many elements should be removed.
//onwards arg3 - elements that should be added.
let arrsplice = ["Awaiz","Abrar","Mohsin","Mustaqim","zahir","Zaid","Riaz"];    //Creating an Array
console.log(arrsplice); //Displaying above created array
arrsplice.splice(3,0,"Albaz","Umar","Usman","Ali"); //Adding elements in an array
console.log(arrsplice); //Displaying arrsplice in which 4 elements are added from pos 2
arrsplice.splice(4,3);  //Deleting 3 Elements from pos 4 of arrsplice array
console.log(arrsplice); //Displaying arrsplice in which 3 elements are added from pos 2



