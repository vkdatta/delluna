export const name="chevron-up-duotone";
export const id="dl_eccd552f02aa468ab0c6";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-up/chevron-up-duotone.svg?v=83ec5fe4dd96682c1ae65579cc5703017f9033c9e1c7f7cd634d9d64e205023d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
