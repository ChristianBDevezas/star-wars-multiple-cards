const DATABASE_KEY = 'database';
const h3 = document.querySelector("h3.title");

export function connectionDatabase() {
    try {
        let database = localStorage.getItem(DATABASE_KEY);
        console.log(database, typeof database);

        if(typeof database !== 'string') {
            database = '[]';
        }

        database = JSON.parse(database);

        if(!Array.isArray(database) || database.length === 0) {
            h3.innerHTML = "None card is selected!";
            return [];
        }
        
        console.log('database Array:', Array.isArray(database), database);
        console.log("database length is", database.length);
        return database;

    }
    catch(e) {
        return [];
    }
}

export function registerMovie(id) {
    if(typeof id !== 'number') {
        throw new Error('Este é um id inválido');
    }

    const DATABASE = connectionDatabase();
    console.log('DATABASE', DATABASE);

    const selectedCard = `card ${id}`;

    if(!DATABASE.includes(selectedCard)) {
        DATABASE.push(selectedCard);
    }

    localStorage.setItem(DATABASE_KEY, JSON.stringify(DATABASE));
}

export function removeMovie(id) {
    if(typeof id !== 'number') {
        throw new Error('Este é um id inválido');
    }

    const DATABASE = connectionDatabase();

    const removedCard = `card ${id}`;
    const updatedDatabase = DATABASE.filter((item) => item !== removedCard);

    localStorage.setItem(DATABASE_KEY, JSON.stringify(updatedDatabase));
}

export function goToElementCreatePage() {
    window.location.href = './index.html';
}

export function isDatabaseEmpty() {
    const DATABASE = connectionDatabase();
    return DATABASE.length === 0;
}