// Markdown: shows **F11 → System → Kickstart** as a path through the Pi4000 menu,
// and bold key names such as **F12** or **Ctrl + Esc** as keys.
const key =
	/^(F\d+|Esc|Enter|Tab|Backspace|Print|Ctrl|Alt|Shift|Fn|(left|right) (Ctrl|Alt|Shift)|both Amiga keys)$/;

export const menuPaths = {
	name: 'menu-paths',
	element: {
		filter: ['strong'],
		visit(node, ctx) {
			const text = ctx.textContent(node);
			if (text.startsWith('F11 → ') || text.startsWith('F11 > ')) {
				const parts = text.split(/ [→>] /);
				return {
					type: 'element',
					tagName: 'strong',
					properties: { className: ['menu-path'] },
					children: parts.flatMap((part, i) => [
						...(i ? [{ type: 'text', value: ' → ' }] : []),
						{ type: 'element', tagName: 'span', properties: {}, children: [{ type: 'text', value: part }] },
					]),
				};
			}
			const keys = text.split(' + ');
			if (keys.every((k) => key.test(k)))
				return {
					type: 'element',
					tagName: 'span',
					properties: { className: ['keys'] },
					children: keys.flatMap((k, i) => [
						...(i ? [{ type: 'text', value: ' + ' }] : []),
						{ type: 'element', tagName: 'kbd', properties: {}, children: [{ type: 'text', value: k }] },
					]),
				};
		},
	},
};
