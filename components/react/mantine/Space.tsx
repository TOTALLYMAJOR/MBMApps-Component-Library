// Upstream: https://github.com/mantinedev/mantine/blob/3639dd5d42c884b403c141c34ac2e1418b7da37f/packages/@mantine/core/src/components/Space/Space.tsx
// Upstream blob SHA: d2837056aa772b723a5a7598e97d416c9d5d0f93
// License: MIT — see licenses/mantine-MIT.txt
import {
  Box,
  BoxProps,
  ElementProps,
  factory,
  Factory,
  StylesApiProps,
  useProps,
} from '../../core';

export interface SpaceProps extends BoxProps, StylesApiProps<SpaceFactory>, ElementProps<'div'> {}

export type SpaceFactory = Factory<{
  props: SpaceProps;
  ref: HTMLDivElement;
}>;

export const Space = factory<SpaceFactory>((props) => {
  const { w, h, miw, mih, ...others } = useProps('Space', null, props);
  return <Box {...others} w={w} miw={miw ?? w} h={h} mih={mih ?? h} />;
});

Space.displayName = '@mantine/core/Space';

export namespace Space {
  export type Props = SpaceProps;
  export type Factory = SpaceFactory;
}
