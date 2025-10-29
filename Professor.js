import Teacher from './Teacher.js';

export default class Professor extends Teacher {
    constructor(name, experienceYears, isActive, subject) {
        super(name, experienceYears, isActive);
        this._subject = subject;
    }

    get subject() { return this._subject; }
    set subject(value) { this._subject = value; }

    show() {
        super.show();
        console.log(`Предмет: ${this._subject}`);
    }

    static clone(obj) {
        return new Professor(obj._name, obj._experienceYears, obj._isActive, obj._subject);
    }
}
