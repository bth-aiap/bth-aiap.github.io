// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://bth-aiap.github.io',
	integrations: [
		starlight({
			title: 'AIAP · DV1747',
			defaultLocale: 'root',
			locales: { root: { label: 'Svenska', lang: 'sv' } },
			sidebar: [
				{
					label: 'Börja här',
					items: ['kursen', 'kunskap/agenter'],
				},
				{
					label: 'Del 0 – Startbanan (på webben)',
					items: [
						'del0',
						'del0/setup',
						'del0/forsta-sessionen',
						'del0/in-i-harnessen',
					],
				},
				{
					label: 'Del 1 – Hobbyprojekt',
					items: ['del1', 'uppgifter/del1'],
				},
				{
					label: 'Del 2 – Webbapplikationer',
					items: ['del2', 'uppgifter/del2'],
				},
				{
					label: 'Del 3 – Verksamhetskritiskt',
					items: ['del3', 'uppgifter/del3'],
				},
				{
					label: 'Kunskapsbank',
					items: [
						'kunskap/verifiering',
						'del0/llm-bakgrund',
						'del0/harness',
						'del0/fler-verktyg',
						'kunskap/entreprenorskap',
						'kunskap/etik_och_hallbarhet',
					],
				},
				{
					label: 'Examination',
					items: [
						'kunskap/examination',
						'kunskap/seminarier',
						'kunskap/kodgranskning',
					],
				},
			],
			customCss: ['./src/styles/custom.css'],
			pagination: false,
		}),
	],
});
