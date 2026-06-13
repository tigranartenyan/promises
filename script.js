// Գրեք fetchUserFromDB(userId) ֆունկցիա, որը վերադարձնում է Promise:
// Եթե userId-ն մեծ է 0-ից,
//  ապա 1.5 վայրկյան հետո Promise-ը պետք է հաջողությամբ ավարտվի (resolve) հետևյալ օբյեկտով՝ 
// { id: userId, username: "admin_user" }:
// Եթե userId <= 0, ապա Promise-ը պետք է անմիջապես մերժվի (reject) "Invalid User ID" սխալով։
// Նպատակը: Հասկանալ Promise-ի ստեղծումն ու setTimeout-ի համադրումը։

function fetchUserFromDB(userId) {
    return new Promise((resolve, reject) => {
        if (userId > 0) {
            setTimeout(() => {
                resolve({ id: userId, username: "admin_user" });
            }, 1500);
        } else {
            reject("Invalid User ID");
        }
    });
}

// ===========================================================================

// Ստեղծեք Promise, որը resolve է լինում 10 թվով։ Կառուցեք .then() մեթոդների շղթա, որտեղ՝
// Առաջին .then-ը թիվը բազմապատկում է 3-ով։
// Երկրորդ .then-ը ստացված արդյունքին գումարում է 20։
// Երրորդ .then-ը ստացված թիվը ձևափոխում է տեքստի՝ "Final result: X", և վերադարձնում այն։
// Չորրորդ .then-ը տպում է այդ տեքստը կոնսոլում։

new Promise((resolve) => {
    resolve(10);
})
    .then((num) => num * 3)
    .then((num) => num + 20)
    .then((result) => `Final result: ${result}`)
    .then((finalText) => console.log(finalText))
    .catch((error) => console.error(error));


// ============================================================================

// Backend-ում կարևոր է թույլ չտալ, որ արտաքին API հարցումը տևի հավերժ։ 
// Գրեք withTimeout(promise, ms) ֆունկցիա։ 
// Այն պետք է ընդունի որևէ Promise և միլիվայրկյաններ։ 
// Եթե տրված Promise-ը չի ավարտվում ms ժամանակում, 
// ֆունկցիան պետք է մերժի (reject) ամբողջ գործողությունը "Request Timeouted!" սխալով 
// (Օգտագործեք Promise.race):

function withTimeout(promise, ms) {
    const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => {
            reject("Request Timeouted!");
        }, ms);
    });
    
    return Promise.race([promise, timeoutPromise]);
}

// ============================================================================

// Պատկերացրեք՝ ունեք երեք անկախ սերվերներ, 
// որոնցից փորձում եք տվյալներ կարդալ (fetchFromServerA(), fetchFromServerB(), fetchFromServerC())։
//  Յուրաքանչյուրը վերադարձնում է Promise, բայց նրանցից մի քանիսը կարող են ձախողվել (reject)։ 
// Գրեք կոդ, որը կսկսի հարցումները միաժամանակ և կվերադարձնի առաջին իսկ հաջողված սերվերի տվյալները 
// (Հուշում. ուսումնասիրեք Promise.any-ի վարքը)։

function fetchFromServerA() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Server A failed");
        }, 1000);
    });
}

function fetchFromServerB() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data from Server B");
        }, 1500);
    });
}

function fetchFromServerC() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data from Server C");
        }, 2000);
    });
}

Promise.any([fetchFromServerA(), fetchFromServerB(), fetchFromServerC()])
    .then((data) => console.log(data))
    .catch((error) => console.error(error));

// ============================================================================

// Գրեք ֆունկցիա runSequentially(tasks), որն ընդունում է ֆունկցիաների զանգված, 
// որոնցից յուրաքանչյուրը վերադարձնում է Promise: Ֆունկցիան պետք է ապահովի,
//  որ այդ Promise-ները աշխատեն խիստ հերթականությամբ (մեկը ավարտվի, նոր սկսվի հաջորդը), 
// այլ ոչ թե զուգահեռ։
// Մարտահրավեր: Լուծել սա առանց async/await-ի, օգտագործելով միայն .reduce() կամ մաքուր Promise շղթա։

function runSequentially(tasks) {
    return tasks.reduce((accum, currentTask) => {
        return accum.then(() => currentTask());
    }, Promise.resolve());
}

// ============================================================================

// Առանց JS-ի ներկառուցված Promise.all() մեթոդն օգտագործելու, 
// գրեք Ձեր սեփական customAll(promisesArray) ֆունկցիան։ 
// Այն պետք է ստանա Promise-ների զանգված և վերադարձնի մեկ Promise, որը՝
// resolve է լինում բոլոր Promise-ների արդյունքների զանգվածով, երբ բոլորը հաջողությամբ ավարտվում են։
// reject է լինում առաջին իսկ ձախողված Promise-ի սխալով։

function customAll(promisesArray) {
    return new Promise((resolve, reject) => {
        const results = [];
        let completedCount = 0;

        for(let i = 0; i < promisesArray.length; i++) {
            promisesArray[i]
                .then((result) => {
                    results[i] = result;
                    completedCount++;

                    if (completedCount === promisesArray.length) {
                        resolve(results);
                    }
                })
                .catch((error) => {
                    reject(error);
                });
        }
    }) 
}

// ============================================================================

// Backend-ում, եթե տվյալների բազայի կապը կտրվում է, պետք է փորձել կապ հաստատել մի քանի անգամ։ 
// Գրեք retryRequest(fn, retries, delay) ֆունկցիա,
//  որն ավտոմատ կերպով նորից կկանչի ձախողված ասինխրոն ֆունկցիան retries քանակությամբ՝
//  ամեն փորձի արանքում սպասելով delay միլիվայրկյան։ Եթե բոլոր փորձերը ձախողվեն, 
// նոր միայն կտա վերջնական reject։

function retryRequest(fn, retries, delay) {
    return new Promise((resolve, reject) => {
        const attempt = (remainingRetries) => {
            fn()
                .then(resolve)
                .catch((error) => {
                    if (remainingRetries > 0) {
                        setTimeout(() => {
                            attempt(remainingRetries - 1);
                        }, delay);
                    } else {
                        reject(error);
                    }
                });
        };

        attempt(retries);
    }); 
}

// ===========================================================================

// Ստեղծեք DatabaseCache դաս (class), որն ունի getData(key) մեթոդ։
//  Եթե տվյալը քեշում չկա, այն պետք է սիմուլյացիա անի ծանր հարցում դեպի բազա (2 վայրկյան) և պահի քեշում։
//  Եթե տվյալը արդեն կա քեշում, մեթոդը պետք է անմիջապես վերադարձնի Promise (օգտագործելով Promise.resolve())։ 
// Ապահովեք, որ երկու դեպքում էլ ֆունկցիայի վերադարձրած տիպը լինի նույնական (Promise), 
// որպեսզի կանչող կողմը միշտ .then() անի։

class DatabaseCache {
    constructor() {}
    getData(key) {
        if (!this.cache) {
            this.cache = {};
        }

        if (this.cache[key]) {
            return Promise.resolve(this.cache[key]);
        } 
        else {
            return new Promise((resolve) => {
                setTimeout(() => {
                    const data = `Data for ${key}`;
                    this.cache[key] = data;
                    resolve(data);
                }, 2000);
            });
        }
    }
}

