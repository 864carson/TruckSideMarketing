import { brand, shades } from './palette.ts';

/** A filled badge/tag: background plus the text color that reads on it. */
export interface Tone {
  bg: string;
  fg: string;
}

export type ToneName = 'action' | 'success' | 'pending' | 'neutral' | 'danger';

export interface ColorRoles {
  /** Page background. */
  background: string;
  /** Cards, sheets, table rows. */
  surface: string;
  /** Inputs, hover rows, anything one step above surface. */
  surfaceRaised: string;
  border: string;
  text: string;
  textMuted: string;
  /** Inline links and text-only buttons. */
  link: string;
  /** Keyboard focus ring. */
  focus: string;

  /** Primary call to action ('Send Bid', 'Approve', 'Clock In'). Always orange. */
  action: string;
  actionHover: string;
  actionPressed: string;
  /** Text/icons on an action background. Dark slate -- white on orange fails contrast. */
  onAction: string;

  /** Destructive buttons (delete, void). */
  danger: string;
  onDanger: string;

  /** App chrome: admin sidebar, mobile tab bar, site header. Dark in both modes. */
  chrome: string;
  onChrome: string;
  onChromeMuted: string;

  /** Banner for urgent field alerts (rain delay, missed 811 markout). */
  alertBg: string;
  alertBorder: string;
  alertText: string;

  /** Status badges -- see status.ts for which domain statuses use which tone. */
  tones: Record<ToneName, Tone>;
}

export type ColorScheme = 'light' | 'dark';

/** Off-white with dark slate text: the default, and the sunlight-readable one. */
export const light: ColorRoles = {
  background: brand.offWhite,
  surface: shades.white,
  surfaceRaised: shades.slate100,
  border: shades.slate200,
  text: brand.darkSlate,
  textMuted: shades.slate500,
  link: shades.orangeText,
  focus: shades.orangeText,

  action: brand.utOrange,
  actionHover: shades.orangeHover,
  actionPressed: shades.orangePressed,
  onAction: brand.darkSlate,

  danger: shades.danger,
  onDanger: shades.white,

  chrome: brand.darkSlate,
  onChrome: brand.offWhite,
  onChromeMuted: shades.slate300,

  alertBg: shades.orangeTint,
  alertBorder: brand.utOrange,
  alertText: shades.orangeTintText,

  tones: {
    action: { bg: brand.utOrange, fg: brand.darkSlate },
    success: { bg: brand.emeraldMint, fg: shades.mintText },
    pending: { bg: shades.purpleTint, fg: brand.deepPurple },
    neutral: { bg: shades.slate100, fg: shades.slate600 },
    danger: { bg: shades.dangerTint, fg: shades.danger }
  }
};

/** Dark slate surfaces on a night slate page, for low light and the admin's dark mode. */
export const dark: ColorRoles = {
  background: brand.nightSlate,
  surface: brand.darkSlate,
  surfaceRaised: shades.slate700,
  border: shades.slate600,
  text: brand.offWhite,
  textMuted: shades.slate300,
  link: brand.utOrange,
  focus: brand.utOrange,

  action: brand.utOrange,
  actionHover: shades.orangeHover,
  actionPressed: shades.orangePressed,
  onAction: brand.darkSlate,

  danger: shades.dangerLight,
  onDanger: brand.darkSlate,

  chrome: brand.nightSlate,
  onChrome: brand.offWhite,
  onChromeMuted: shades.slate300,

  alertBg: shades.slate700,
  alertBorder: brand.utOrange,
  alertText: brand.offWhite,

  tones: {
    action: { bg: brand.utOrange, fg: brand.darkSlate },
    success: { bg: brand.emeraldMint, fg: shades.mintText },
    pending: { bg: brand.deepPurple, fg: shades.purpleTint },
    neutral: { bg: shades.slate600, fg: brand.offWhite },
    danger: { bg: shades.dangerLight, fg: brand.darkSlate }
  }
};

export const colorSchemes: Record<ColorScheme, ColorRoles> = { light, dark };
