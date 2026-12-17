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



class Enemy extends Combatant {

}


class Player extends Combatant {
    pickOpponent(combatants: Enemy[]): Enemy | null {

    }
}


class GoblinSwarm extends Enemy {
    constructor(maxHP: number = 10, protected _damage: number = 2, protected swarmCount: number = 9, name = "Goblin Swarm") {
        super(maxHP, name);
    }

    attack(opponent: Player) {
        console.log(`Hejno goblínu se vrhá na XXX`)
        opponent.reciveDamage(this._damage*this.swarmCount)
    }

}


const combatants: Enemy[] = [
    new GoblinSwarm(10, 2)
];
