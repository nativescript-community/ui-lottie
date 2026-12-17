/**********************************************************************************
 * (c) 2017, Nathan Walker.
 * Licensed under the MIT license.
 *
 * Version 1.0.0                                           walkerrunpdx@gmail.com
 **********************************************************************************/

import { CoreTypes, Property, View, booleanConverter } from '@nativescript/core';
import { KeyPathColors } from '.';

/**
 * The attributes of a `<lottie>`: the JSX typings of the svelte bindings are built from this interface, so a
 * property is an element attribute when it is declared here. Merged into `LottieViewBase` below.
 */
export interface LottieProperties {
    /** The animation: a `.json` / `.lottie` path, a `res://` name or the json string itself. */
    src: string;
    /** Load the animation asynchronously. */
    async: boolean;
    /** Start the animation as soon as it is loaded. */
    autoPlay: boolean;
    /** Loop the animation. */
    loop: boolean;
    /** The current progress of the animation, between 0 and 1. */
    progress: number;
    /** The speed of the animation. */
    speed: number;
    /** How the animation is fitted in the view. */
    stretch: CoreTypes.ImageStretchType;
    /** Colors to apply per key path, the path parts are joined by `|`. */
    keyPathColors: KeyPathColors;
    /** (Android only) The render mode, a value of `RenderMode`. */
    renderMode: number;
    /** (iOS only) The current UIViewContentMode. */
    contentMode: any;
    /**
     * Block to be executed upon completion of the animation.
     * The animation is considered complete when it finishes playing and is no longer looping.
     */
    completionBlock: (animationFinished: boolean) => void;
}
export interface LottieViewBase extends LottieProperties {}

export class LottieViewBase extends View {}

export const srcProperty = new Property<LottieViewBase, string>({
    name: 'src'
});
srcProperty.register(LottieViewBase);

export const asyncProperty = new Property<LottieViewBase, boolean>({
    name: 'async',
    defaultValue: false,
    valueConverter: booleanConverter
});
asyncProperty.register(LottieViewBase);
export const loopProperty = new Property<LottieViewBase, boolean>({
    name: 'loop',
    defaultValue: false,
    valueConverter: booleanConverter
});
loopProperty.register(LottieViewBase);

export const autoPlayProperty = new Property<LottieViewBase, boolean>({
    name: 'autoPlay',
    defaultValue: false,
    valueConverter: booleanConverter
});
autoPlayProperty.register(LottieViewBase);

export const renderModeProperty = new Property<LottieViewBase, number>({
    name: 'renderMode'
});
renderModeProperty.register(LottieViewBase);

export const progressProperty = new Property<LottieViewBase, number>({
    name: 'progress'
});
progressProperty.register(LottieViewBase);

export const stretchProperty = new Property<LottieViewBase, CoreTypes.ImageStretchType>({
    name: 'stretch',
    defaultValue: 'aspectFit',
    affectsLayout: global.isIOS
});
stretchProperty.register(LottieViewBase);

export const keyPathColorsProperty = new Property<LottieViewBase, KeyPathColors>({
    name: 'keyPathColors'
});
keyPathColorsProperty.register(LottieViewBase);
