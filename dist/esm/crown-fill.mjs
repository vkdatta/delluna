export const name="crown-fill";
export const id="dl_6b23fab2afa24bdf931e";
export const url=new URL("../icons/leisure/fashion/crown/crown-fill.svg?v=a285272ce54401826e1458e5437aaa5dd78b5bb92b75092093f091eb024b0a45",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
