class Stock {
    constructor() {
        this.boxes = [];
    }

    add(w, v) {
        this.boxes.push({ weight: w, volume: v, serialNumber: this.boxes.length });
    }

    getByW(min_w) {
        let suitableBoxes = this.boxes.filter(box => box.weight >= min_w);
        if (suitableBoxes.length === 0) return -1;
        suitableBoxes.sort((a, b) => a.serialNumber - b.serialNumber);
        return suitableBoxes[0].serialNumber;
    }

    getByV(min_v) {
        let suitableBoxes = this.boxes.filter(box => box.volume >= min_v);
        if (suitableBoxes.length === 0) return -1;
        suitableBoxes.sort((a, b) => a.serialNumber - b.serialNumber);
        return suitableBoxes[0].serialNumber;
    }
}

let stock = new Stock();
stock.add(10, 20);
stock.add(15, 25);
stock.add(16, 28);
stock.add(20, 32);
stock.add(25, 45);
stock.add(18, 30);
stock.add(22, 38);
stock.add(28, 55);
stock.add(17, 26);
stock.add(21, 34);
stock.add(26, 48);
stock.add(19, 31);
stock.add(23, 40);
stock.add(29, 60);
stock.add(24, 42);
stock.add(18, 29);
stock.add(20, 36);

console.log(stock.getByW(25));
console.log(stock.getByV(40));