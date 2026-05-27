const library = {
    "Пушкин": ["Евгений Онегин", "Руслан и Людмила"],
    "Есенин": ["Золотая осень", "Алые паруса", "Вечер"],
    "Данцова": ["Судьба человека"]
};

for (let author in library) {
    console.log(`Автор: ${author}`);
    console.log("Книги:");
    for (let i = 0; i < library[author].length; i++) {
        console.log(library[author][i]);
    }
    console.log("--------------------");
}
