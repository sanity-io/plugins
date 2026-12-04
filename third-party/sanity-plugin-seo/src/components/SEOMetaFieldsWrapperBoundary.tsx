import React, { lazy, Suspense } from "react";
import type { ObjectInputProps } from "sanity";

const LazySEOMetaFieldsWrapper = lazy(() => import("./SEOMetaFieldsWrapper.lazy"));

export default function SEOMetaFieldsWrapperBoundary(props: ObjectInputProps) {
  return (
    <Suspense fallback={props.renderDefault(props)}>
      <LazySEOMetaFieldsWrapper {...props} />
    </Suspense>
  );
}
