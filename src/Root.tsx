import React from 'react';
import {Composition} from 'remotion';
import {CaseStudy, totalFrames} from './Video';
import theme from './theme.json';
export const Root: React.FC = () => (
  <Composition id="CaseStudy" component={CaseStudy} durationInFrames={totalFrames} {...theme.video} />
);
