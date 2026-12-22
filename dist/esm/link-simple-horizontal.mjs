export const name="link-simple-horizontal";
export const id="dl_9bac7ecb6f434db2b90c";
export const url=new URL("../icons/communication/sharing-links/link-simple-horizontal/link-simple-horizontal.svg?v=bf5dfcc224e12082f4c481886f202cbffb9f8402898a9d0c6bd0318070f0dd87",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
