const DATABASE_KEY = 'database';

export function connectionDatabase() {
    try {
        let database = localStorage.getItem(DATABASE_KEY);

        if(typeof database !== 'string') {
            database = '{}';
            // localStorage.setItem(DATABASE_KEY, database);
        }

        database = JSON.parse(database);

        if(database instanceof Object === false) {
            return {};
        }
         
        return database;

    }
    catch(e) {
        return {};
    }
}

export function registerMovie(id) {
    if(typeof id !== 'number') {
        throw new Error('Este é um id inválido');
    }

    const DATABASE = connectionDatabase();
    console.log('DATABASE', DATABASE);

    DATABASE[`${id}`] = true;

    localStorage.setItem(DATABASE_KEY, JSON.stringify(DATABASE));
}

export function removeMovie(id) {
    if(typeof id !== 'number') {
        throw new Error('Este é um id inválido');
    }

    const DATABASE = connectionDatabase();

    delete DATABASE[id];

    localStorage.setItem(DATABASE_KEY, JSON.stringify(DATABASE));
}

export function goToElementCreatePage() {
    window.location.href = './index.html';
}

// export function isDatabaseEmpty() {
//     const DATABASE = connectionDatabase();

//     let count = 0;
//     for(let index in DATABASE) {
//         count++;
//         break;
//     };

//     return count < 1;
// }

export function isDatabaseEmpty() {
    const DATABASE = connectionDatabase();

    for(let index in DATABASE) {
        return false;
    };

    return true;
}

// export function isDatabaseEmpty() {
//     const DATABASE = connectionDatabase();

    // for(let index in DATABASE) {
    //     return true;
    // }

//     return false;
// }