var app =document.getElementById('app');


function makecalc(title, fields, calcfunc){
    var h3 =document.createElement('h3');
    h3.innerText = title;
    app.appendChild(h3);

    var inputs = [];
    for (var i=0; i< fields.length; i++) {
        var inp= document.createElement('input');
        inp.type= 'number';
        inp.placeholder = fields[i];
        app.appendChild(inp);
        inputs.push(inp);
    }

    var btn =document.createElement('button');
    btn.innerText= 'Calculate';
    app.appendChild(btn);

    var out = document.createElement('p');
    out.className='result';
    app.appendChild(out);

    btn.onclick = function(){
        var vals=inputs.map(function(el){ return Number(el.value); });
        out.innerText= calcfunc(vals);
    };
}

// 1 rep max calculator
makecalc('1 Rep Max Calculator (All Generic Exercises)', ['Weight Lifted', 'Reps'], function(v) {
    var max = v[0]* (36 /(37- v[1]));
    return '1RM: ' +max.toFixed(1);
});


makecalc('BMI Calculator', ['Weight (kg)', 'Height (cm)'], function(v) {
    var h =v[1]/100;
    var bmi =v[0]/ (h*h);
    return 'BMI: ' +bmi.toFixed(1);
});