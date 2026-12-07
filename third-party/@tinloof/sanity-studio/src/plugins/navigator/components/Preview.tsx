import React, {lazy, Suspense} from "react";

import type {FolderTreeNode, TreeNode} from "../../../types";

const PreviewElementImplementation = lazy(() => import("./PreviewInner"));

const PreviewElement = React.memo(function PreviewElement(props: {
	item: Exclude<TreeNode, FolderTreeNode>; // Only accepts a PageTreeNode, FolderTreeNode is forbidden
	type: "media" | "title" | "subtitle";
	fallback?: React.ReactNode | string;
}): React.ReactNode {
	return (
		<Suspense fallback={props.fallback ?? null}>
			<PreviewElementImplementation {...props} />
		</Suspense>
	);
});

export {PreviewElement};
