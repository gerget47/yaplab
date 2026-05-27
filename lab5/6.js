async function wait() {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return 10;
}

function f() {
    // Вызываем асинхронную функцию wait и возвращаем промис
    return wait().then(result => {
        // Возвращаем результат выполнения wait
        return result;
    });
}

// Пример вызова функции f
f().then(result => {
    console.log(result); // Выведет: 10
});
