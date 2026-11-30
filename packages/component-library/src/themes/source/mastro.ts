import { colors } from './colors';
import type { TokenDefinition, TokenValue } from './types';

/**
 * "Mastro": a ledger-book theme. Sage-ruled paper pages, a bottle-green cloth
 * cover for the sidebar, blue fountain-pen ink as the accent and a marigold
 * ribbon marking the current page in the sidebar.
 *
 * It is built as the light theme plus overrides, kept in this file so the
 * upstream token list stays untouched. Derived tokens (accent text, hover,
 * status fills, contrast picks) are recomputed against these values.
 */
export const mastroBaseTheme = 'light';

const ledger = {
  paper: '#e7ece2',
  paperDeep: '#dce4d6',
  sheet: '#fcfdfa',
  sheetShade: '#f5f7f2',
  raised: '#ffffff',
  hover: '#eaefe6',
  rule: '#d8e0d3',
  ruleStrong: '#a7b5a1',
  ink: '#1e2925',
  inkSoft: '#3f5049',
  inkSecondary: '#4f5f58',
  inkTertiary: '#6d7f76',
  blueInk: '#2846c4',
  blueInkDeep: '#22399e',
  cloth: '#1d3a31',
  clothRaised: '#27493e',
  clothText: '#e4ece6',
  clothSubdued: '#9db3a8',
  clothMuted: '#6f897c',
  marigold: '#f6c25a',
  marigoldPale: '#f7d690',
  positive: '#1c7a4a',
  negative: '#c4372c',
  success: '#2e9a5e',
  underFunded: '#93600f',
} as const;

const raw = (value: string) => ({ raw: value });

const overrides: Partial<Record<keyof typeof colors, TokenValue>> = {
  accent: raw(ledger.blueInk),

  backgroundPage: raw(ledger.paper),
  background: raw(ledger.sheet),
  backgroundRaised: raw(ledger.raised),
  backgroundHover: raw(ledger.hover),
  border: raw(ledger.rule),
  borderStrong: raw(ledger.ruleStrong),
  text: raw(ledger.ink),
  textSecondary: raw(ledger.inkSecondary),
  textTertiary: raw(ledger.inkTertiary),
  success: raw(ledger.success),

  pageBackgroundTopLeft: raw(ledger.paper),
  pageBackgroundBottomRight: raw(ledger.paperDeep),
  pageBackgroundLineTop: raw(ledger.raised),
  pageBackgroundLineMid: raw(ledger.paper),
  pageBackgroundLineBottom: raw(ledger.rule),

  tableTextLight: raw(ledger.inkSecondary),
  tableTextInactive: raw(ledger.inkTertiary),
  tableHeaderText: raw(ledger.inkSoft),
  tableHeaderBackground: raw(ledger.sheet),
  tableRowHeaderBackground: raw(ledger.sheetShade),

  numberPositive: raw(ledger.positive),
  numberNegative: raw(ledger.negative),
  templateNumberUnderFunded: raw(ledger.underFunded),

  sidebarBackground: raw(ledger.cloth),
  sidebarItemBackgroundHover: raw(ledger.clothRaised),
  sidebarItemAccentSelected: raw(ledger.marigold),
  sidebarItemText: raw(ledger.clothText),
  sidebarBudgetName: raw(ledger.clothText),
  sidebarHeaderText: raw(ledger.raised),
  sidebarTextSubdued: raw(ledger.clothSubdued),
  sidebarTextMuted: raw(ledger.clothMuted),

  menuItemBackgroundHover: raw(ledger.hover),
  menuAutoCompleteBackground: raw(ledger.cloth),
  menuAutoCompleteBackgroundHover: raw(ledger.clothRaised),
  menuAutoCompleteText: raw(ledger.clothText),
  menuAutoCompleteTextHover: raw(ledger.marigoldPale),

  mobileHeaderBackground: raw(ledger.cloth),
  mobileHeaderText: raw(ledger.clothText),
  mobilePageBackground: raw(ledger.paper),
  mobileAccountText: raw(ledger.blueInkDeep),

  buttonMenuText: raw(ledger.clothText),
  buttonMenuTextHover: raw(ledger.raised),
  buttonMenuBorder: raw(ledger.clothMuted),
  buttonPrimaryDisabledBackground: raw(ledger.ruleStrong),
  buttonNormalDisabledText: raw(ledger.inkTertiary),
  buttonNormalDisabledBorder: raw(ledger.rule),

  calendarText: raw(ledger.clothText),
  calendarBackground: raw(ledger.cloth),
  calendarItemBackground: raw(ledger.clothRaised),
  calendarCellBackground: raw(ledger.paper),

  formInputTextReadOnlySelection: raw(ledger.hover),
  formInputTextPlaceholderSelected: raw(ledger.ruleStrong),

  pillBackground: raw(ledger.paperDeep),
  pillBackgroundLight: raw(ledger.sheetShade),
  pillBorder: raw(ledger.rule),

  reportsInnerLabel: raw(ledger.ink),

  budgetOtherMonth: raw(ledger.sheetShade),
  budgetHeaderOtherMonth: raw(ledger.hover),
};

function applyOverrides(
  base: Record<string, TokenDefinition>,
  changes: Record<string, TokenValue | undefined>,
) {
  return Object.fromEntries(
    Object.entries(base).map(([name, definition]) => {
      const value = changes[name];
      if (value == null) {
        return [name, definition];
      }
      const { fallback, description, deprecated } = definition;
      return [name, { all: value, fallback, description, deprecated }];
    }),
  ) satisfies Record<string, TokenDefinition>;
}

export const mastroColors = applyOverrides(colors, overrides);
