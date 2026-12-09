const student = {
    name : "Albert",
    marks : 95,
    prop : this, //Global scope
    getName: function () {
        console.log(this);
        return this.name;
    },
    getMarks: () => {
        console.log(this); //Parent scope (Student) -> window
        return this.marks;
    },

    getInfo1: function() {
        setTimeout(() => {
            console.log(this); //Student
        }, 2000);
    },

    getInfo2 : function () {
        setTimeout(function () {
            console.log(this); //Window
        }, 2000);
    }
};

