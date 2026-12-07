import { lazy, Suspense } from 'react';
import { SlugInputProps } from 'sanity';

import { PageTreeConfig } from '../types';

export type SlugFieldProps = {
  config: PageTreeConfig;
} & SlugInputProps;

const SlugFieldLazy = lazy(() => import('./SlugFieldInner'));

export const SlugField = (props: SlugFieldProps) => (
  <Suspense fallback={null}>
    <SlugFieldLazy {...props} />
  </Suspense>
);
