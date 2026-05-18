const x = 5; // global constant `x` set to 5
            function first_function(){ // define `first_function`
                let x = 5; // local `x` shadows the global `x`
                let y = 5; // local variable `y` assigned 5
                let z = 6; // local variable `z` assigned 6
                let a = "Hello, World!  I am a string." ; // `a` is a string
                let b = BigInt("1234567890123456789012345678901234567890"); // `b` is a BigInt for very large integers
                let g = 5.6; // `g` is a floating-point number
                let f = true; // `f` is a boolean true
                let h = null; // `h` explicitly set to null (no value)
                let j; // `j` declared but undefined
                let s = ""; // `s` is an empty string
                let k = Symbol("unique"); // `k` is a Symbol with description "unique"
                let l = Symbol("Sri"); // `l` is a Symbol with description "Sri"
                const laptop = {company: "Dell", model: "Inspiron", price: 70000, ram: "16gb", } // object literal `laptop`
                document.write("The value of x == y is: ", x==y, "<br>"); // writes loose equality x==y (true)
                document.write("The value of x == z is: ", x==z, "<br>"); // writes whether x equals z (false)
                document.write("the type of x is: ",typeof x, "<br>"); // typeof x -> "number"
                document.write("the type of y is: ",typeof y, "<br>"); // typeof y -> "number"
                document.write("the type of z is: ",typeof z, "<br>"); // typeof z -> "number"
                document.write("the type of a is: ",typeof a, "<br>"); // typeof a -> "string"
                document.write("the type of b is: ",typeof b, "<br>"); // typeof b -> "bigint"
                document.write("the type of g is: ",typeof g, "<br>"); // typeof g -> "number"
                document.write("the type of f is: ",typeof f, "<br>"); // typeof f -> "boolean"
                document.write("the type of h is: ",typeof h, "<br>"); // typeof null is "object" (JS quirk)
                document.write("the type of j is: ",typeof j, "<br>"); // j is undefined -> "undefined"
                document.write("the type of s is: ",typeof s,"<br>"); // s is string -> "string"
                document.write("The type of k is: ", typeof k, "<br>"); // Symbol -> "symbol"
                document.write("The value of a symbol is not accessible, but its type is: ", typeof k, "<br>"); // reiterates symbol type
                document.write("The value stored in the symbol can be accessed using the description property: ", k.description, "<br>" ); // shows `k.description`
                document.write("The value stored in the symbol l is: ", l.description, "<br>"); // shows `l.description`
                document.write("The value of l is: ", l.description, "<br>") // redundant: repeats l.description
                const person = {name: "Sri", age: 23, gender: "male"} // object `person` with properties
                document.write("My name is: ",person.name,"<br>","The type of person is: ",typeof person) // writes person name and type (object)
                document.write("My age is: ",person.age,"<br> The type of person.age is: ",typeof person.age, "<br> The type of person.name is ",typeof person.name, "<br>"); // writes age and types
                document.write("Laptop details: <br>", laptop.company, "<br>", laptop.model, "<br>", laptop.price, "<br>", laptop.ram, "<br>"); // writes laptop properties
            }
            function second_function(){ // define `second_function`
                document.getElementById("demo").innerHTML = "The value of x is: "+ x; // sets element #demo to global x
                // document.write("Hello Javascript! I am the second function and i use document.write() method") // commented out alternative
           
            }
            function third_fucntion(){ // define `third_fucntion` (note: name has a typo)
                alert("Hello Javascript! I am the third function and i use window.alert method to show the output "); // shows an alert dialog
            }
            function fourth_function(){ // define `fourth_function`
                console.log("Hello Javascript! I am the fourth function and i use console.log() method to show the output") // logs to console
            }
            function fifth_function(){ // define `fifth_function`
                window.print(); // opens print dialog
            }
            function sixth_function(){ // define `sixth_function` - prints multiplication table for `x`
                document.write(x, " *", 1, " = ", x * 1, "<br>"); // x * 1
                document.write(x, " *", 2, " = ", x * 2, "<br>"); // x * 2
                document.write(x, " *", 3, " = ", x * 3, "<br>"); // x * 3
                document.write(x, " *", 4, " = ", x * 4, "<br>"); // x * 4
                document.write(x, " *", 5, " = ", x * 5, "<br>"); // x * 5
                document.write(x, " *", 6, " = ", x * 6, "<br>"); // x * 6
                document.write(x, " *", 7, " = ", x * 7, "<br>"); // x * 7
                document.write(x, " *", 8, " = ", x * 8, "<br>"); // x * 8
                document.write(x, " *", 9, " = ", x * 9, "<br>"); // x * 9
                document.write(x, " *", 10, " = ", x * 10, "<br>"); // x * 10
                document.write(x, " *", 11, " = ", x * 11, "<br>"); // x * 11
                document.write("The value of x is: ", x); // final line showing x


            }





Javascript.js