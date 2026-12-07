import { lazy, Suspense } from 'react';
import { ObjectFieldProps, ReferenceValue } from 'sanity';

import { PageTreeConfig } from '../types';

export type PageTreeFieldProps = ObjectFieldProps<ReferenceValue> & {
  config: PageTreeConfig;
  hideActions?: boolean;
  mode?: 'select-parent' | 'select-page';
  inputProps: { schemaType: { to?: { name: string }[] } };
};

const PageTreeFieldLazy = lazy(() => import('./PageTreeFieldInner'));

export const PageTreeField = (props: PageTreeFieldProps) => (
  <Suspense fallback={null}>
    <PageTreeFieldLazy {...props} />
  </Suspense>
);
