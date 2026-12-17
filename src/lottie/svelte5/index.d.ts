// Types only, for @nativescript-community/svelte-native >= 5: `import type {} from '@nativescript-community/ui-lottie/svelte5'`
// gives svelte-check the attributes of `<lottie>`. The element itself is registered by the app.
import type {} from '@nativescript-community/svelte-native'; // brings in the `svelteNative.JSX` types
import type { CompositionLoadedEventData, LottieProperties } from '..';

declare global {
    namespace svelteNative.JSX {
        // To use another tag name, register the element under it and add it to `IntrinsicElements`:
        // `interface IntrinsicElements { mylottie: LottieAttributes }`
        interface LottieAttributes extends ViewAttributes, Partial<LottieProperties> {
            /** (Android only) the composition is loaded */
            'on:compositionLoaded'?: (args: CompositionLoadedEventData) => void;
        }
        interface IntrinsicElements {
            lottie: LottieAttributes;
        }
    }
}
