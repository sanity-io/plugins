import { lazy, Suspense } from 'react';
import { StringFieldProps } from 'sanity';

import { PageTreeConfig } from '../types';

export type ComputedSlugInputProps = {
  config: PageTreeConfig;
} & StringFieldProps;

const ComputedSlugInputLazy = lazy(() => import('./ComputedSlugFieldInner'));

const ComputedSlugInput = (props: ComputedSlugInputProps) => (
  <Suspense fallback={null}>
    <ComputedSlugInputLazy {...props} />
  </Suspense>
);

export default ComputedSlugInput;
