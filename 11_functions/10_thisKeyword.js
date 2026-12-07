const student = {
    name : "albert",
    age : 23,
    eng : 88,
    sci : 98,
    math : 81,
    phy : 96,
    getAvg(){
        let avg = ( this.eng + this.sci + this.math + this.phy) / 4;
        console.log(`${this.name} got avg marks = ${avg}`);
    }
}

student.getAvg();