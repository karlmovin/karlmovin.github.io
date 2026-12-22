import type { Translated } from "./i18n-helpers";

export type Unit = "reps" | "sec" | "min" | "m";

export type Variant = {
	id: string;
	name: Translated;
	/** Short target, e.g. "3 × 5–8" */
	target: string;
	/** One short cue */
	cue?: Translated;
	unit: Unit;
	/** false = just do it, nothing to log */
	track?: boolean;
};

/** One row in a block. More than one variant = "pick one". */
export type Item = Variant[];

export type Block = {
	id: string;
	title: Translated;
	/** Optional short explanation, shown in a collapsed "more info" */
	info?: Translated;
	items: Item[];
};

const slow = (n: number): Translated => ({
	sv: `Sänk dig ${n} sek`,
	en: `Lower for ${n} sec`,
});

export const blocks: Block[] = [
	{
		id: "hang",
		title: { sv: "Pull-ups & häng", en: "Pull-ups & hangs" },
		items: [
			[
				{
					id: "pullups",
					name: { sv: "Pull-ups", en: "Pull-ups" },
					target: "3 × 3–6",
					cue: {
						sv: "Hoppa upp, sänk dig 4 sek",
						en: "Jump up, lower for 4 sec",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "deadhang",
					name: { sv: "Dead hang", en: "Dead hang" },
					target: "2 × 20–40",
					cue: {
						sv: "Axlarna nere, andas lugnt",
						en: "Shoulders down, breathe",
					},
					unit: "sec",
				},
			],
			[
				{
					id: "hangknee",
					name: { sv: "Dead hang med knälyft", en: "Dead hang knee raises" },
					target: "2 × 6–10",
					cue: { sv: "Sakta ner igen", en: "Slowly back down" },
					unit: "reps",
				},
			],
		],
	},
	{
		id: "legs-core",
		title: { sv: "Ben & bålstabilitet", en: "Legs & core" },
		items: [
			[
				{
					id: "lunges",
					name: { sv: "Lunges", en: "Lunges" },
					target: "3 × 8–10",
					cue: { sv: "Per ben, 3 sek ner", en: "Per leg, 3 sec down" },
					unit: "reps",
				},
			],
			[
				{
					id: "climbers",
					name: { sv: "Mountain climbers", en: "Mountain climbers" },
					target: "2 × 30",
					cue: { sv: "Jämn takt", en: "Steady pace" },
					unit: "sec",
				},
			],
		],
	},
	{
		id: "push-core",
		title: { sv: "Axlar & sida", en: "Shoulders & side" },
		items: [
			[
				{
					id: "pike",
					name: { sv: "Pike push-ups", en: "Pike push-ups" },
					target: "3 × 5–8",
					cue: slow(3),
					unit: "reps",
				},
			],
			[
				{
					id: "starfish",
					name: {
						sv: "Sidoplanka med starfish",
						en: "Side plank with starfish",
					},
					target: "2 × 20–30",
					cue: { sv: "Per sida", en: "Per side" },
					unit: "sec",
				},
			],
		],
	},
	{
		id: "pull-hamstring",
		title: { sv: "Drag & baksida lår", en: "Pull & hamstrings" },
		items: [
			[
				{
					id: "rows",
					name: { sv: "Horisontella pull-ups", en: "Inverted rows" },
					target: "3 × 6–10",
					cue: slow(3),
					unit: "reps",
				},
			],
			[
				{
					id: "hamcurl",
					name: { sv: "Hamstring curls", en: "Hamstring curls" },
					target: "3 × 6–10",
					cue: { sv: "Sakta ut, 4 sek", en: "Slowly out, 4 sec" },
					unit: "reps",
				},
			],
		],
	},
	{
		id: "burpees",
		title: { sv: "Burpees", en: "Burpees" },
		items: [
			[
				{
					id: "burpees",
					name: { sv: "Burpees", en: "Burpees" },
					target: "3 × 5–8",
					cue: { sv: "Lugnt, ingen jakt", en: "Easy, no rush" },
					unit: "reps",
				},
			],
		],
	},
	{
		id: "press",
		title: { sv: "Press", en: "Press" },
		items: [
			[
				{
					id: "pushups",
					name: { sv: "Armhävningar", en: "Push-ups" },
					target: "3 × 6–10",
					cue: slow(3),
					unit: "reps",
				},
				{
					id: "dips",
					name: { sv: "Dips", en: "Dips" },
					target: "3 × 5–8",
					cue: slow(3),
					unit: "reps",
				},
			],
		],
	},
	{
		id: "single-leg",
		title: { sv: "Enbens-styrka & vader", en: "Single-leg & calves" },
		items: [
			[
				{
					id: "pistol",
					name: { sv: "Knäböj på ett ben", en: "Single-leg squat" },
					target: "3 × 5–8",
					cue: { sv: "Per ben, sänk 3 sek", en: "Per leg, lower 3 sec" },
					unit: "reps",
				},
				{
					id: "bulgarian",
					name: { sv: "Bulgarian split squat", en: "Bulgarian split squat" },
					target: "3 × 6–10",
					cue: { sv: "Per ben, sänk 3 sek", en: "Per leg, lower 3 sec" },
					unit: "reps",
				},
				{
					id: "stepups",
					name: { sv: "Step-ups", en: "Step-ups" },
					target: "3 × 8–10",
					cue: { sv: "Per ben, sänk 3 sek", en: "Per leg, lower 3 sec" },
					unit: "reps",
				},
			],
			[
				{
					id: "calves",
					name: { sv: "Vadhävningar", en: "Calf raises" },
					target: "3 × 10–15",
					cue: { sv: "Sänk 3 sek", en: "Lower 3 sec" },
					unit: "reps",
				},
			],
		],
	},
	{
		id: "mobility",
		title: { sv: "Rörlighet · 5 min", en: "Mobility · 5 min" },
		items: [
			[
				{
					id: "mob-hips",
					name: { sv: "Höfter", en: "Hips" },
					target: "~1,5",
					cue: { sv: "90/90 eller djup knäböj", en: "90/90 or deep squat" },
					unit: "min",
					track: false,
				},
			],
			[
				{
					id: "mob-spine",
					name: { sv: "Bröstrygg", en: "Thoracic spine" },
					target: "~1,5",
					cue: { sv: "Rotation i sidoläge", en: "Side-lying rotation" },
					unit: "min",
					track: false,
				},
			],
			[
				{
					id: "mob-shoulders",
					name: { sv: "Axlar", en: "Shoulders" },
					target: "~1,5",
					cue: { sv: "Armcirklar, hänga i stång", en: "Arm circles, bar hang" },
					unit: "min",
					track: false,
				},
			],
		],
	},
	{
		id: "cardio",
		title: { sv: "Kondition · 1–2 ggr/vecka", en: "Cardio · 1–2×/week" },
		items: [
			[
				{
					id: "walk",
					name: { sv: "Promenad", en: "Walk" },
					target: "30–45",
					cue: { sv: "Lugnt, du ska kunna prata", en: "Easy, you can talk" },
					unit: "min",
				},
				{
					id: "run",
					name: { sv: "Löpning", en: "Run" },
					target: "30–45",
					cue: { sv: "Lugnt, du ska kunna prata", en: "Easy, you can talk" },
					unit: "min",
				},
				{
					id: "bike",
					name: { sv: "Cykling", en: "Cycling" },
					target: "30–45",
					cue: { sv: "Lugnt, du ska kunna prata", en: "Easy, you can talk" },
					unit: "min",
				},
			],
		],
	},
];
