export const name="vertical-split-fill";
export const id="dl_521e71d51ccd392c9b09";
export const url=new URL("../icons/ui/layout-panels/vertical-split/vertical-split-fill.svg?v=6e9ee2c9959aa2872a1371340cc5c5fb2cdea936be3ecdd319d72e7ea90994d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
