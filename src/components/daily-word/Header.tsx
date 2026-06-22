import React, { memo } from 'react';
import { ScreenHeader } from './components/common/ScreenHeader';

interface HeaderProps {
  title: string;
  onBack: () => void;
}

function HeaderComponent({ title, onBack }: HeaderProps) {
  return (
    <ScreenHeader
      title={title}
      onBack={onBack}
      titleSize="section"
      bottomSpacing={16}
    />
  );
}

export const Header = memo(HeaderComponent);
