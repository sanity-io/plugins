import {lazy, type ReactElement, Suspense} from "react";

import type {PathnameInputProps} from "../types";

const PathnameFieldComponentImplementation = lazy(
	() => import("./PathnameFieldComponentInner"),
);

export function PathnameFieldComponent(
	props: PathnameInputProps,
): ReactElement {
	return (
		<Suspense fallback={null}>
			<PathnameFieldComponentImplementation {...props} />
		</Suspense>
	);
}
