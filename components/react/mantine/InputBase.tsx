// Upstream: https://github.com/mantinedev/mantine/blob/3639dd5d42c884b403c141c34ac2e1418b7da37f/packages/@mantine/core/src/components/InputBase/InputBase.tsx
// Upstream blob SHA: 4902d3ec0d01b7289c942fed1e70dcaf28b0c501
// License: MIT — see licenses/mantine-MIT.txt
import {
  BoxProps,
  DataAttributes,
  polymorphicFactory,
  PolymorphicFactory,
  StylesApiProps,
} from '../../core';
import { __BaseInputProps, __InputStylesNames, Input, InputVariant, useInputProps } from '../Input';

export interface InputBaseProps
  extends BoxProps, __BaseInputProps, StylesApiProps<InputBaseFactory> {
  __staticSelector?: string;
  __stylesApiProps?: Record<string, any>;

  /** Props passed down to the root element (`Input.Wrapper` component) */
  wrapperProps?: React.ComponentProps<'div'> & DataAttributes;

  /** If set, the input can have multiple lines, for example when `component="textarea"` @default false */
  multiline?: boolean;

  /** If set, `aria-` and other accessibility attributes are added to the input @default true */
  withAria?: boolean;
}

export type InputBaseFactory = PolymorphicFactory<{
  props: InputBaseProps;
  defaultRef: HTMLInputElement;
  defaultComponent: 'input';
  stylesNames: __InputStylesNames;
  variant: InputVariant;
}>;

const defaultProps = {
  __staticSelector: 'InputBase',
  withAria: true,
  size: 'sm',
} satisfies Partial<InputBaseProps>;

export const InputBase = polymorphicFactory<InputBaseFactory>((props) => {
  const { inputProps, wrapperProps, ...others } = useInputProps('InputBase', defaultProps, props);
  return (
    <Input.Wrapper {...wrapperProps}>
      <Input {...inputProps} {...others} />
    </Input.Wrapper>
  );
});

InputBase.classes = { ...Input.classes, ...Input.Wrapper.classes };
InputBase.displayName = '@mantine/core/InputBase';

export namespace InputBase {
  export type Props = InputBaseProps;
  export type Factory = InputBaseFactory;
}
