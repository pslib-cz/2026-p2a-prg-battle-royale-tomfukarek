import { Combatant } from "./combatant";
import type { Player } from "./player";

export class Enemy extends Combatant {

}


export class GoblinSwarm extends Enemy {
    constructor(maxHP: number = 10, protected _damage: number = 4, protected swarmCount: number = 9, name = "Goblin Swarm") {
        super(maxHP, name);
    }

    attack(opponent: Player) {
        console.log(`Hejno goblínu se vrhá na ${opponent._name}`)
        opponent.reciveDamage(this._damage*this.swarmCount)
    }

}