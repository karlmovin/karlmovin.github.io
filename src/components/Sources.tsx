import { useTranslation } from "react-i18next";

export type Source = { href: string; label: string };

/** Source links with a short note, shown below an exercise log. */
export default function Sources({
	sources,
	note,
}: {
	sources: Source[];
	note: string;
}) {
	const { t } = useTranslation();
	return (
		<section className="mt-8 text-sm text-gray-600 dark:text-gray-400">
			<h2 className="font-semibold text-gray-900 dark:text-white mb-1">
				{t("workout.sources")}
			</h2>
			<ul className="space-y-1 mb-2">
				{sources.map((s) => (
					<li key={s.href}>
						<a
							href={s.href}
							target="_blank"
							rel="noopener noreferrer"
							className="text-blue-700 dark:text-blue-300 underline"
						>
							{s.label}
						</a>
					</li>
				))}
			</ul>
			<p>{note}</p>
		</section>
	);
}
