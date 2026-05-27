function delayedAddition(num1, num2) {
    let counter = 0;
    
    return new Promise((resolve, reject) => {
        const interval = setInterval(() => {
            if (typeof num1 !== 'number' || typeof num2 !== 'number') {
                clearInterval(interval);
                reject(new Error('One or both arguments are not numbers.'));
                return;
            }
            
            counter++;
            const sum = num1 + num2;
            console.log(`Iteration ${counter}: Sum = ${sum}`);
            
            if (counter === 5) {
                clearInterval(interval);
                resolve(sum);
            }
            
            num1 = sum; // Передаем в первый аргумент результат предыдущего сложения
        }, 2000);
    });
}

// Пример успешного выполнения
delayedAddition(3, 5)
    .then(result => {
        console.log('Success:', result);
    })
    .catch(error => {
        console.error('Error:', error.message);
    });

// Пример ошибки
delayedAddition(3, '5')
    .then(result => {
        console.log('Success:', result);
    })
    .catch(error => {
        console.error('Error:', error.message);
    });
