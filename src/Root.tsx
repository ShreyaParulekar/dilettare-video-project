import React from 'react';
import {Composition} from 'remotion';
import {CaseStudy, totalFrames} from './Video';
export const Root: React.FC = () => (
  <Composition id="CaseStudy" component={CaseStudy} durationInFrames={totalFrames} fps={30} width={1920} height={1080} />
);
