export abstract class Combatant {
    constructor(maxHP: number, name:string) {
        this._maxHP = maxHP;
        this._currentHP = maxHP
        this._name = name
    }
    _name: string
    protected _maxHP: number;
    protected _currentHP: number;
    protected _isParalyzed: boolean = false;
    protected _isAOE: boolean = false

    get HP(): number {
        return this._currentHP
    }

    get maxHP(): number {
        return this._maxHP
    }
    get isAlive(): boolean {
        return this._currentHP > 0
    }
    reciveDamage(amount: number): void {
        this._currentHP -= amount
        if (this._currentHP < 0) {
            this._currentHP = 0
        }
    }
}
