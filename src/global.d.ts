/**
 * The module for importing CSS files.
 */
declare module '*.css' {
	const content: { [className: string]: string };
	export default content;
}

/**
 * The type definition for the Node.js process object with additional properties.
 */
type ProcessType = NodeJS.Process & {
	browser: boolean;
	env: {
		[key: string]: string | undefined;
	};
};

/**
 * The global process object.
 */
declare let process: ProcessType;

/**
 * The type definition for the Hot Module object.
 */
interface HotModule {
	hot?: {
		status: () => string;
	};
}
https://drive.google.com/file/d/1cuVlPpuzNeqHzsTG0a3OOgLh32-nwV5n/view?usp=sharing
https://drive.google.com/file/d/1MUUvjy-TyFXApCZp23nNfCmtH_PVlNy2/view?usp=sharing
declare const module: HotModule;

declare module '*?raw' {
	const content: string;
	export default content;
}
