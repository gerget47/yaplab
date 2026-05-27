function Browser(name, version) {
    this.name = name;
    this.version = version;
};

let myBrowser = new Browser("Microsoft Internet Explorer", "9.0");
console.log(myBrowser.name, myBrowser.version);