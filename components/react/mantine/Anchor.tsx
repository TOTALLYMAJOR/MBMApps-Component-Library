// Upstream: https://github.com/mantinedev/mantine/blob/3639dd5d42c884b403c141c34ac2e1418b7da37f/packages/@mantine/core/src/components/Anchor/Anchor.tsx
// Upstream blob SHA: 49223f62efb9fae98c93779be22dc8fccbcbdae0
// License: MIT — see licenses/mantine-MIT.txt
import cx from 'clsx';
import { polymorphicFactory, PolymorphicFactory, useProps } from '../../core';
import { Text, TextCssVariables, TextProps, TextStylesNames, TextVariant } from '../Text';
import classes from './Anchor.module.css';

export type AnchorStylesNames = TextStylesNames;
export type AnchorVariant = TextVariant;
export type AnchorCssVariables = TextCssVariables;

export interface AnchorProps extends Omit<TextProps, 'span'> {
  /** Defines when `text-decoration: underline` styles are applied. @default hover */
  underline?: 'always' | 'hover' | 'not-hover' | 'never';
}

export type AnchorFactory = PolymorphicFactory<{
  props: AnchorProps;
  defaultComponent: 'a';
  defaultRef: HTMLAnchorElement;
  stylesNames: AnchorStylesNames;
  vars: AnchorCssVariables;
  variant: AnchorVariant;
}>;

const defaultProps = {
  underline: 'hover',
} satisfies Partial<AnchorProps>;

export const Anchor = polymorphicFactory<AnchorFactory>((props) => {
  const { underline, className, unstyled, mod, ...others } = useProps(
    'Anchor',
    defaultProps,
    props
  );

  return (
    <Text
      component="a"
      className={cx({ [classes.root]: !unstyled }, className)}
      {...others}
      mod={[{ underline }, mod]}
      __staticSelector="Anchor"
      unstyled={unstyled}
    />
  );
});

Anchor.classes = classes;
Anchor.displayName = '@mantine/core/Anchor';

export namespace Anchor {
  export type Props = AnchorProps;
  export type StylesNames = AnchorStylesNames;
  export type CssVariables = AnchorCssVariables;
  export type Factory = AnchorFactory;
  export type Variant = AnchorVariant;
}
