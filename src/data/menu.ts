// The F11 menu of Pi4000 v2.03, for the working copy of it on the start page.
// Areas, rows, choices and their order come from machine/arm/aga_hvs.c and bm_cfg.c.
// A row without `choices` only shows something, or does something on Enter.

export interface Row {
	label: string;
	choices?: string[];
	/** What the row shows when it cannot be changed. */
	shows?: string;
	text: string;
	href?: string;
	link?: string;
}
export interface Area {
	name: string;
	text: string;
	rows: Row[];
}

export const menuVersion = 'v2.03';

export const areas: Area[] = [
	{
		name: 'System',
		text: 'The Amiga itself: its Kickstart, its speed and its chipset.',
		rows: [
			{
				label: 'Kickstart',
				choices: ['AROS', 'kick31.rom', 'AUTO kick31.rom', 'BUILT-IN'],
				text: 'Chooses the ROM the Amiga starts with. A new card is set to the free AROS. Your own files from amiga/rom are listed here.',
				href: '/guides/kickstart/',
				link: 'Kickstart ROMs',
			},
			{ label: 'CPU', shows: '68040 JIT', text: 'Always a 68040. Emu68 translates its code for the Pi’s processor while it runs.' },
			{
				label: 'CPU speed',
				choices: [
					'Full (JIT)',
					'68060 75 MHz',
					'68060 50 MHz',
					'68040 40 MHz',
					'68040 25 MHz A4000',
					'68030 50 MHz',
					'68030 25 MHz A3000',
					'68020 14 MHz A1200',
					'68000 14 MHz',
					'68000 7 MHz A500',
				],
				text: 'Slows the CPU down to roughly the speed of a real one, for games that run too fast. It counts instructions and is not cycle exact.',
				href: '/guides/disks-and-workbench/#games',
				link: 'Games',
			},
			{
				label: 'Chip RAM speed',
				choices: ['Real (7 MHz)', 'Fast'],
				text: 'Since v1.53. Real is what an A4000 does. Fast does not hold the CPU back, but some games and demos may then run differently.',
				href: '/guides/disks-and-workbench/#slow-programs-on-the-workbench',
				link: 'Slow programs',
			},
			{
				label: 'Pi clock',
				choices: ['100%', '90%', '80%', '70%', '60%'],
				text: 'A lower clock makes the Amiga slower and the Pi cooler.',
				href: '/help/troubleshooting/#the-pi-gets-too-hot',
				link: 'The Pi gets too hot',
			},
			{ label: 'Clock (measured)', shows: '1500 MHz', text: 'The speed the Pi really runs at. The number here is an example.' },
			{ label: 'Temperature', shows: '52 C', text: 'How warm the Pi is, and whether its firmware is slowing it down. The number here is an example.' },
			{ label: 'Chipset', choices: ['AGA', 'ECS'], text: 'AGA is the chipset of the A4000 and A1200. ECS is the older one.' },
			{
				label: 'Video standard',
				choices: ['PAL', 'NTSC'],
				text: 'PAL runs at 50 Hz and NTSC at 60 Hz. The HDMI picture follows, and the Amiga resets.',
				href: '/guides/picture-sound-controllers/#pal-and-ntsc',
				link: 'PAL and NTSC',
			},
			{
				label: 'Right Ctrl',
				choices: ['Ctrl', 'Right Amiga'],
				text: 'Turns the right Ctrl key into the right Amiga key, for keyboards without a right Windows key such as the Pi 400’s.',
				href: '/reference/keys-and-menus/',
				link: 'All keys',
			},
			{
				label: 'Quick start',
				choices: ['On', 'Off (next start)'],
				text: 'Since v1.77. Pi4000 remembers your Pi, and from the second start on the Amiga is there sooner. Switch it off for one start after you put a HAT or a PoE fan on the Pi. Not in the menu on the Pi 500 and 5.',
				href: '/guides/getting-started/#later-starts-are-quicker',
				link: 'Later starts are quicker',
			},
			{
				label: 'Compatibility',
				choices: ['Off', 'UAE (restart)'],
				text: 'UAE is for systems and game launchers made for the emulator UAE, such as Coffin R65. Their sound then plays over HDMI. Leave it off for everything else. Since v1.96, and until v2.02 it was called Fake identity.',
				href: '/guides/disks-and-workbench/#systems-made-for-uae',
				link: 'Systems made for UAE',
			},
			{ label: 'Amiga reset', text: 'Resets the Amiga after you press Enter twice. The Pi keeps running.' },
			{
				label: 'Log',
				choices: ['Off', 'On'],
				text: 'Since v1.94. Writes down what happens, for a report about a problem. It works at once, without Save. Switch it off afterwards, as it slows the Amiga down a little.',
				href: '/help/troubleshooting/#make-a-log',
				link: 'Make a log',
			},
			{
				label: 'Pi4000 update',
				shows: 'Enter: look for one',
				text: 'Since v1.94. Looks for a newer version over WLAN, shows what is new, and installs it if you want. Tested on a Pi 400 only so far.',
				href: '/guides/updating/#from-the-menu',
				link: 'Update from the menu',
			},
		],
	},
	{
		name: 'Memory',
		text: 'How much memory the Amiga has, and how much is free.',
		rows: [
			{ label: 'Chip RAM', choices: ['2 MB', '512 KB', '1 MB'], text: 'The memory the chipset can use for picture and sound.' },
			{
				label: 'Fast RAM',
				choices: ['Max', '8 MB (Zorro II)'],
				text: 'Since v1.91. Max is right for nearly everything. 8 MB is for old programs that cannot handle more, and is then the only Fast RAM. The Pi restarts after Save.',
				href: '/guides/disks-and-workbench/#old-programs-and-fast-ram',
				link: 'Old programs and Fast RAM',
			},
			{ label: 'Zorro III RAM', shows: '126 free / 128 MB', text: 'The memory of a Zorro III card, with Fast RAM at Max. The free amount here is an example.' },
			{ label: 'Emu68 RAM', shows: '874 free / 880 MB', text: 'RAM of the Pi that the Amiga gets on top. How much depends on your Pi, so the numbers here are an example.' },
		],
	},
	{
		name: 'Display',
		text: 'How the picture looks on your monitor or TV.',
		rows: [
			{ label: 'Scanlines', choices: ['Off', '25%', '50%', '75%', '100%'], text: 'Darkens the gaps between the lines, as on an old monitor. CRT effects are not available on the Pi 500 and 5 yet.' },
			{ label: 'Shape', choices: ['Even', 'Crisp', 'Whole'], text: 'How the scanlines are drawn.' },
			{ label: 'CRT mask', choices: ['Off', '25%', '50%', '75%', '100%'], text: 'Adds the fine pattern of a picture tube. Not available on the Pi 500 and 5 yet.' },
			{ label: 'Look', choices: ['Smooth', 'TV', 'Sharp'], text: 'Sharp shows hard pixels. Smooth and TV soften them.' },
			{ label: 'Size', choices: ['Full', '720x272', '640x256', 'Custom', 'Auto'], text: 'How much of the Amiga’s picture is shown. Auto cuts it to what the game draws.' },
			{ label: 'Scale', choices: ['4:3', 'Integer', 'Fill', '5:4', '16:9', '16:10', '21:9', '32:9'], text: 'The shape of the picture on the screen.' },
			{ label: 'Brightness', choices: ['100%', '110%', '120%', '135%', '150%'], text: 'Makes up for the light that scanlines take away.' },
			{ label: 'Gamma', choices: ['Exact', 'CRT', 'Lighter'], text: 'How bright the middle tones are.' },
			{ label: 'Flicker fixer', choices: ['On', 'Off'], text: 'Joins the two halves of an interlaced picture, so that it stands still.' },
			{ label: 'Display detail', choices: ['Lores FX', 'Hires FX'], text: 'Another way to choose between the TV and the sharp look.' },
			{ label: 'Soft H', choices: ['0%', '10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%', '100%'], text: 'Softens the picture from left to right.' },
			{ label: 'Soft V', choices: ['0%', '10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%', '100%'], text: 'Softens the picture from top to bottom.' },
			{
				label: 'HDMI output',
				choices: ['Auto (720p)', '720p 50 Hz', '1080p 50 Hz', "Monitor's own mode"],
				text: 'If games stutter while scrolling, choose 720p or 1080p and then Save. The Pi restarts and sends 50 Hz. It has no effect on the Pi 500 and 5.',
				href: '/guides/picture-sound-controllers/#smooth-scrolling',
				link: 'Smooth scrolling',
			},
			{
				label: 'Smooth scrolling',
				choices: ['Off', 'On (+0.16%)', 'HDMI lockstep'],
				text: 'Since v1.75. On takes away the small hitch about every 12 seconds: the Amiga runs a tiny bit faster and follows your display. With HDMI lockstep the display follows the Amiga instead, but some monitors go black for a moment. HDMI lockstep is not tested on a real Pi yet, and the Pi 500 and 5 do not have it.',
				href: '/guides/picture-sound-controllers/#the-small-hitch-every-12-seconds',
				link: 'The small hitch every 12 seconds',
			},
			{ label: 'Monitor', choices: ['Off', 'On'], text: 'Shows the Pi’s temperature and the pictures per second in the top right corner. Yellow means too hot. Red means that the Pi slows down or gets too little power. Since v1.59, Save keeps it.', href: '/help/troubleshooting/#the-pi-gets-too-hot', link: 'The Pi gets too hot' },
		],
	},
	{
		name: 'Drives',
		text: 'Floppy drives, hard disks, the CD drive and USB sticks.',
		rows: [
			{ label: 'Floppy drives', choices: ['4', '1', '2', '3'], text: 'How many floppy drives the Amiga has. You put disks in with F12.' },
			{ label: 'Floppy turbo', choices: ['On', 'Off'], text: 'Loads from floppy faster than a real drive. Switch it off for a game that does not load.' },
			{
				label: 'Real floppy',
				choices: ['Off', 'DF0 (restart)', 'DF1 (restart)'],
				text: 'Since v2.00, as a beta. DF0 or DF1 becomes a real PC floppy drive on a USB adapter, a Greaseweazle or a DrawBridge. It can only read.',
				href: '/guides/disks-and-workbench/#real-floppy-disks',
				link: 'Real floppy disks',
			},
			{
				label: 'DH0',
				choices: ['Off', 'Workbench.hdf', '[Games]', '[tools]'],
				text: 'The Amiga starts from this hard disk. Names in brackets are plain folders on the SD card. The names here are examples.',
				href: '/guides/disks-and-workbench/#hard-disks',
				link: 'Hard disks',
			},
			{ label: 'DH1', choices: ['Off', '[tools]', '[Games]', 'Workbench.hdf'], text: 'A second hard disk. Choose [tools] here to reach the installers for the CD drive and the network.' },
			{ label: 'DH2', choices: ['Off', '[Games]', '[tools]', 'Workbench.hdf'], text: 'A third hard disk.' },
			{ label: 'DH3', choices: ['Off', '[Games]', '[tools]', 'Workbench.hdf'], text: 'A fourth hard disk. Since v2.03 there can be 16. DH4 appears here once DH3 is in use, and so on.' },
			{ label: 'CD0', choices: ['Empty', 'AmigaOS.iso'], text: 'Puts a disc image from amiga/iso into the CD drive. It changes at once. The name here is an example.', href: '/guides/cd-rom/', link: 'CD-ROM drive' },
			{ label: 'CD0 automatic', choices: ['Off', 'On'], text: 'Since v1.48. Pi4000 then sets up the CD drive by itself at every start. Not tested on a real Pi yet.', href: '/guides/cd-rom/#the-simplest-way', link: 'The simplest way' },
			{ label: 'USB stick', choices: ['7.4 GB: mount', 'MYSTICK: eject'], text: 'Since v1.57, on the Pi 4, 400 and 500 only. Enter puts the stick on the Workbench. Eject it here before you pull it out. The size and name here are examples.', href: '/guides/disks-and-workbench/#usb-sticks', link: 'USB sticks' },
			{ label: 'USB automatic', choices: ['Off', 'On'], text: 'Since v1.57, on the Pi 4, 400 and 500 only. A stick then appears on the Workbench as soon as you plug it in.', href: '/guides/disks-and-workbench/#usb-sticks', link: 'USB sticks' },
			{ label: 'Driver', shows: '2 DRIVES OK', text: 'How many hard disks were found at the start.' },
			{
				label: 'New hard disk',
				choices: ['500 MB  Enter', '1 GB  Enter', '2 GB  Enter', 'Folder  Enter', '50 MB  Enter', '100 MB  Enter', '250 MB  Enter'],
				text: 'Makes an empty hard disk on the SD card, without a PC. The last choice makes a folder.',
				href: '/guides/disks-and-workbench/#install-workbench-31',
				link: 'Install Workbench 3.1',
			},
		],
	},
	{
		name: 'Controller',
		text: 'Joysticks, gamepads and the mouse.',
		rows: [
			{ label: 'Set to default', shows: 'Enter', text: 'Since v1.76. Puts the buttons, autofire, the port and the CD32 pad back to how they were on a new card.' },
			{
				label: 'My setup',
				choices: ['Shooter', 'Racing'],
				text: 'Since v1.76. Changes between the setups you have saved, for example one with autofire and one without. The names here are examples.',
				href: '/guides/picture-sound-controllers/#a-setup-for-each-kind-of-game',
				link: 'A setup for each kind of game',
			},
			{ label: 'Save setup as', shows: 'Enter', text: 'Keeps the settings of this page under a name that you type. There is room for eight.' },
			{ label: 'Delete my setup', shows: 'Enter', text: 'Deletes the setup shown in My setup, after asking.' },
			{ label: 'Controller', shows: 'none connected', text: 'Shows how many controllers are connected. Since v1.72 it also names a USB controller that Pi4000 cannot use.', href: '/guides/picture-sound-controllers/#controllers', link: 'Controllers' },
			{ label: 'Amiga port', choices: ['Port 2', 'Port 1'], text: 'Which of the Amiga’s two sockets the controller is in. Most games want port 2.' },
			{ label: 'Fire', choices: ['Button 1', 'Button 2', 'Button 3', 'Button 4'], text: 'Which button is fire. Press Enter, then the button you want.' },
			{ label: 'Fire 2', choices: ['Button 2', 'Button 3', 'Button 4', 'Button 1'], text: 'The button for the second fire button.' },
			{ label: 'Jump', choices: ['none', 'Button 1', 'Button 2', 'Button 3'], text: 'A button that acts like pushing the stick up.' },
			{ label: 'Autofire', choices: ['none', 'Button 1', 'Button 2', 'Button 3'], text: 'A button that fires again and again while you hold it.' },
			{ label: 'Autofire rate', choices: ['medium', 'fast', 'slow'], text: 'How fast autofire is.' },
			{ label: 'Keyboard joystick', choices: ['Arrows+Ctrl', 'Arrows+Ctrl+Alt', 'Keypad+0', 'WASD+Alt', 'Off'], text: 'Plays joystick games with the keyboard. With Arrows+Ctrl+Alt (since v1.79), Alt is the second fire button, for games that jump with it.' },
			{ label: 'Keyboard autofire', choices: ['Off', 'On'], text: 'Autofire for the keyboard joystick.' },
			{ label: 'Mouse speed', choices: ['100%', '125%', '150%', '200%', '250%', '50%', '75%'], text: 'How far the pointer moves.' },
			{ label: 'Buttons held', shows: '-', text: 'Shows the numbers of the buttons you are holding, to find out which is which.' },
		],
	},
	{
		name: 'CD32 pad',
		text: 'Which button of your controller is which. Since v1.72.',
		rows: [
			{
				label: 'CD32 pad',
				choices: ['Off', 'On'],
				text: 'On makes your controller the seven button pad of the CD32, for games that know it. The rows below then rest, except for the menu button. Not tested on a real Pi yet.',
				href: '/guides/picture-sound-controllers/#cd32-pad',
				link: 'CD32 pad',
			},
			{ label: 'Device', shows: 'USB 045E:028E', text: 'The controller you are setting up. Press a button on it first. The number here is an example.' },
			{
				label: 'Assign all',
				shows: 'Enter = start',
				text: 'Asks for one button after the other. Press it on the controller, or Enter if there is no such button. Afterwards every button reaches the Amiga. Not tested on a real Pi yet.',
				href: '/guides/picture-sound-controllers/#set-up-the-buttons-of-your-controller',
				link: 'Set up the buttons',
			},
			{ label: 'Up', shows: 'Direction up', text: 'The direction up. Press Enter to set this row alone.' },
			{ label: 'Down', shows: 'Direction down', text: 'The direction down.' },
			{ label: 'Left', shows: 'Direction left', text: 'The direction left.' },
			{ label: 'Right', shows: 'Direction right', text: 'The direction right.' },
			{ label: 'Cross / A', shows: 'Button 1', text: 'The lower of the four buttons. It is Fire at first, and red on a CD32 pad.' },
			{ label: 'Circle / B', shows: 'Button 2', text: 'The right one of the four buttons. It is Fire 2 at first, and blue on a CD32 pad.' },
			{ label: 'Square / X', shows: 'Button 3', text: 'The left one of the four buttons. It is green on a CD32 pad.' },
			{ label: 'Triangle / Y', shows: 'Button 4', text: 'The upper one of the four buttons. It is yellow on a CD32 pad.' },
			{ label: 'L1', shows: 'Button 5', text: 'The left shoulder button.' },
			{ label: 'R1', shows: 'Button 6', text: 'The right shoulder button.' },
			{ label: 'L2', shows: 'Button 12', text: 'The left trigger. The Amiga gets it as the key ( of the number pad.' },
			{ label: 'R2', shows: 'Button 13', text: 'The right trigger. The Amiga gets it as the key ) of the number pad.' },
			{ label: 'L3 (stick)', shows: 'Button 9', text: 'Pressing the left stick.' },
			{ label: 'R3 (stick)', shows: 'Button 10', text: 'Pressing the right stick.' },
			{ label: 'Select', shows: 'Button 7', text: 'The Amiga gets it as the key / of the number pad.' },
			{ label: 'Start', shows: 'Button 8', text: 'It is Play/Pause on a CD32 pad.' },
			{ label: 'Home / PS', shows: 'Button 11', text: 'The Amiga gets it as the key * of the number pad.' },
			{ label: 'Remove setup', shows: 'Enter', text: 'Forgets what you have set for this controller.' },
			{ label: 'Menu button', choices: ['none', 'Button 9', 'Button 10'], text: 'Since v1.50, and here since v1.76. A button that opens this menu, so that you can use it without a keyboard. Press Enter, then the button you want. Tested on a Pi 500 only.' },
		],
	},
	{
		name: 'Bluetooth',
		text: 'Wireless controllers. The Pi 500 and 5 take one at a time.',
		rows: [
			{ label: 'Bluetooth', choices: ['On', 'Off'], text: 'Since v1.98. Switches Bluetooth on or off at once, without Save. Your controllers stay paired. Not tested on a real Pi yet.' },
			{ label: 'Status', shows: 'ready', text: 'Shows whether a controller is connected.' },
			{ label: 'Search controllers', choices: ['Enter'], text: 'Put the controller into pairing mode first. After about 15 seconds the controllers nearby are listed. Choose one to pair it. Next time it connects by itself.', href: '/guides/picture-sound-controllers/#bluetooth-controllers', link: 'Bluetooth controllers' },
			{ label: 'Paired', choices: ['1'], text: 'How many controllers Pi4000 knows. Enter makes it forget them all, after asking. Since v1.83 they then stay away until you search for them again.' },
		],
	},
	{
		name: 'WLAN',
		text: 'Copy files without taking the card out, and take the Amiga online.',
		rows: [
			{ label: 'WLAN', choices: ['On', 'Off'], text: 'Switches WLAN on or off.', href: '/guides/network/', link: 'WLAN and network' },
			{ label: 'Network', shows: 'HomeNetwork', text: 'Press Enter for the list of networks, choose yours and type the password. The name here is an example.' },
			{ label: 'Status', shows: 'connected', text: 'Shows whether the Pi is connected.' },
			{ label: 'File page', shows: 'http://192.168.1.42', text: 'Open this address in a browser, also on a phone, to copy files to the card.' },
			{ label: 'Share', shows: '\\\\PI4000\\amiga', text: 'The card as a network drive for Windows Explorer and the Mac Finder.' },
			{ label: 'Share password', shows: 'amiga', text: 'The password for the network drive. Any user name will do.' },
			{
				label: 'Amiga in network',
				choices: ['Behind the Pi', 'Own address'],
				text: 'Since v1.47. With its own address the Amiga is a device of its own in your home network. This is only partly proven.',
				href: '/guides/network/#let-other-devices-reach-the-amiga',
				link: 'Own address',
			},
		],
	},
	{
		name: 'Sound',
		text: 'Where the sound goes, and how it is mixed.',
		rows: [
			{ label: 'Sound output', choices: ['HDMI', 'Jack'], text: 'HDMI, or the headphone jack of a Pi 3. A Pi 3 is set to the jack at first, and HDMI is then silent. USB appears here once a USB sound card is found.', href: '/guides/picture-sound-controllers/#sound', link: 'Sound' },
			{ label: 'Volume', choices: ['100%', '150%', '200%', '300%', '400%', 'Mute', '10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%'], text: 'From mute to 400%.' },
			{
				label: 'CD music',
				choices: ['100%', '0%', '10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%'],
				text: 'Since v1.68. How loud the audio tracks of a CD are. Not tested on a real Pi yet.',
				href: '/guides/cd-rom/#music-from-cds',
				link: 'Music from CDs',
			},
			{
				label: 'Floppy sounds',
				choices: ['0%', '10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%', '100%'],
				text: 'Since v1.67. Lets you hear the head step, the motor turn, and a disk go in or out. 0% is off. Not tested on a real Pi yet.',
				href: '/guides/picture-sound-controllers/#floppy-drive-sounds',
				link: 'Floppy drive sounds',
			},
			{ label: 'Stereo', choices: ['Amiga (100%)', '75%', '50%', '25%', 'Mono'], text: 'An Amiga plays two channels hard left and two hard right. Lower values bring them together, which is nicer with headphones.' },
			{
				label: 'Pseudo stereo',
				choices: ['Off', '10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%', '100%'],
				text: 'Since v1.68. Each side also gets some of the other one, a moment later. This sounds less hard with headphones. Not tested on a real Pi yet.',
				href: '/guides/picture-sound-controllers/#pseudo-stereo',
				link: 'Pseudo stereo',
			},
			{ label: 'Stereo delay', choices: ['12 ms', '18 ms', '23 ms', '1 ms', '3 ms', '6 ms'], text: 'How much later the other side is heard with pseudo stereo.' },
			{ label: 'Audio filter', choices: ['Off', 'A500', 'A1200/A4000 (LED)'], text: 'Makes the sound as soft as on the real machines.' },
			{ label: 'Sound channels', choices: ['All', 'Only 0', 'Only 1', 'Only 2', 'Only 3'], text: 'Plays only some of the four channels, to find one that sounds wrong. This is not saved.' },
		],
	},
	{
		name: 'Menu',
		text: 'The menu itself.',
		rows: [{ label: 'Language', choices: ['English', 'Deutsch', 'Español', 'Français', 'Italiano'], text: 'English or German, and since v2.02 Spanish, French and Italian. You can add another one with a text file.', href: '/reference/keys-and-menus/#menu-language', link: 'Menu language' }],
	},
];

export const actions = [
	{ name: 'Save', line: 'Write the settings to the card', hint: 'Enter (restarts when the system changed)', text: 'Keeps your settings. Without it they are gone after a restart.' },
	{ name: 'Defaults', line: 'Back to the defaults (then Save)', hint: 'Enter', text: 'Sets everything back to how it was on a new card.' },
	{ name: 'Restart', line: 'Restart the Pi with the saved settings', hint: 'Enter', text: 'Restarts without saving.' },
	{ name: 'Power off', line: 'Write the drives back, then switch off', hint: 'Enter', text: 'Finishes writing and then tells you when you can switch off. Use it before you pull the power.' },
	{ name: 'Close', line: 'Close the menu', hint: 'Enter / Esc', text: 'The Amiga carries on where it stopped.' },
	{ name: 'Help', line: 'Which files go into which folder', hint: 'Enter', text: 'Shows the folders, all keys and how to set up the graphics card, on the screen.' },
];
