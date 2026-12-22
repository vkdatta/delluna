export const name="arrow-fat-down-duotone";
export const id="dl_1c2ad9ba224749acb615";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-down/arrow-fat-down-duotone.svg?v=6b52bd8415cc3ba000377440b48f0d2e03f4ac3fe819e12075c0e4e2ba8de1a6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
