import { Color, EventData, View } from '@nativescript/core';
import { LottieProperties } from './index.common';

export { type LottieProperties } from './index.common';

export enum RenderMode {
    AUTOMATIC,
    HARDWARE,
    SOFTWARE
}

export interface KeyPathColors {
    [k: string]: Color | string;
}

/**
 * (Android only) The data of the `compositionLoaded` event.
 */
export interface CompositionLoadedEventData extends EventData {
    /**
     * The loaded `com.airbnb.lottie.LottieComposition`
     */
    composition: any;
}

export interface LottieView extends LottieProperties {}

export class LottieView extends View {
    /**
     * LottieAnimationView
     */
    readonly android: any;

    /**
     * AnimationView
     */
    readonly ios: any;

    constructor();

    /**
     * The duration of the animation.
     */
    readonly duration: number | undefined;

    /**
     * (Android) Cancels the animation.
     *
     * (iOS) Pauses the animation.
     */
    cancelAnimation(): void;

    /**
     * Returns true if the view is currently animating.
     */
    isAnimating(): boolean;

    /**
     * Sets the provided color value on each property that matches the specified keyPath.
     */
    setColor(value: Color, keyPath: string[]): void;

    /**
     * Sets the provided opacity value on each property that matches the specified keyPath.
     */
    setOpacity(value: number, keyPath: string[]): void;

    /**
     * Plays the animation from the beginning.
     */
    playAnimation(): void;

    /**
     * Plays the animation from the specified start and end progress values (between 0 and 1).
     */
    playAnimationFromProgressToProgress(startProgress: number, endProgress: number): void;
}
