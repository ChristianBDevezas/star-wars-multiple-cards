const DATABASE_KEY = 'database';
const h3 = document.querySelector("h3.title");

export function connectionDatabase() {
    try {
        let database = localStorage.getItem(DATABASE_KEY);
        console.log(database, typeof database);

        if(typeof database !== 'string') {
            database = '{}';
        }

        database = JSON.parse(database);

        if(database instanceof Object === false || Object.keys(database).length === 0) {
            h3.innerHTML = "None card is selected!";
            return {};
        }
        
        console.log('database Object:', database instanceof Object, database);
        console.log("database length is", Object.keys(database).length);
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
    // DATABASE[`${id}`] = null;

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

export function isDatabaseEmpty() {
    const DATABASE = connectionDatabase();

    for(let index in DATABASE) {
        return false;
    };

    return true;
}