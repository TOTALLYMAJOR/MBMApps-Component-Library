// Upstream: https://github.com/mantinedev/mantine/blob/3639dd5d42c884b403c141c34ac2e1418b7da37f/packages/@mantine/core/src/components/CopyButton/CopyButton.tsx
// Upstream blob SHA: 075066e5363c299df65b6654888fda469cb05139
// License: MIT — see licenses/mantine-MIT.txt
import { useClipboard } from '@mantine/hooks';
import { useProps } from '../../core';

export interface CopyButtonProps {
  /** Children callback, provides current status and copy function as an argument */
  children: (payload: { copied: boolean; copy: () => void }) => React.ReactNode;

  /** Value that is copied to the clipboard when the button is clicked */
  value: string;

  /** Copied status timeout in ms @default 1000 */
  timeout?: number;
}

const defaultProps = {
  timeout: 1000,
} satisfies Partial<CopyButtonProps>;

export function CopyButton(props: CopyButtonProps) {
  const { children, timeout, value, ...others } = useProps('CopyButton', defaultProps, props);
  const clipboard = useClipboard({ timeout });
  const copy = () => clipboard.copy(value);
  return <>{children({ copy, copied: clipboard.copied, ...others })}</>;
}

CopyButton.displayName = '@mantine/core/CopyButton';

export namespace CopyButton {
  export type Props = CopyButtonProps;
}
