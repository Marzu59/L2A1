// problem 1
//lower to upper

const formatValue = (name: string) => {
  const upper = name.toUpperCase();
  return upper;
};

formatValue("KaderMama");
// console.log(formatValue("Kadermama"))

//problem2

const getLength = (name: string): number => {
  const getL = name.length;
  return getL;
};

getLength("aperAfsosLeauge");
// console.log(getLength("aperAfsosLeauge"))

//problem3

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails() {
    const info = `Name: ${this.name}, age: ${this.age} `;

    // console.log(typeof stringformat)
    return info;
  }
}

const person1 = new Person("Ali", 20);

person1.getDetails();
// console.log(person1.getDetails())

//problem 4

type productType = {
  title: string;
  rating: number;
}[];

const products: productType = [
  { title: "Mouse", rating: 4.5 },
  { title: "Ram", rating: 4 },
  { title: "Psu", rating: 3.5 },
  { title: "Keyboard", rating: 5.0 },
];

const filterByRating = (products: productType) => {
  const ratingHigh = products.filter((prduct) => prduct.rating >= 4);
  // console.log(ratingHigh)
  return ratingHigh;
};
filterByRating(products);
// console.log(filterByRating(products))

//problem-5

type Users = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}[];

const users: Users = [
  {
    id: 1,
    name: "Alice",
    email: "alice@gmail.com",
    isActive: true,
  },
  {
    id: 2,
    name: "Bob",
    email: "bob@gmail.com",
    isActive: false,
  },
  {
    id: 3,
    name: "Charlie",
    email: "charlie@gmail.com",
    isActive: true,
  },
  {
    id: 4,
    name: "David",
    email: "david@gmail.com",
    isActive: false,
  },
  {
    id: 5,
    name: "Ema",
    email: "ema@gmail.com",
    isActive: true,
  },
];

const filterActiveUsers = (users: Users): Users => {
  const newArray = users.filter((user) => user.isActive === true);

  return newArray;
};
filterActiveUsers(users);
// console.log(filterActiveUsers(users))

//Another way
// const filterActiveUsers =(users: Users)=>{
//        const newArray:Users = [];
//     for(let user of users){
//         if(user.isActive === true){
//               newArray.push(user)
//         }
//     }
//     return newArray;

// }

// console.log(filterActiveUsers(users))

//Problem-6

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const myBook: Book = {
  title: "Tin Goyenda v-1",
  author: "Rokib Hasan",
  publishedYear: 1996,
  isAvailable: true,
};

const printBookDetails = (myBook: Book):string => {
  const newmyBook = ` Title: ${myBook.title}, Author: ${myBook.author} , 
  Published: ${myBook.publishedYear}, Available: ${myBook.isAvailable ? "Yes" : "No"}  `;
  return newmyBook;
};
printBookDetails(myBook)
// console.log(printBookDetails(myBook));


//problem 7
 
const arr1: number[] = [30, 31, 33, 35]
const arr2: number[] = [20, 25, 31, 35]


const getUniqueValues =(arr1: number[], arr2: number[])=>{
     
    const newArry:number[]  = [];
       
       const array:number[] = [];
       const addOnarray1 = arr1.map(per=> array.push(per))

       const addarray2 = arr2.map(per=> array.push(per))
    
      
     for(let element of array){
               let ache = false;
            for(let i = 0;  i < newArry.length; i++){
                  if(element == newArry[i]){
                     ache = true;
                  }  
                  
                 
            }

            if(!ache){
                newArry.push(element)
            }      
     }

     for(let i = 1; i< newArry.length; i++){
           
        let current = newArry[i]
        let j = i - 1;

          while(j >=0  && newArry[j] > current){
             newArry[j+1] = newArry[j];
             j--;

          }
          newArry[j+1] = current;
         
     }




            
      return newArry;

        

      

}
getUniqueValues(arr1, arr2)
// console.log(getUniqueValues(arr1, arr2))





//problem 8
//discount in percentage 

type Productss= {
    name:string;
    price: number;
    quantity:number;
    discount?: number;
};

const productss:Productss[] =  [
    {
        name: "Laptop",
        price: 999.99,
        quantity: 10,
        discount: 10
    },
    {
        name: "Coffee Mug",
        price: 15.50,
        quantity: 75
    },
    {
        name: "Desk Lamp",
        price: 34.99,
        quantity: 25,
        discount: 5
    },
    {
        name: "Notebook",
        price: 8.99,
        quantity: 150
    }
];

type Acc = {inTotal: number}
const calculateTotalPrice=(productss: Productss[]): number=>{
    
    const total = productss.reduce((accumulation: Acc, item:Productss)=>{
           
             const  perPrice = item.quantity * item.price
        if(item.discount){
        //   const  perPrice = item.quantity * item.price
          const DiscountPrice = perPrice * (item.discount / 100);
             const priceAfterDiscount = perPrice - DiscountPrice
             const totalPrice = accumulation.inTotal + priceAfterDiscount;
               accumulation.inTotal = totalPrice;
               return accumulation;
        } else{

            // const  perPrice = item.quantity * item.price;
             const totalPrice = perPrice +  accumulation.inTotal;
              accumulation.inTotal = totalPrice;
              return accumulation;


        }


    }, {inTotal: 0});

  return total.inTotal;
}
calculateTotalPrice(productss)
// console.log(calculateTotalPrice(productss))
