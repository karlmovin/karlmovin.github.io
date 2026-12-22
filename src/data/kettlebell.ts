import type { Block } from "./workout";

/**
 * Based on:
 * - Nuffield Health, "5 essential kettlebell lifts for a great workout"
 * - BarBend, "The Complete Kettlebell Exercise Guide for Beginners"
 * - TRX, "How to Build a Kettlebell Workout for Beginners"
 * Order follows the sources: squat/hinge first, then swing, clean and press.
 * The sources give almost no set/rep numbers, so those are suggestions.
 */
export const blocks: Block[] = [
	{
		id: "kb-legs",
		title: { sv: "Ben", en: "Legs" },
		info: {
			sv: "Börja med goblet-knäböj och marklyft. Vikten på hälarna och ryggen neutral. Rundar ryggen sig är bjällran för tung eller så går du för djupt.",
			en: "Start with the goblet squat and deadlift. Weight on the heels, back neutral. If your back rounds, the bell is too heavy or you are going too deep.",
		},
		items: [
			[
				{
					id: "kb-goblet",
					name: { sv: "Goblet-knäböj", en: "Goblet squat" },
					target: "3 × 8–10",
					cue: {
						sv: "Bjällran mot bröstet, händerna på sidorna av handtaget.",
						en: "Bell at the chest, hands on the sides of the handle.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "kb-deadlift",
					name: { sv: "Marklyft", en: "Deadlift" },
					target: "3 × 8–10",
					cue: {
						sv: "Bjällran mellan fötterna, lång rygg. Kläm skinkorna överst.",
						en: "Bell between the feet, long back. Squeeze glutes at the top.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "kb-lunge",
					name: { sv: "Utfall", en: "Lunge" },
					target: "3 × 8",
					cue: {
						sv: "Per ben. Bjällran i goblet- eller rack-läge.",
						en: "Per leg. Bell in goblet or rack position.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "kb-swing",
		title: { sv: "Swing", en: "Swing" },
		info: {
			sv: "Lär dig marklyftet först. Swingen drivs av höften: skjut höften bakåt, sträck den sedan hårt framåt. Armarna bara håller i. Öka antalet först när tekniken sitter.",
			en: "Learn the deadlift first. The swing is driven by the hips: push them back, then snap them forward. The arms just hold on. Add reps only once the form is solid.",
		},
		items: [
			[
				{
					id: "kb-swing",
					name: { sv: "Swing (rysk)", en: "Swing (Russian)" },
					target: "3 × 10",
					cue: {
						sv: "Höften driver, bjällran upp till axelhöjd. Andas ut uppåt.",
						en: "Hips drive, bell up to shoulder height. Exhale on the way up.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "kb-press",
		title: { sv: "Clean & press", en: "Clean & press" },
		info: {
			sv: "Rack-läge: grip i handtagets böj, handleden rak, tummen mot bröstet och armbågen tätt mot revbenen. Lär dig det först, det är utgångsläget för pressen.",
			en: "Rack position: grip in the curve of the handle, wrist straight, thumb toward the chest and elbow tucked to the ribs. Learn it first, it is the start of the press.",
		},
		items: [
			[
				{
					id: "kb-clean",
					name: { sv: "Clean", en: "Clean" },
					target: "3 × 5",
					cue: {
						sv: "Per arm. Från golvet till rack-läge, nära kroppen.",
						en: "Per arm. Floor to rack position, close to the body.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "kb-press",
					name: { sv: "Press med en arm", en: "One-arm press" },
					target: "3 × 5",
					cue: {
						sv: "Per arm. Skinkor och mage spända, pressa rakt upp.",
						en: "Per arm. Glutes and abs tight, press straight up.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "kb-pull",
		title: { sv: "Drag & bära", en: "Pull & carry" },
		info: {
			sv: "Rodd: nästan parallell rygg mot golvet, skulderbladen ihop. Bärning tränar bålstabilitet och är lätt att glömma bort, men är en av de bästa övningarna.",
			en: "Row: back almost parallel to the floor, shoulder blades together. Carries train core stability and are easy to overlook, but are among the best moves.",
		},
		items: [
			[
				{
					id: "kb-row",
					name: { sv: "Rodd", en: "Row" },
					target: "3 × 8–10",
					cue: {
						sv: "Per arm. Dra armbågen mot höften, ryggen neutral.",
						en: "Per arm. Pull elbow to hip, back neutral.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "kb-carry",
					name: { sv: "Bärning", en: "Carry" },
					target: "3 × 30",
					cue: {
						sv: "Gå med en bjällra i handen, rak hållning. Byt hand.",
						en: "Walk with one bell in hand, tall posture. Switch hands.",
					},
					unit: "sec",
				},
			],
		],
	},
	{
		id: "kb-getup",
		title: {
			sv: "Turkish get-up (avancerad)",
			en: "Turkish get-up (advanced)",
		},
		info: {
			sv: "Nuffield klassar den som avancerad. Lär dig hela rörelsen utan vikt först. Hoppa över den tills övningarna ovan sitter.",
			en: "Nuffield rates it as advanced. Learn the whole sequence without weight first. Skip it until the moves above feel solid.",
		},
		items: [
			[
				{
					id: "kb-tgu",
					name: { sv: "Turkish get-up", en: "Turkish get-up" },
					target: "2 × 3",
					cue: {
						sv: "Per sida. Armen sträckt över axeln hela vägen.",
						en: "Per side. Arm straight over the shoulder throughout.",
					},
					unit: "reps",
				},
			],
		],
	},
];
