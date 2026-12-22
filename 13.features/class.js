{
    let product={
        name:"samsung",
        price:56000,

    }
    const{name,price,manufacturedCountry="korea"}=product;
    console.log(name,price,manufacturedCountry)
}

// =================================
{
    let user={
        name:"akhil",
        password:65757,
        role:"admin"
    }
    const{name: userName,password,role="teacher"}=user;
    console.log(role);
}


// ====================
{
    let datat={
        name:"rashi",
        password:89998,
        address:{
            pin:6767,
            city:"lormi"
        }
    }
    const{name,password,address:{pin,city}}=datat;
    console.log(pin,city)
}

// ================
let profile={
    username:"xcvb",
    password:678,
    authData:{
        isLogged:false,
        isSignup:true
    }
}
const{username,password,authData:{isLogged,isSignup}}=profile
console.log(profile)

// ===========
let marks={
    maths:56,
    sceince:78,
    history:89
}
const{sceince,maths,history}=marks
console.log(sceince)


let price=[23,56,67]
price.forEach(price,indexedDB,arr =>{
        
})


let user={
    name:"wrsfd676",
    age:
}