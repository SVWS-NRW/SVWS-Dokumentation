import { defineLoader } from 'vitepress'

export interface Data {
	buildDate: number;
	version: string;
}

declare const data: Data
export { data }

export default defineLoader({
	async load(): Promise<Data> {
		return { buildDate: Date.now(), version: '1.5.2' };
	},
})