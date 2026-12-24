export function print(values: (number | string)[]): undefined {
	values.forEach(value => {
		console.warn(value)
	})
	return undefined
}

// Allowed by `array-simple` and `checkArguments: false`.
export async function load(values: Array<number | string>): Promise<undefined> {
	return new Promise(resolve => {
		print(values)
		resolve(undefined)
	})
}
