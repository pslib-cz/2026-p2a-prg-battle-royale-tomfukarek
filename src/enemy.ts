import { Combatant } from "./combatant";
import { Player } from "./player";

export class Enemy extends Combatant {

}


export class GoblinSwarm extends Enemy {
    constructor(protected _damage: number = 4, protected swarmCount: number = 9, name = "Goblin Swarm", protected goblinHP: number = 10) {
        super(goblinHP * swarmCount, name);
    }

    attack(opponent: Player) {
        if(!this.isAlive) {return};
        console.log(`Hejno goblínu se vrhá na ${opponent._name}`)
        opponent.reciveDamage(this._damage * this.swarmCount)
    }
    reciveDamage(amount: number, opponent: Player): void {
        if (opponent.isAOE) {
            this._currentHP -= amount
        } else {
            let playerDMG = amount
            if (playerDMG > this.goblinHP) {
                playerDMG = this.goblinHP
            }
            this._currentHP -= playerDMG
        }
        if (this._currentHP < 0) {
            this._currentHP = 0
        }
        this.swarmCount = Math.ceil(this.HP / this.goblinHP)
    }
}