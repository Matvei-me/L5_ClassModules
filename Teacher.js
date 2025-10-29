export default class Teacher {
    constructor(name, experienceYears, isActive) {
        this._name = name;
        this._experienceYears = experienceYears;
        this._isActive = isActive;
    }

    get name() { return this._name; }
    set name(value) { this._name = value; }

    get experienceYears() { return this._experienceYears; }
    set experienceYears(value) { this._experienceYears = value; }

    get isActive() { return this._isActive; }
    set isActive(value) { this._isActive = value; }

    show() {
        console.log(`Имя: ${this._name}, Опыт: ${this._experienceYears}, Активен: ${this._isActive}`);
    }

    delete() {
        this._name = null;
        this._experienceYears = null;
        this._isActive = null;
    }

    copy() {
        return this;
    }

    static clone(obj) {
        return new Teacher(obj._name, obj._experienceYears, obj._isActive);
    }

    #teach() {
        console.log(`Проведение лекции: ${this._name}`);
    }
}
