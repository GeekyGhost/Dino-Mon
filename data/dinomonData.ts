import { DinomonBase, Element } from '../types';

type DinomonCollection = Record<string, DinomonBase>;

const createDinomon = (
    id: string, name: string, element: Element,
    stats: { hp: number, attack: number, defense: number, speed: number },
    description: string, generationPrompt: string, move1: string
): DinomonBase => ({
    id, name, element, description,
    baseStats: stats,
    generationPrompt,
    moves: [
        { name: 'Tackle', power: 40, element: 'Normal' },
        { name: move1, power: 60, element: element },
    ]
});

export const dinomonData: DinomonCollection = {
    // Earth
    'Ankylo-rock': createDinomon('Ankylo-rock', 'Ankylo-rock', 'Earth', { hp: 80, attack: 50, defense: 90, speed: 20 }, 'A living fortress, its rocky armor is nearly impenetrable.', 'A sticker of a powerful Ankylo-rock, a dinosaur that is a living fortress with brown, rocky armor. It looks sturdy and impenetrable. White background.', 'Rock Throw'),
    'Terra-dactyl': createDinomon('Terra-dactyl', 'Terra-dactyl', 'Earth', { hp: 60, attack: 70, defense: 50, speed: 70 }, 'Soars through canyons, kicking up dust storms with its powerful wings.', 'A dynamic sticker of a Terra-dactyl soaring through a canyon, with powerful brown wings kicking up a dust storm. White background.', 'Stone Edge'),
    'Tricera-crag': createDinomon('Tricera-crag', 'Tricera-crag', 'Earth', { hp: 90, attack: 80, defense: 120, speed: 40 }, 'Its three horns are made of solid granite. It charges with the force of a landslide.', 'A charging Tricera-crag sticker, its three solid granite horns pointed forward, with the force of a landslide. White background.', 'Horn Drill'),
    'Geo-saurus': createDinomon('Geo-saurus', 'Geo-saurus', 'Earth', { hp: 120, attack: 70, defense: 80, speed: 30 }, 'Its thunderous steps cause tremors. Small mountains have formed in its footprints.', 'A sticker of a massive Geo-saurus, its thunderous steps causing the ground to tremor. White background.', 'Stomp'),

    // Fire
    'Pyra-raptor': createDinomon('Pyra-raptor', 'Pyra-raptor', 'Fire', { hp: 55, attack: 85, defense: 40, speed: 110 }, 'A swift hunter with claws that superheat upon striking, leaving trails of fire.', 'A dynamic sticker of a Pyra-raptor, a swift hunter dinosaur with fiery feathers and superheated claws leaving trails of fire, poised to strike. White background.', 'Ember'),
    'Volca-don': createDinomon('Volca-don', 'Volca-don', 'Fire', { hp: 70, attack: 60, defense: 60, speed: 60 }, 'It has a calm demeanor, but when angered, the vents on its back spew hot ash.', 'A sticker of a Volca-don, calm but with vents on its back spewing hot ash and embers, showing its anger. White background.', 'Flame Burst'),
    'Char-charodon': createDinomon('Char-charodon', 'Char-charodon', 'Fire', { hp: 80, attack: 120, defense: 70, speed: 80 }, 'Its charcoal-like hide is extremely hot to the touch. It bites with molten fury.', 'A sticker of a fearsome Char-charodon, its charcoal-like hide glowing hot, biting with molten fury. White background.', 'Incinerate'),
    'Spino-flare': createDinomon('Spino-flare', 'Spino-flare', 'Fire', { hp: 100, attack: 95, defense: 65, speed: 70 }, 'The sail on its back radiates intense heat, creating shimmering mirages around it.', 'A sticker of a Spino-flare, the large sail on its back radiating intense heat that creates a shimmering mirage. White background.', 'Flamethrower'),

    // Wind
    'Gale-imimus': createDinomon('Gale-imimus', 'Gale-imimus', 'Wind', { hp: 60, attack: 50, defense: 45, speed: 125 }, 'It runs so fast that it appears as a blur, leaving a powerful slipstream in its wake.', 'A sticker of a Gale-imimus running so fast it appears as a white and grey blur, leaving a slipstream of wind. White background.', 'Gust'),
    'Aero-dactylus': createDinomon('Aero-dactylus', 'Aero-dactylus', 'Wind', { hp: 75, attack: 80, defense: 65, speed: 100 }, 'Master of the skies, it can summon sharp gusts of wind with a single flap.', 'A sticker of an Aero-dactylus, master of the skies, summoning sharp gusts of wind with a single flap of its majestic wings. White background.', 'Air Cutter'),
    'Zephyr-rex': createDinomon('Zephyr-rex', 'Zephyr-rex', 'Wind', { hp: 90, attack: 110, defense: 80, speed: 95 }, 'Its roar is a deafening gale force wind that can strip trees of their leaves.', 'A sticker of a mighty Zephyr-rex letting out a roar that is a deafening gale force wind. White background.', 'Hurricane'),
    'Cyclone-ops': createDinomon('Cyclone-ops', 'Cyclone-ops', 'Wind', { hp: 110, attack: 70, defense: 90, speed: 50 }, 'The single eye of this beast is the calm center of a perpetual storm that surrounds it.', 'A sticker of a Cyclone-ops, its large, single eye the calm center of a perpetual swirling storm of wind. White background.', 'Tornado'),

    // Water
    'Aqua-saurus': createDinomon('Aqua-saurus', 'Aqua-saurus', 'Water', { hp: 95, attack: 75, defense: 80, speed: 50 }, 'A gentle giant of the seas, its song echoes through the deep ocean trenches.', 'A sticker of a gentle, giant Aqua-saurus, a blue plesiosaur-like creature of the deep seas. White background.', 'Water Gun'),
    'Mosa-tide': createDinomon('Mosa-tide', 'Mosa-tide', 'Water', { hp: 80, attack: 115, defense: 75, speed: 85 }, 'The apex predator of the ancient seas, it creates maelstroms when it hunts.', 'A sticker of a Mosa-tide, the apex predator of the ancient seas, creating a maelstrom as it hunts. White background.', 'Aqua Jet'),
    'Dilo-spout': createDinomon('Dilo-spout', 'Dilo-spout', 'Water', { hp: 60, attack: 90, defense: 55, speed: 95 }, 'It playfully shoots high-pressure jets of water from its mouth to stun prey.', 'A sticker of a playful Dilo-spout, a dinosaur shooting a high-pressure jet of water from its mouth. White background.', 'Bubble Beam'),
    'Stego-stream': createDinomon('Stego-stream', 'Stego-stream', 'Water', { hp: 90, attack: 65, defense: 105, speed: 40 }, 'The plates on its back ripple like flowing water and can unleash a wave of force.', 'A sticker of a Stego-stream, the plates on its back rippling like flowing blue water. White background.', 'Aqua Tail'),
    
    // Lightning
    'Electro-raptor': createDinomon('Electro-raptor', 'Electro-raptor', 'Lightning', { hp: 60, attack: 95, defense: 50, speed: 115 }, 'Its feathers crackle with static electricity. It attacks with lightning-fast strikes.', 'A sticker of an Electro-raptor, its yellow and black feathers crackling with static electricity as it strikes like lightning. White background.', 'Thunder Shock'),
    'Thundo-saurus': createDinomon('Thundo-saurus', 'Thundo-saurus', 'Lightning', { hp: 130, attack: 80, defense: 80, speed: 20 }, 'Known as the "Thunder Lizard" for the booming sound that follows its every move.', 'A sticker of a massive Thundo-saurus, the "Thunder Lizard", with electricity arcing across its back. White background.', 'Thunderbolt'),
    'Volta-tops': createDinomon('Volta-tops', 'Volta-tops', 'Lightning', { hp: 80, attack: 85, defense: 95, speed: 55 }, 'It channels atmospheric electricity through its horns, releasing it in powerful blasts.', 'A sticker of a Volta-tops channeling atmospheric electricity through its three prominent horns. White background.', 'Charge Beam'),
    'Zaptile': createDinomon('Zaptile', 'Zaptile', 'Lightning', { hp: 40, attack: 60, defense: 35, speed: 120 }, 'This tiny Dino-mon moves in a blur of yellow light, leaving a trail of sparks.', 'A sticker of a tiny Zaptile, moving in a blur of yellow light and leaving a trail of sparks. White background.', 'Volt Switch'),

    // Ice
    'Cryo-phosaurus': createDinomon('Cryo-phosaurus', 'Cryo-phosaurus', 'Ice', { hp: 70, attack: 95, defense: 60, speed: 90 }, 'It spits shards of razor-sharp ice, encasing its foes in a frozen prison.', 'A sticker of a Cryo-phosaurus spitting shards of razor-sharp ice from its mouth. White background.', 'Ice Shard'),
    'Glacio-don': createDinomon('Glacio-don', 'Glacio-don', 'Ice', { hp: 85, attack: 70, defense: 110, speed: 50 }, 'Its body is covered in a thick layer of permafrost, making it incredibly resilient.', 'A sticker of a Glacio-don, its body covered in a thick layer of blue and white permafrost, looking very resilient. White background.', 'Ice Beam'),
    'Frigi-rex': createDinomon('Frigi-rex', 'Frigi-rex', 'Ice', { hp: 100, attack: 115, defense: 80, speed: 65 }, 'The undisputed king of the frozen wastes. Its breath is a raging, sub-zero blizzard.', 'A sticker of the Frigi-rex, king of the frozen wastes, breathing a raging, sub-zero blizzard. White background.', 'Icicle Crash'),
    'Avalanche-stega': createDinomon('Avalanche-stega', 'Avalanche-stega', 'Ice', { hp: 90, attack: 80, defense: 115, speed: 35 }, 'The jagged, icy plates on its back can break off, starting a deadly avalanche.', 'A sticker of an Avalanche-stega, with jagged, icy plates on its back ready to break off. White background.', 'Ice Fang')
};