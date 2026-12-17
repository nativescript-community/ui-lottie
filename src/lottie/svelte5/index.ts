// The single entry of a Svelte 5 app: `register()` and the `lottie` JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { CompositionLoadedEventData, LottieProperties } from '..';

/** registers `<lottie>`. The plugin is only loaded when the tag is first used. */
export function register() {
    registerNativeViewElement('lottie', () => require('..').LottieView);
}

/** the attributes of a `<lottie>`, to type the element when it is registered under another name */
export type LottieAttributes = svelteNative.JSX.LottieAttributes;

declare global {
    namespace svelteNative.JSX {
        interface LottieAttributes extends ViewAttributes, Partial<LottieProperties> {
            /** (Android only) the composition is loaded */
            'on:compositionLoaded'?: (args: CompositionLoadedEventData) => void;
        }
        interface IntrinsicElements {
            lottie: LottieAttributes;
        }
    }
}
