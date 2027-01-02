export const name="compare-arrows-fill";
export const id="dl_646c173455c780417bbf";
export const url=new URL("../icons/arrows/swap-sync/compare-arrows/compare-arrows-fill.svg?v=4f0af1ddbac61e54aa03edec2354ce45e9b842c5dc0000616b149efdb0d123b3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
