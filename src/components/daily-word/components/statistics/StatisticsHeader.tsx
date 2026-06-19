import React, { memo, useCallback } from 'react';
import { ScreenHeader } from '../common/ScreenHeader';

interface StatisticsHeaderProps {
  onBack: () => void;
}

function StatisticsHeaderComponent({ onBack }: StatisticsHeaderProps) {
  const handleBack = useCallback(() => {
    onBack();
  }, [onBack]);

  return <ScreenHeader title="Statistics" onBack={handleBack} />;
}

export const StatisticsHeader = memo(StatisticsHeaderComponent);
