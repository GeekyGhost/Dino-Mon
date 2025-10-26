import { Move, DinomonInstance, Element } from '../types';
import { ELEMENTAL_CHART } from '../constants';

export const calculateDamage = (
  move: Move,
  attacker: DinomonInstance,
  defender: DinomonInstance
): { damage: number, effectivenessMessage: string | null } => {
  const power = move.power;
  const attack = attacker.baseStats.attack;
  const defense = defender.baseStats.defense;

  let effectiveness = 1;
  let effectivenessMessage: string | null = null;
  
  const attackerElement = move.element;
  const defenderElement = defender.element;

  if (attackerElement !== 'Normal') {
    if (ELEMENTAL_CHART[attackerElement]?.strong.includes(defenderElement)) {
      effectiveness = 1.5;
      effectivenessMessage = "It's super effective!";
    }
    if (ELEMENTAL_CHART[attackerElement]?.weak.includes(defenderElement)) {
      effectiveness = 0.5;
      effectivenessMessage = "It's not very effective...";
    }
  }

  // A simplified damage formula
  const baseDamage = (((2 * attacker.level / 5 + 2) * power * (attack / defense)) / 50) + 2;
  const damage = Math.floor(baseDamage * effectiveness);

  return { damage, effectivenessMessage };
};
