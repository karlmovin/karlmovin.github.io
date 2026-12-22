import type { Block } from "./workout";

/**
 * Based on:
 * - REP Fitness, "Sandbag Workout"
 * - BOXROX, "How To Train Your Entire Body with a Sandbag"
 * - Garage Gym Reviews, "Best Sandbag Workouts"
 * Sets and reps follow the sources where they give numbers (REP: 3–5 × 3–6 for
 * lifts, 3–4 × 8–12 for rows/lunges; BOXROX: 3 × 8–12 for presses/lunges).
 */
export const blocks: Block[] = [
	{
		id: "sb-lift",
		title: { sv: "Lyft från golv", en: "Lifts from the floor" },
		info: {
			sv: "Säcken mitt över fötterna. Gör dig stark i höften, spänn dig och tryck golvet ifrån dig. Svårt att greppa? Skopa upp säcken med händerna under. REP föreslår 3–5 set × 3–6 reps med 1–3 reps kvar.",
			en: "Bag centered over the feet. Hinge, brace and push the floor away. Hard to grip? Scoop the bag with your hands underneath. REP suggests 3–5 sets × 3–6 reps with 1–3 reps in reserve.",
		},
		items: [
			[
				{
					id: "sb-deadlift",
					name: { sv: "Marklyft", en: "Deadlift" },
					target: "3 × 5",
					cue: {
						sv: "Platt rygg, tryck golvet ifrån dig, stå upp rak.",
						en: "Flat back, drive the floor away, stand tall.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "sb-clean",
					name: { sv: "Clean till bröstet", en: "Clean to chest" },
					target: "3 × 5",
					cue: {
						sv: "Höften slår upp säcken. Håll den nära kroppen.",
						en: "Hips pop the bag up. Keep it close to the body.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "sb-legs",
		title: { sv: "Knäböj & utfall", en: "Squat & lunge" },
		info: {
			sv: "Säcken framför kroppen eller i ett björnkram håller tyngdpunkten nära och ryggen rak. Knäna följer tårna.",
			en: "Holding the bag in front or in a bear hug keeps the weight close and the torso upright. Knees track over the toes.",
		},
		items: [
			[
				{
					id: "sb-squat",
					name: { sv: "Björnkram-knäböj", en: "Bear-hug squat" },
					target: "3 × 6–10",
					cue: {
						sv: "Armbågarna in, bröstet upp, hälarna i golvet.",
						en: "Elbows in, chest up, heels down.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "sb-lunge",
					name: { sv: "Utfall", en: "Lunge" },
					target: "3 × 8",
					cue: {
						sv: "Per ben. Säcken på bröstet eller över ena axeln.",
						en: "Per leg. Bag at the chest or over one shoulder.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "sb-press",
		title: { sv: "Press", en: "Press" },
		info: {
			sv: "Stående press är instabilare än med skivstång: ta ett djupt andetag, spänn mage och sidor. Golvpress är ett lugnare alternativ.",
			en: "A standing press is less stable than with a barbell: take a deep breath and brace abs and obliques. The floor press is a calmer alternative.",
		},
		items: [
			[
				{
					id: "sb-press",
					name: { sv: "Press över huvudet", en: "Overhead press" },
					target: "3 × 8–10",
					cue: {
						sv: "Från bröstet, sträck armarna helt. Sänk under kontroll.",
						en: "From the chest, fully extend the arms. Lower with control.",
					},
					unit: "reps",
				},
				{
					id: "sb-floorpress",
					name: { sv: "Golvpress", en: "Floor press" },
					target: "3 × 10–12",
					cue: {
						sv: "Liggande, knäna böjda. Pressa upp, sänk sakta.",
						en: "Lying, knees bent. Press up, lower slowly.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "sb-row",
		title: { sv: "Drag", en: "Pull" },
		info: {
			sv: "Rodd tränar ryggen och förstärker ett starkt höftläge. Nacken neutral, pausa kort uppe.",
			en: "Rows work the back and reinforce a strong hinge. Neck neutral, pause briefly at the top.",
		},
		items: [
			[
				{
					id: "sb-row",
					name: { sv: "Rodd", en: "Row" },
					target: "3 × 8–12",
					cue: {
						sv: "Platt rygg. Armbågarna mot höfterna, sänk under kontroll.",
						en: "Flat back. Elbows to hips, lower with control.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "sb-carry",
		title: { sv: "Bära", en: "Carry" },
		info: {
			sv: "Krama säcken och håll i själva säcken, inte i handtagen, så arbetar grepp och bål mer. REP anger 40–80 m per vända för vana, börja kortare.",
			en: "Hug the bag and hold the bag itself, not the handles, so grip and core work harder. REP lists 40–80 m per trip for experienced lifters, so start shorter.",
		},
		items: [
			[
				{
					id: "sb-carry",
					name: { sv: "Björnkram-bärning", en: "Bear-hug carry" },
					target: "3 × 20–40",
					cue: {
						sv: "Revbenen nere, små tysta steg. Vänd försiktigt.",
						en: "Ribs down, small quiet steps. Turn carefully.",
					},
					unit: "m",
				},
			],
		],
	},
	{
		id: "sb-core",
		title: { sv: "Mage", en: "Core" },
		info: {
			sv: "Håll plankan stabil och höfterna stilla medan armen drar säcken. Valfri, gör den om du har ork kvar.",
			en: "Keep the plank steady and hips still while the arm drags the bag. Optional, do it if you have energy left.",
		},
		items: [
			[
				{
					id: "sb-plankdrag",
					name: { sv: "Plankdrag", en: "Plank drag" },
					target: "3 × 8–10",
					cue: {
						sv: "Per sida. Dra säcken under dig till andra sidan.",
						en: "Per side. Drag the bag under you to the other side.",
					},
					unit: "reps",
				},
			],
		],
	},
];
