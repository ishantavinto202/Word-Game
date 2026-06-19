import React, { memo, useCallback } from 'react';
import { ScreenHeader } from '../common/ScreenHeader';

interface ArchiveHeaderProps {
  onBack: () => void;
}

function ArchiveHeaderComponent({ onBack }: ArchiveHeaderProps) {
  const handleBack = useCallback(() => {
    onBack();
  }, [onBack]);

  return <ScreenHeader title="Archive" onBack={handleBack} />;
}

export const ArchiveHeader = memo(ArchiveHeaderComponent);
