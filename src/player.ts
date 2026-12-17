import { Combatant } from "./combatant";
import type { Enemy } from "./enemy";
import { askNumber } from "./libs/inputs";

export class Player extends Combatant {
    constructor(maxHP = 100, name = "n/a", _isAOE = false, _damage = 10) {
        super(maxHP, name);
        this._isAOE = _isAOE;
        this._damage = _damage
    }
    pickOpponent(combatants: Enemy[]): Enemy | null {
        const survivors = combatants.filter(enemy => enemy.isAlive)
        if (survivors.length === 0) {
            return null
        } else {
            for (let i = 0; i < survivors.length; i++) {
                console.log(`${i + 1}. Nepřítel`)
                console.log(`${survivors[i]._name} | ${survivors[i].HP}`)
                console.log(`-------------------------`)
            }
            console.log(`=========================`)
            const utok = askNumber(`Na koho chceš zaůtočit, ${this._name}?`, 1, survivors.length)
            return survivors[utok - 1]
        }
    }
    attack(opponents: Enemy[]) {
        if(!this.isAlive) {return};
        const target = this.pickOpponent(opponents);
        if (target === null) {
            console.log(`Všichni nepřátelé jsou mrtví!`);
            return
        }
        console.log(`${this._name} zaútočil na ${target._name}`)
        target.reciveDamage(this._damage);
    }
}

class Knight extends Player {
    constructor(_maxHP = 250, _damage: number = 35, name = "Ferdinand", _isAOE = true) {
        super(_maxHP, name, _isAOE, _damage);
    }
}