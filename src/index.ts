import { Combatant } from "./combatant";
import type { Player } from "./player";
import * as Enemies from "./enemy";

export const combatants: Enemies.Enemy[] = [
    new Enemies.GoblinSwarm(10, 4)
];

