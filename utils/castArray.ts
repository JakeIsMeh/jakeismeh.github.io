export function castArray(v: any) {
	return v ? (Array.isArray(v) ? v : [v]) : [];
}
