import React from 'react';
import { Trans } from 'react-i18next';

import { Text } from '@actual-app/components/text';
import { theme } from '@actual-app/components/theme';
import { View } from '@actual-app/components/view';

import { useGlobalPref } from '#hooks/useGlobalPref';

import { MonthCountSelector } from './MonthCountSelector';

type BudgetPageIntroProps = {
  width: number;
};

/**
 * Page title and view controls, filling the space above the category column
 * next to the month summaries.
 */
export function BudgetPageIntro({ width }: BudgetPageIntroProps) {
  const [maxMonths, setMaxMonthsPref] = useGlobalPref('maxMonths');

  return (
    <View
      style={{
        width,
        flexShrink: 0,
        justifyContent: 'flex-end',
        gap: 12,
        padding: '8px 12px 16px 4px',
      }}
    >
      <Text
        role="heading"
        aria-level={1}
        style={{
          fontSize: 28,
          fontWeight: 600,
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          color: theme.pageText,
        }}
      >
        <Trans>Budget</Trans>
      </Text>
      <MonthCountSelector
        maxMonths={maxMonths || 3}
        onChange={value => setMaxMonthsPref(value)}
      />
    </View>
  );
}
