import React, { memo, useCallback } from 'react';
import { ScreenHeader } from '../common/ScreenHeader';
import { SPACING } from '../../constants/typography';

interface ArchiveHeaderProps {
  onBack: () => void;
}

function ArchiveHeaderComponent({ onBack }: ArchiveHeaderProps) {
  const handleBack = useCallback(() => {
    onBack();
  }, [onBack]);

  return <ScreenHeader title="Archive" onBack={handleBack} bottomSpacing={SPACING.sm} />;
}

export const ArchiveHeader = memo(ArchiveHeaderComponent);
