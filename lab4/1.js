function ask_password(login, password, success, failure) {
    // Приводим логин и пароль к нижнему регистру
    login = login.toLowerCase();
    password = password.toLowerCase();

    // Функция для подсчета количества гласных в строке
    function countVowels(str) {
        const vowels = "aeiouy";
        return str.split("").filter(char => vowels.includes(char)).length;
    }

    // Функция для подсчета количества согласных в строке
    function countConsonants(str) {
        const consonants = "bcdfghjklmnpqrstvwxz";
        return str.split("").filter(char => consonants.includes(char)).length;
    }

    // Подсчет количества гласных в пароле и логине
    const vowelsInLogin = countVowels(login);
    const vowelsInPassword = countVowels(password);

    // Подсчет количества согласных в пароле и логине
    const consonantsInLogin = countConsonants(login);
    const consonantsInPassword = countConsonants(password);

    // Проверка условий
    if (vowelsInPassword !== 3 || consonantsInPassword !== consonantsInLogin) {
        if (vowelsInPassword !== 3 && consonantsInPassword !== consonantsInLogin) {
            failure(login, "Everything is wrong");
        } else if (vowelsInPassword !== 3) {
            failure(login, "Wrong number of vowels");
        } else {
            failure(login, "Wrong consonants");
        }
    } else {
        success(login);
    }
}

// Функция main, которая вызывает ask_password и печатает сообщения в зависимости от результата
function main(login, password) {
    function success(login) {
        console.log(`Привет, ${login}!`);
    }

    function failure(login, errorMessage) {
        console.log(`Кто-то пытался притвориться пользователем ${login}, но в пароле допустил ошибку: ${errorMessage.toUpperCase()}.`);
    }

    ask_password(login, password, success, failure);
}

// Пример использования
main("login", "aaalgn"); // Верный пароль
main("login", "wrong"); // Неверный пароль
