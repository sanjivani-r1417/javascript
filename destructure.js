//array
let arr1=[10,[20,30],[50,60,[70,80]]];
let [,,[,,[,a]]]=arr1;
console.log(a)

//object
let obj1={
            key1:"val1",
            
            key2:{
        key3:"val3",
        key4:"val4"
    }
};
let{
    key2:{key4}
}=obj1;

console.log(key4);
