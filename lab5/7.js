async function interviews(candidates) {
    for (const candidate of candidates) {
        const [name, prepTime1, defenseTime1, prepTime2, defenseTime2] = candidate;
        
        console.log(`${name} started the 1st task.`);
        await executeTask(name, prepTime1, defenseTime1, 1);
        
        console.log(`${name} is resting.`);
        await rest(5);
        
        console.log(`${name} started the 2nd task.`);
        await executeTask(name, prepTime2, defenseTime2, 2);
    }
}

async function executeTask(name, prepTime, defenseTime, taskNumber) {
    console.log(`${name} moved on to the defense of the ${taskNumber} task.`);
    await prepare(prepTime);
    console.log(`${name} completed the ${taskNumber} task.`);
}

async function prepare(time) {
    return new Promise(resolve => setTimeout(resolve, time * 1000));
}

async function rest(time) {
    return new Promise(resolve => setTimeout(resolve, time * 1000));
}

// Пример использования
const candidates = [
    ['Ivan', 5, 2, 7, 2],
    ['John', 3, 4, 5, 1],
    ['Sophia', 4, 2, 5, 1]
];

interviews(candidates);
