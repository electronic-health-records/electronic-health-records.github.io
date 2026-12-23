// Schema.org facts for search engines and assistants. Only what a reader can check in the source repository: no rating,
// price, user count or approval, and the clinical-use notice in the page's own language goes with it.
import { REPO, SITE_URL } from './site.ts';

const LICENCES = [
	'MIT',
	'Apache-2.0',
	'BSD-3-Clause',
	'GPL-2.0-only',
	'GPL-3.0-only',
	'OGL-UK-3.0',
	'CC-BY-SA-4.0',
	'CECILL-B'
];

export type Described = { href: string; title: string; subtitle: string };

export function jsonLd(page: Described, lang: string, brand: string, notice: string): string {
	const site = `${SITE_URL}/#website`;
	const project = `${SITE_URL}/#project`;
	const graph = {
		'@context': 'https://schema.org',
		'@graph': [
			{ '@type': 'WebSite', '@id': site, url: `${SITE_URL}/`, name: brand, about: { '@id': project } },
			{
				'@type': 'SoftwareSourceCode',
				'@id': project,
				name: brand,
				description: notice,
				codeRepository: REPO,
				programmingLanguage: ['Rust', 'TypeScript', 'Swift', 'Kotlin'],
				license: LICENCES.map((id) => `https://spdx.org/licenses/${id}.html`),
				creativeWorkStatus: 'Pre-release'
			},
			{
				'@type': 'WebPage',
				url: SITE_URL + encodeURI(page.href),
				name: page.title,
				description: page.subtitle,
				inLanguage: lang,
				isPartOf: { '@id': site },
				about: { '@id': project }
			}
		]
	};
	// A "<" in the text could end the script element, so it is written as its JSON escape.
	return JSON.stringify(graph).replaceAll('<', '\\' + 'u003c');
}
