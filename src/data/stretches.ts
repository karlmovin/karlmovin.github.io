import type { Translated } from "./i18n-helpers";

export type Stretch = {
	id: string;
	name: Translated;
	cue: Translated;
	/** Seconds per side (or in total if not unilateral) */
	secs: number;
	/** Done once per side */
	sides?: boolean;
	/** Included in the 2 minute version */
	quick?: boolean;
};

export const stretches: Stretch[] = [
	{
		id: "hip-flexor",
		name: { sv: "Höftböjare", en: "Hip flexor" },
		cue: {
			sv: "Knästående utfall. Skjut höften framåt, bålen upprätt.",
			en: "Kneeling lunge. Push hips forward, torso upright.",
		},
		secs: 20,
		sides: true,
		quick: true,
	},
	{
		id: "hamstring",
		name: { sv: "Baksida lår", en: "Hamstrings" },
		cue: {
			sv: "Hälen i golvet, rak rygg. Luta bröstet framåt.",
			en: "Heel on the floor, flat back. Lean chest forward.",
		},
		secs: 20,
		sides: true,
	},
	{
		id: "glutes",
		name: { sv: "Skinkor", en: "Glutes" },
		cue: {
			sv: "Sittande, fotleden över motsatta knät. Luta dig framåt.",
			en: "Seated, ankle over opposite knee. Lean forward.",
		},
		secs: 20,
		sides: true,
	},
	{
		id: "calves",
		name: { sv: "Vader", en: "Calves" },
		cue: {
			sv: "Händerna mot väggen, bakre hälen i golvet.",
			en: "Hands on a wall, back heel on the floor.",
		},
		secs: 20,
		sides: true,
	},
	{
		id: "chest",
		name: { sv: "Bröst", en: "Chest" },
		cue: {
			sv: "Underarmen mot dörrkarmen. Kliv fram tills det drar.",
			en: "Forearm on a doorframe. Step through until it pulls.",
		},
		secs: 30,
		quick: true,
	},
	{
		id: "thoracic",
		name: { sv: "Bröstrygg", en: "Upper back" },
		cue: {
			sv: "Katt–ko på alla fyra. Rund, sedan svanka, långsamt.",
			en: "Cat–cow on all fours. Round, then arch, slowly.",
		},
		secs: 30,
	},
	{
		id: "child",
		name: { sv: "Barnets position", en: "Child's pose" },
		cue: {
			sv: "Sätt dig på hälarna, armarna långt fram. Andas ner i ryggen.",
			en: "Sit back on your heels, arms far ahead. Breathe into your back.",
		},
		secs: 30,
		quick: true,
	},
	{
		id: "neck",
		name: { sv: "Nacke", en: "Neck" },
		cue: {
			sv: "Luta örat mot axeln. Sänk motsatt axel.",
			en: "Tilt ear toward shoulder. Drop the opposite shoulder.",
		},
		secs: 20,
		sides: true,
		quick: true,
	},
];

export const totalSecs = (list: Stretch[]) =>
	list.reduce((sum, s) => sum + s.secs * (s.sides ? 2 : 1), 0);
