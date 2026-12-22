import type { ReactNode } from "react";

/** Collapsed explanation shown above an exercise log. */
export default function InfoBox({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	return (
		<details className="mb-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm p-3 text-sm text-gray-600 dark:text-gray-400">
			<summary className="cursor-pointer font-medium text-gray-800 dark:text-gray-200">
				{title}
			</summary>
			<p className="mt-2">{children}</p>
		</details>
	);
}
