var nameVar ='Yogesh';
 var nameVar ='Mike';
console.log('namevar',nameVar);

let namelet = 'jame' ;
 namelet = 'julie';
console.log('namelet', namelet);

const nameConst = 'frank';
console.log('nameConst', nameConst);

// block scoping
 var fullName = 'jeni fer';
 let firstName;
 
 if(fullName){
 firstName = fullName.split(' ')[0];
    console.log(firstName);
 }
 console.log(firstName);