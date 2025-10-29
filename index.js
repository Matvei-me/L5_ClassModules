import Professor from './Professor.js';

const profA = new Professor("Олег Монгол Юрьевич", 7, true, "Кибербезопасность");
const profB = new Professor("Володя Мытожеумеембегать Константинович", 12, false, "Физра");

profA.show();
profB.show();

const cloned = Professor.clone(profA);
console.log(cloned === profA);

const copied = profA.copy();
console.log(copied === profA);

profB.delete();
profB.show();
