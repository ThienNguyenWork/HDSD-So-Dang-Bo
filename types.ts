import React from 'react';

export enum EducationLevel {
  PRESCHOOL = 'PRESCHOOL',
  K12 = 'K12',
}

export interface StepDetail {
  title: string;
  content: React.ReactNode;
}

export interface TimelineStepProps {
  stepNumber: number;
  title: string;
  children: React.ReactNode;
  isLast?: boolean;
}