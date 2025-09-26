// Minimal TypeScript declarations for `react-google-recaptcha`
// Place this file at: types/react-google-recaptcha.d.ts
// It allows the app to compile on Vercel without installing @types.

declare module 'react-google-recaptcha' {
    import * as React from 'react';

    export interface ReCAPTCHAProps extends React.HTMLAttributes<HTMLDivElement> {
        sitekey: string;
        theme?: 'light' | 'dark';
        size?: 'compact' | 'normal' | 'invisible';
        tabindex?: number;
        onChange?: (value: string | null) => void;
        onExpired?: () => void;
        onErrored?: () => void;
        hl?: string;
        badge?: 'bottomright' | 'bottomleft' | 'inline';
        isolated?: boolean;
        className?: string;
    }

    export default class ReCAPTCHA extends React.Component<ReCAPTCHAProps> {
        reset(): void;
        execute(): void;
        getValue(): string | null;
    }
}
