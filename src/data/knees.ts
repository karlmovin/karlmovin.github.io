import type { Block } from "./workout";

/**
 * Based on:
 * - The Charlotte Athlete, "How to Bulletproof Your Knees"
 * - Sports Rehab Expert, "Bulletproof Knees Blueprint"
 * Simplified to bodyweight/no equipment. Reps and holds follow the blueprint
 * where it gives numbers; the article gives none, so those are suggestions.
 */
export const blocks: Block[] = [
	{
		id: "k-ankle",
		title: { sv: "Fot & vrist", en: "Foot & ankle" },
		info: {
			sv: "Stela eller svaga vrister gör att knäet får ta över jobbet. Tibialis stärker framsidan av underbenet. Vadhävningen på stortån stärker och töjer vaden samtidigt.",
			en: "Stiff or weak ankles make the knee pick up the slack. Tibialis raises strengthen the front of the shin. The big toe calf raise strengthens and stretches the calf at once.",
		},
		items: [
			[
				{
					id: "k-tibialis",
					name: { sv: "Tibialis-lyft", en: "Tibialis raises" },
					target: "2 × 15",
					cue: {
						sv: "Rygg mot vägg, fötterna en fotlängd ut. Lyft tårna mot skenbenen.",
						en: "Back on a wall, feet a foot-length out. Lift toes toward shins.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "k-bigtoe",
					name: { sv: "Vadhävning på stortån", en: "Big toe calf raise" },
					target: "2 × 10",
					cue: {
						sv: "Per ben. Framfoten på en kant, hälen nere. Pressa upp, sänk 3 sek.",
						en: "Per leg. Forefoot on an edge, heel low. Push up, lower 3 sec.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "k-hip",
		title: { sv: "Höft", en: "Hip" },
		info: {
			sv: "Sitter du mycket blir höften stel och skinkorna svaga, och då faller knäet lätt inåt. Rörlighet plus skinkstyrka ger knäet bättre kontroll.",
			en: "Sitting a lot stiffens the hip and weakens the glutes, so the knee tends to fall inward. Mobility plus glute strength gives the knee better control.",
		},
		items: [
			[
				{
					id: "k-hiprock",
					name: { sv: "Höftgungning", en: "Hip rocks" },
					target: "~1",
					cue: {
						sv: "Fyrfota, knäna brett. Gunga bakåt mot hälarna, håll 2 sek.",
						en: "On all fours, knees wide. Rock back toward heels, hold 2 sec.",
					},
					unit: "min",
					track: false,
				},
			],
			[
				{
					id: "k-clam",
					name: { sv: "Väggmussla", en: "Wall clamshell" },
					target: "3 × 10",
					cue: {
						sv: "Per sida. Rygg och hälar mot väggen. Lyft övre knäet, hälarna ihop.",
						en: "Per side. Back and heels on the wall. Lift top knee, heels together.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "k-rdl",
					name: { sv: "Enbens marklyft", en: "Single-leg RDL" },
					target: "3 × 6–8",
					cue: {
						sv: "Per ben. Fram med överkroppen, bakre benet rakt bak. Knäet inte inåt.",
						en: "Per leg. Hinge forward, back leg straight behind. Knee not inward.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "k-iso",
		title: { sv: "Hålla (isometrisk)", en: "Holds (isometric)" },
		info: {
			sv: "Statiska håll bygger styrka i de vinklar knäet har när du går och springer. Källan räknar med att de är milda nog att göra varje dag.",
			en: "Static holds build strength in the knee angles you use when walking and running. The source treats them as gentle enough to do every day.",
		},
		items: [
			[
				{
					id: "k-hover",
					name: { sv: "Häl-hover", en: "Heel hover" },
					target: "3 × 10",
					cue: {
						sv: "Halvböjd, vikten på framfötterna, hälarna lyfta. Bygg upp till 6 set.",
						en: "Half bent, weight on forefeet, heels lifted. Build up to 6 sets.",
					},
					unit: "sec",
				},
			],
			[
				{
					id: "k-heelbridge",
					name: { sv: "Brygga med lyfta hälar", en: "Heel-raise bridge" },
					target: "2 × 15–60",
					cue: {
						sv: "Liggande, höften uppe, hälarna lyfta. Håll.",
						en: "Lying, hips up, heels lifted. Hold.",
					},
					unit: "sec",
				},
			],
		],
	},
	{
		id: "k-squat",
		title: { sv: "Knäböj", en: "Squat" },
		info: {
			sv: "Träna full rörelse. Det är normalt att knäna går fram över tårna, så länge de inte faller inåt. Börja med stol och gå vidare när det är smärtfritt.",
			en: "Train the full range. It is normal for knees to travel over the toes as long as they do not fall inward. Start with the chair and progress when pain-free.",
		},
		items: [
			[
				{
					id: "k-boxsquat",
					name: { sv: "Knäböj till stol", en: "Squat to chair" },
					target: "3 × 5–10",
					cue: {
						sv: "Sätt dig, res dig. Knäna fram över tårna, inte inåt.",
						en: "Sit down, stand up. Knees forward over toes, not inward.",
					},
					unit: "reps",
				},
				{
					id: "k-squat",
					name: { sv: "Knäböj", en: "Squat" },
					target: "3 × 5–10",
					cue: {
						sv: "Full rörelse, långsamt ner. Knäna fram över tårna, inte inåt.",
						en: "Full range, slowly down. Knees forward over toes, not inward.",
					},
					unit: "reps",
				},
				{
					id: "k-heelsquat",
					name: { sv: "Knäböj, hälarna upphöjda", en: "Heels-elevated squat" },
					target: "3 × 5–10",
					cue: {
						sv: "Hälarna på en bok eller platta. Full rörelse, långsamt ner.",
						en: "Heels on a book or plate. Full range, slowly down.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "k-lunge",
		title: { sv: "Utfall", en: "Lunge" },
		info: {
			sv: "Utfall belastar knäet mer än knäböj eftersom det nästan är en enbensövning. Börja med kroppsvikt och öka först när det känns grönt.",
			en: "Lunges load the knee more than squats since they are close to single-leg work. Start with bodyweight and only add load when it feels green.",
		},
		items: [
			[
				{
					id: "k-lunge",
					name: { sv: "Bakåtutfall", en: "Reverse lunge" },
					target: "3 × 5–10",
					cue: {
						sv: "Per ben. Kliv bakåt, sänk 3 sek. Främre knäet över tårna.",
						en: "Per leg. Step back, lower 3 sec. Front knee over toes.",
					},
					unit: "reps",
				},
			],
		],
	},
];
