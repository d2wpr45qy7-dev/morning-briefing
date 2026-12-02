import React from 'react';
import {Composition} from 'remotion';
import {Teaser} from './Teaser';
import {schema} from './schema';
// meta.txt: 1920x1080 @ 24fps, 24.341s -> round(24.341333*24) = 584
export const FPS = 24;
export const TOTAL = Math.round(24.341333 * FPS);
export const RemotionRoot: React.FC = () => (
  <Composition id="Teaser" component={Teaser} width={1920} height={1080} fps={FPS}
    durationInFrames={TOTAL} schema={schema} defaultProps={schema.parse({})} />
);
