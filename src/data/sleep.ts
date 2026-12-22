import type { Translated } from "./i18n-helpers";

/**
 * Based on Healthline, "How to Fall Asleep in 10, 60, or 120 Seconds".
 * The article notes that several of these methods have limited scientific
 * support; the page says so.
 */

export type Phase = {
	id: string;
	label: Translated;
	secs: number;
	/** Circle size at the end of the phase (0.5 = small, 1 = large) */
	scale: number;
};

/** 4-7-8 breathing (Dr. Andrew Weil), four full cycles. */
export const breathing = {
	cycles: 4,
	intro: {
		sv: "Tungspetsen mot gommen bakom framtänderna, hela tiden. Blås ut med ett svischande ljud.",
		en: "Keep the tip of your tongue on the roof of your mouth behind your front teeth the whole time. Exhale with a whoosh sound.",
	} satisfies Translated,
	phases: [
		{
			id: "in",
			label: { sv: "Andas in genom näsan", en: "Breathe in through your nose" },
			secs: 4,
			scale: 1,
		},
		{
			id: "hold",
			label: { sv: "Håll andan", en: "Hold your breath" },
			secs: 7,
			scale: 1,
		},
		{
			id: "out",
			label: {
				sv: "Andas ut genom munnen",
				en: "Breathe out through your mouth",
			},
			secs: 8,
			scale: 0.5,
		},
	] satisfies Phase[],
};

/** Progressive muscle relaxation: tense 5 s, release 10 s, head to toe. */
export const relaxation = {
	tenseSecs: 5,
	relaxSecs: 10,
	intro: {
		sv: "Spänn muskeln, men utan att anstränga dig. Släpp sedan och känn spänningen rinna av.",
		en: "Tense the muscle without straining. Then let go and feel the tension drain away.",
	} satisfies Translated,
	groups: [
		{
			id: "brow",
			name: {
				sv: "Höj ögonbrynen så högt du kan",
				en: "Raise your eyebrows as high as you can",
			},
		},
		{ id: "smile", name: { sv: "Le brett", en: "Smile widely" } },
		{
			id: "eyes",
			name: { sv: "Kisa med slutna ögon", en: "Squint with your eyes shut" },
		},
		{
			id: "neck",
			name: {
				sv: "Tippa huvudet lätt bakåt",
				en: "Tilt your head slightly back",
			},
		},
		{ id: "arms", name: { sv: "Spänn armarna", en: "Tense your arms" } },
		{ id: "chest", name: { sv: "Spänn bröstet", en: "Tense your chest" } },
		{ id: "thighs", name: { sv: "Spänn låren", en: "Tense your thighs" } },
		{
			id: "feet",
			name: { sv: "Spänn vader och fötter", en: "Tense calves and feet" },
		},
	] satisfies { id: string; name: Translated }[],
};

export const military: Translated[] = [
	{
		sv: "Slappna av i hela ansiktet, även musklerna inne i munnen.",
		en: "Relax your whole face, including the muscles inside your mouth.",
	},
	{
		sv: "Sänk axlarna och låt händerna falla längs sidorna.",
		en: "Drop your shoulders and let your hands fall to your sides.",
	},
	{
		sv: "Andas ut och slappna av i bröstet.",
		en: "Exhale and relax your chest.",
	},
	{
		sv: "Slappna av i ben, lår och vader.",
		en: "Relax your legs, thighs and calves.",
	},
	{
		sv: "Töm tankarna i 10 sekunder genom att föreställa dig en lugn plats.",
		en: "Clear your mind for 10 seconds by imagining a calm scene.",
	},
	{
		sv: "Funkar det inte: säg ”tänk inte” om och om igen i 10 sekunder.",
		en: "If that doesn't work, repeat “don't think” for 10 seconds.",
	},
];

export const calmPlace: Translated = {
	sv: "Tänk dig en lugn plats och allt som hör till: ett vattenfall, ljudet av porlande vatten, doften av fuktig mossa. Låt bilden fylla huvudet så att oro inte får plats. Hoppa över att räkna om det känns för aktivt.",
	en: "Picture a serene place and everything that goes with it: a waterfall, the sound of rushing water, the smell of damp moss. Let the image fill your head so worries have no room. Skip counting if it feels too busy.",
};

export const prep: Translated[] = [
	{
		sv: "Rutiner: samma läggtid och skärmar av.",
		en: "Routine: a regular bedtime and screens off.",
	},
	{
		sv: "Ett bekvämt, tyst och mörkt sovrum.",
		en: "A comfortable, quiet, dark bedroom.",
	},
	{
		sv: "På dagen: dagsljus, rörelse och mindre koffein.",
		en: "In the daytime: daylight, exercise and less caffeine.",
	},
];

export const more: { id: string; title: Translated; text: Translated }[] = [
	{
		id: "paradox",
		title: { sv: "Håll dig vaken med flit", en: "Stay awake on purpose" },
		text: {
			sv: "Säg till dig själv att du ska hålla dig vaken. Det kan minska prestationsångesten kring att somna. Forskningen är begränsad.",
			en: "Tell yourself to stay awake. It may reduce the performance anxiety around falling asleep. Research is limited.",
		},
	},
	{
		id: "acupressure",
		title: { sv: "Akupressur", en: "Acupressure" },
		text: {
			sv: "Spirit gate: håligheten under handflatan på lillfingersidan. Inner frontier gate: tre fingerbredder ner från handledsvecket, mellan de två senorna. Wind pool: tummarna där nacken möter skallbasen. Tryck fast i cirklar eller upp och ner, 2–3 minuter per punkt. Effekten är liten och bevisen begränsade.",
			en: "Spirit gate: the hollow under the palm on the pinky side. Inner frontier gate: three finger-widths down from the wrist crease, between the two tendons. Wind pool: thumbs where the neck meets the base of the skull. Press firmly in circles or up and down, 2–3 minutes per point. The effect is small and the evidence limited.",
		},
	},
];
