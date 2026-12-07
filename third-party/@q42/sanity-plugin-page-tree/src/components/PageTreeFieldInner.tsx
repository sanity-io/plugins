import { ObjectFieldProps, ReferenceValue } from 'sanity';
import { FormField } from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy';

import { PageTreeConfig } from '../types';
import { PageTreeInput } from './PageTreeInput';

export const PageTreeFieldInner = (
  props: ObjectFieldProps<ReferenceValue> & {
    config: PageTreeConfig;
    hideActions?: boolean;
    mode?: 'select-parent' | 'select-page';
    inputProps: { schemaType: { to?: { name: string }[] } };
  },
) => {
  const inputProps = {
    config: props.config,
    mode: props.mode,
    ...props.inputProps,
  };

  return (
    <FormField path={props.path} title={props.title} inputId={props.inputId} validation={props.validation}>
      <PageTreeInput {...inputProps} hideActions />
    </FormField>
  );
};

export default PageTreeFieldInner;
