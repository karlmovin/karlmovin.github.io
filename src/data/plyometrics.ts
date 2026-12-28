import type { Block } from "./workout";

/**
 * Based on:
 * - HSS (Hospital for Special Surgery), "A Beginner's Guide to Plyometrics Workouts"
 *   Progression: landing first, then pogo jumps, depth drop, bodyweight jumps.
 * - Harvard Health, "Plyometrics: Three explosive exercises even beginners can try"
 *   Skater hops (5–15 reps × 1–3 sets), jump rope, forward-and-back hops.
 * Box jumps and hurdles are left out: both sources call them advanced.
 * Where the sources give no numbers, sets and reps are suggestions.
 */
export const blocks: Block[] = [
	{
		id: "p-land",
		title: { sv: "Landning först", en: "Landing first" },
		info: {
			sv: "HSS börjar alltid med landningen. Lär dig var du ska vara när du landar innan du hoppar. Knäna över skorna, hela foten i golvet.",
			en: "HSS always starts with landing. Learn where you should be when you land before you jump. Knees over your shoes, whole foot on the floor.",
		},
		items: [
			[
				{
					id: "p-dropsquat",
					name: { sv: "Drop squat", en: "Drop squat" },
					target: "2 × 5",
					cue: {
						sv: "Upp på tå, håll. Släpp ner i knäböj, knäna över skorna. Håll.",
						en: "Rise onto your toes, hold. Drop into a squat, knees over shoes. Hold.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "p-bounce",
		title: { sv: "Studsar", en: "Bounces" },
		info: {
			sv: "Studsa på trampdynorna för att öva på att ta emot kraften i fötter och ben. Hopprep ger korta markkontakter. Börja med 10–30 sekunder i taget om två minuter är för svårt, eller hoppa utan rep.",
			en: "Bounce on the balls of your feet to practice absorbing force. Jump rope gives short ground contacts. Start with 10–30 second segments if two minutes is too hard, or skip without a rope.",
		},
		items: [
			[
				{
					id: "p-pogo",
					name: { sv: "Pogo-hopp, två ben", en: "Pogo jumps, two legs" },
					target: "2 × 10",
					cue: {
						sv: "Små snabba studsar på trampdynorna. Låga hopp.",
						en: "Small quick bounces on the balls of your feet. Low jumps.",
					},
					unit: "reps",
				},
				{
					id: "p-pogo1",
					name: { sv: "Pogo-hopp, ett ben", en: "Pogo jumps, one leg" },
					target: "2 × 8",
					cue: {
						sv: "Per ben. Små studsar, håll balansen.",
						en: "Per leg. Small bounces, keep your balance.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "p-rope",
					name: { sv: "Hopprep", en: "Jump rope" },
					target: "3 × 20",
					cue: {
						sv: "Utan rep går också bra. Trasslar det: pausa och fortsätt.",
						en: "Without a rope works too. If it tangles: pause and continue.",
					},
					unit: "sec",
				},
			],
		],
	},
	{
		id: "p-direction",
		title: { sv: "Hopp åt sidan och framåt", en: "Side and forward hops" },
		info: {
			sv: "Harvard anger 5–15 reps per set och 1–3 set för skridskohoppen, med vila mellan seten. Gör det lättare med kortare hopp nära golvet. Runda inte axlarna framåt.",
			en: "Harvard lists 5–15 reps per set and 1–3 sets for skater hops, resting between sets. Make it easier with shorter hops close to the floor. Do not round your shoulders forward.",
		},
		items: [
			[
				{
					id: "p-skater",
					name: { sv: "Skridskohopp", en: "Skater hops" },
					target: "2 × 8",
					cue: {
						sv: "Hoppa åt sidan, landa på ett ben och sedan det andra. En rep = båda hållen.",
						en: "Leap sideways, land on one foot then the other. One rep = both directions.",
					},
					unit: "reps",
				},
			],
			[
				{
					id: "p-fwdback",
					name: { sv: "Hopp fram och tillbaka", en: "Forward-and-back hops" },
					target: "2 × 8",
					cue: {
						sv: "Fötterna ihop, hoppa 30–60 cm fram, vänd, hoppa tillbaka. En rep = fram och tillbaka.",
						en: "Feet together, hop 1–2 ft forward, turn, hop back. One rep = there and back.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "p-drop",
		title: { sv: "Nedsteg från låda", en: "Depth drop" },
		info: {
			sv: "Nästa steg enligt HSS: stå på en låda 20–30 cm hög, kliv av och landa i knäböj. Rörelsen är dynamisk men lugn, så du lär dig ta emot kraften. Landa tyst.",
			en: "Next step per HSS: stand on a box 8–12 inches (20–30 cm) high, step off and land in a squat. It is dynamic but low intensity, so you learn to absorb force. Land quietly.",
		},
		items: [
			[
				{
					id: "p-depthdrop",
					name: { sv: "Nedsteg och landning", en: "Step-off landing" },
					target: "2 × 5",
					cue: {
						sv: "Kliv av (hoppa inte), landa mjukt i knäböj, håll.",
						en: "Step off (do not jump), land softly in a squat, hold.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "p-jumps",
		title: { sv: "Hopp med kroppsvikt", en: "Bodyweight jumps" },
		info: {
			sv: "Först när landningen sitter. HSS nämner squat jump, tuck jump och enbenshopp, utan redskap. Lådhopp och hinderhopp kommer senare och är avancerade enligt båda källorna.",
			en: "Only once landing feels solid. HSS lists squat jumps, tuck jumps and single-leg jumps, with no equipment. Box jumps and hurdles come later and are advanced per both sources.",
		},
		items: [
			[
				{
					id: "p-squatjump",
					name: { sv: "Squat jump", en: "Squat jump" },
					target: "3 × 5",
					cue: {
						sv: "Knäböj, hoppa upp, landa tyst i knäböj.",
						en: "Squat, jump up, land quietly in a squat.",
					},
					unit: "reps",
				},
				{
					id: "p-tuck",
					name: { sv: "Tuck jump", en: "Tuck jump" },
					target: "3 × 4",
					cue: {
						sv: "Hoppa och dra upp knäna mot bröstet. Landa mjukt.",
						en: "Jump and pull the knees toward your chest. Land softly.",
					},
					unit: "reps",
				},
				{
					id: "p-single",
					name: { sv: "Enbenshopp", en: "Single-leg jump" },
					target: "3 × 4",
					cue: {
						sv: "Per ben. Litet hopp, landa stadigt på samma fot.",
						en: "Per leg. Small jump, land steadily on the same foot.",
					},
					unit: "reps",
				},
			],
		],
	},
	{
		id: "p-upper",
		title: { sv: "Överkropp (valfri)", en: "Upper body (optional)" },
		info: {
			sv: "HSS påminner om att plyometrics också finns för överkroppen: kast och slag. Kräver en medicinboll. Kan göras samma dag som benträning.",
			en: "HSS reminds us plyometrics also exist for the upper body: throws and slams. Needs a medicine ball. Can be done on the same day as lower-body work.",
		},
		items: [
			[
				{
					id: "p-slam",
					name: { sv: "Medicinbollsslam", en: "Medicine ball slam" },
					target: "2 × 8",
					cue: {
						sv: "Lyft bollen över huvudet, slå den hårt i golvet.",
						en: "Lift the ball overhead, slam it hard into the floor.",
					},
					unit: "reps",
				},
			],
		],
	},
];
