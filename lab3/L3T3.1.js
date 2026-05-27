class Clock {
    constructor(hour, min, sec) {
        this.hour = hour;
        this.min = min;
        this.sec = sec;
    }

    showTime() {
        console.log(this.hour + ":" + this.min + ":" + this.sec);
    }
}

let clock = new Clock(14, 47, 40);
clock.showTime();