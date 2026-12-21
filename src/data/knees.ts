import type { Block } from "./workout";

export const blocks: Block[] = [
	{
		id: "k-mobility",
		title: { sv: "Rörlighet", en: "Mobility" },
		items: [
			[
				{
					id: "k-heelslide",
					name: { sv: "Hälglid", en: "Heel slides" },
					target: "2 × 10",
					cue: {
						sv: "Liggande, per ben. Dra hälen mot rumpan, sakta tillbaka.",
						en: "Lying, per leg. Slide heel toward glutes, slowly back.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "k-patella",
					name: { sv: "Knäskålsrörlighet", en: "Kneecap mobility" },
					target: "~1",
					cue: {
						sv: "Benet rakt och avslappnat. Flytta knäskålen försiktigt i sidled och upp/ner.",
						en: "Leg straight and relaxed. Gently move the kneecap sideways and up/down.",
					},
					unit: "min",
					track: false,
				},
			],
		],
	},
	{
		id: "k-extend",
		title: { sv: "Sträck", en: "Straighten" },
		items: [
			[
				{
					id: "k-quadset",
					name: { sv: "Tryck knäet i golvet", en: "Knee press" },
					target: "2 × 10",
					cue: {
						sv: "Liggande, handduk under knäet. Tryck ner, håll 5 sek.",
						en: "Lying, towel under the knee. Press down, hold 5 sec.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "k-seatedext",
					name: { sv: "Sittande knästräck", en: "Seated knee extension" },
					target: "2 × 10",
					cue: {
						sv: "Per ben. Sträck ut, håll 3 sek, sänk 4 sek.",
						en: "Per leg. Straighten, hold 3 sec, lower 4 sec.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "k-flex",
		title: { sv: "Böj", en: "Bend" },
		items: [
			[
				{
					id: "k-pronecurl",
					name: { sv: "Knäböj på mage", en: "Prone knee bend" },
					target: "2 × 10",
					cue: {
						sv: "Per ben. Böj hälen mot rumpan, sänk 4 sek.",
						en: "Per leg. Bend heel toward glutes, lower 4 sec.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "k-control",
		title: { sv: "Kontroll", en: "Control" },
		items: [
			[
				{
					id: "k-minisquat",
					name: { sv: "Liten knäböj", en: "Mini squat" },
					target: "2 × 10",
					cue: {
						sv: "Håll i en stol. Böj bara lite, knäna över tårna.",
						en: "Hold a chair. Bend only a little, knees over toes.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "k-balance",
					name: { sv: "Stå på ett ben", en: "Single-leg stand" },
					target: "2 × 30",
					cue: {
						sv: "Per ben, lätt böjt knä.",
						en: "Per leg, slightly bent knee.",
					},
					unit: "sec",
				},
			],
		],
	},
];
