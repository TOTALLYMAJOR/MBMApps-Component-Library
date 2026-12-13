// Upstream: https://github.com/mantinedev/mantine/blob/3639dd5d42c884b403c141c34ac2e1418b7da37f/packages/@mantine/core/src/components/FocusTrap/FocusTrap.tsx
// Upstream blob SHA: d29ad0a97732a7dba985ed998d12865d97ce5dc2
// License: MIT — see licenses/mantine-MIT.txt
import { cloneElement } from 'react';
import { useFocusTrap, useMergedRef } from '@mantine/hooks';
import { getSingleElementChild } from '../../core';
import { VisuallyHidden } from '../VisuallyHidden';

export interface FocusTrapProps {
  /** Element to trap focus at, must support ref prop */
  children: any;

  /** If set to `false`, disables focus trap */
  active?: boolean;

  /** Prop that is used to access element ref @default 'ref' */
  refProp?: string;

  /** Ref to combine with the focus trap ref */
  innerRef?: React.Ref<any>;
}

export function FocusTrap({
  children,
  active = true,
  refProp = 'ref',
  innerRef,
}: FocusTrapProps): React.ReactElement {
  const focusTrapRef = useFocusTrap(active);
  const ref = useMergedRef(focusTrapRef, innerRef);

  const child = getSingleElementChild(children);
  if (!child) {
    return children;
  }

  return cloneElement(child, { [refProp]: ref });
}

export function FocusTrapInitialFocus(props: React.ComponentProps<'span'>) {
  return <VisuallyHidden tabIndex={-1} data-autofocus {...props} />;
}

FocusTrap.displayName = '@mantine/core/FocusTrap';
FocusTrapInitialFocus.displayName = '@mantine/core/FocusTrapInitialFocus';
FocusTrap.InitialFocus = FocusTrapInitialFocus;

export namespace FocusTrap {
  export type Props = FocusTrapProps;
}
