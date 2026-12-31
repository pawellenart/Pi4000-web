// What works on which Raspberry Pi. Shown on the start page and on /hardware/models/.
export const features = [
	'HDMI picture and sound',
	'Headphone jack',
	'USB sound card',
	'USB keyboard and mouse',
	'USB sticks',
	'USB controllers',
	'Bluetooth controllers',
	'Joysticks on the Pi’s pins',
	'WLAN',
	'Real floppy drives',
	'CRT effects',
	'Graphics card (RTG)',
	'LEDs in your own case',
];

/** yes = works, part = only partly, beta or not tested, no = missing */
export type State = ['yes' | 'part' | 'no', string];

export interface Model {
	id: string;
	name: string;
	state: string;
	text: string;
	works: State[];
	/** gets faint stripes on the start page */
	experimental?: boolean;
	href?: string;
	link?: string;
}

const yes: State = ['yes', 'Yes'];
const untested: State = ['part', 'Not tested yet'];
const notYet: State = ['no', 'Not yet'];
const beta: State = ['part', 'Beta, read only'];
const readOnly: State = ['yes', 'Read only'];

export const models: Model[] = [
	{
		id: 'pi3',
		name: 'Pi 3A+, 3B, 3B+',
		state: 'Supported',
		text: 'At first, the sound comes from the headphone jack, not from HDMI. The Pi 3B uses the 2.4 GHz WLAN band only.',
		works: [yes, yes, untested, yes, notYet, yes, yes, notYet, yes, untested, yes, ['yes', '8, 16 and 32 bit'], untested],
	},
	{
		id: 'zero',
		name: 'Zero 2 W',
		state: 'Supported',
		text: 'It can also drive an old TV over composite.',
		works: [yes, ['no', 'No jack'], yes, yes, notYet, yes, yes, notYet, yes, beta, yes, ['yes', '8, 16 and 32 bit'], untested],
		href: 'https://github.com/simplemusic-repo/Pi4000/blob/main/docs/ZERO2W-COMPOSITE-USB-AUDIO.md',
		link: 'Notes on composite and USB sound',
	},
	{
		id: 'pi4',
		name: 'Pi 4, Pi 400',
		state: 'Supported',
		text: 'Only one of the two HDMI sockets is used, HDMI0. If there is no picture, try the other one.',
		works: [yes, ['no', 'No sound there'], yes, yes, readOnly, ['part', 'Many types'], yes, ['part', 'Partly tested'], yes, beta, yes, ['yes', '8, 16 and 32 bit'], yes],
	},
	{
		id: 'pi500',
		name: 'Pi 500',
		state: 'Supported',
		text: 'Only one of the two HDMI sockets is used: the one next to the power socket.',
		works: [yes, ['no', 'No jack'], untested, yes, readOnly, untested, ['part', 'One at a time'], notYet, yes, untested, notYet, ['yes', '8, 16 and 32 bit'], notYet],
		href: '/hardware/pi-500/',
		link: 'More about the Pi 500',
	},
	{
		id: 'pi5',
		name: 'Pi 5',
		state: 'Experimental',
		text: 'Since v1.92, and only for the newer board, “Rev 1.1”. One user has it running. Many things are not tested yet.',
		works: [['part', 'Partly tested'], ['no', 'No jack'], untested, ['part', 'Partly tested'], untested, ['part', 'Partly tested'], untested, notYet, untested, untested, notYet, ['part', 'Partly tested'], notYet],
		href: '/hardware/pi-5/',
		link: 'Read this before you try it',
		experimental: true,
	},
];
