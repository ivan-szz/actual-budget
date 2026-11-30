import React from 'react';
import { Trans, useTranslation } from 'react-i18next';

import { Button } from '@actual-app/components/button';
import { Text } from '@actual-app/components/text';
import { theme } from '@actual-app/components/theme';
import { View } from '@actual-app/components/view';

import { useBudgetMonthCount } from './BudgetMonthCountContext';

type MonthCountSelectorProps = {
  maxMonths: number;
  onChange: (value: number) => void;
};

export function MonthCountSelector({
  maxMonths,
  onChange,
}: MonthCountSelectorProps) {
  const { t } = useTranslation();

  const { displayMax } = useBudgetMonthCount();

  // It doesn't make sense to show anything if we can only fit one
  // month
  if (displayMax <= 1) {
    return null;
  }

  const selected = Math.min(maxMonths, displayMax);
  const counts = Array.from({ length: displayMax }, (_, index) => index + 1);

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <Text style={{ color: theme.pageTextLight, fontSize: 13 }}>
        <Trans>Months shown</Trans>
      </Text>
      <View
        role="group"
        aria-label={t('Choose the number of months shown at a time')}
        style={{
          flexDirection: 'row',
          padding: 2,
          gap: 2,
          borderRadius: 8,
          border: '1px solid ' + theme.tableBorder,
          backgroundColor: theme.tableBackground,
        }}
      >
        {counts.map(count => {
          const isSelected = count === selected;
          return (
            <Button
              key={count}
              variant="bare"
              aria-pressed={isSelected}
              onPress={() => onChange(count)}
              style={{
                minWidth: 28,
                padding: '2px 8px',
                borderRadius: 6,
                fontSize: 13,
                ...(isSelected && {
                  backgroundColor: theme.buttonNormalSelectedBackground,
                  color: theme.buttonNormalSelectedText,
                  ':hover': {
                    backgroundColor: theme.buttonNormalSelectedBackground,
                  },
                }),
              }}
            >
              {count}
            </Button>
          );
        })}
      </View>
    </View>
  );
}
