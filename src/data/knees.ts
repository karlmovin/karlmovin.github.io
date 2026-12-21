import type { Block } from "./workout";

const slow = (n: number) => ({
	sv: `Sänk dig ${n} sek`,
	en: `Lower for ${n} sec`,
});

export const blocks: Block[] = [
	{
		id: "k-quads",
		title: { sv: "Framsida lår", en: "Front of thigh" },
		items: [
			[
				{
					id: "k-slr",
					name: { sv: "Rakt benlyft", en: "Straight leg raise" },
					target: "2 × 10",
					cue: {
						sv: "Liggande, per ben. Spänn låret, håll 2 sek.",
						en: "Lying, per leg. Tighten thigh, hold 2 sec.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "k-wallsit",
					name: { sv: "Väggsitt", en: "Wall sit" },
					target: "3 × 20–40",
					cue: {
						sv: "Knäna ungefär 60–90°, rygg mot väggen.",
						en: "Knees about 60–90°, back on the wall.",
					},
					unit: "sec",
				},
			],
		],
	},
	{
		id: "k-control",
		title: { sv: "Kontroll i knäet", en: "Knee control" },
		items: [
			[
				{
					id: "k-stepdown",
					name: { sv: "Step-downs", en: "Step-downs" },
					target: "3 × 6–10",
					cue: {
						sv: "Per ben, sänk 4 sek. Knäet över tårna, inte inåt.",
						en: "Per leg, lower 4 sec. Knee over toes, not inward.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "k-chair",
					name: { sv: "Knäböj mot stol", en: "Chair squat" },
					target: "3 × 8–12",
					cue: slow(3),
					unit: "reps",
				},
			],
		],
	},
	{
		id: "k-hips",
		title: { sv: "Höft & skinkor", en: "Hips & glutes" },
		items: [
			[
				{
					id: "k-bridge",
					name: { sv: "Skinkbrygga", en: "Glute bridge" },
					target: "3 × 10–12",
					cue: { sv: "Tryck upp, håll 2 sek", en: "Push up, hold 2 sec" },
					unit: "reps",
				},
				{
					id: "k-bridge1",
					name: { sv: "Enbens skinkbrygga", en: "Single-leg bridge" },
					target: "3 × 6–10",
					cue: { sv: "Per ben, håll 2 sek", en: "Per leg, hold 2 sec" },
					unit: "reps",
				},
			],
			[
				{
					id: "k-sidelift",
					name: { sv: "Sidoliggande benlyft", en: "Side-lying leg raise" },
					target: "2 × 12",
					cue: {
						sv: "Per sida, lyft rakt upp, tårna framåt.",
						en: "Per side, lift straight up, toes forward.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "k-calves",
		title: { sv: "Vader", en: "Calves" },
		items: [
			[
				{
					id: "k-calves",
					name: { sv: "Vadhävningar", en: "Calf raises" },
					target: "3 × 10–15",
					cue: slow(3),
					unit: "reps",
				},
			],
		],
	},
	{
		id: "k-balance",
		title: { sv: "Balans", en: "Balance" },
		items: [
			[
				{
					id: "k-balance",
					name: { sv: "Stå på ett ben", en: "Single-leg stand" },
					target: "2 × 30",
					cue: {
						sv: "Per ben, lätt böjt knä. Svårare: blunda.",
						en: "Per leg, slightly bent knee. Harder: close eyes.",
					},
					unit: "sec",
				},
			],
		],
	},
];
