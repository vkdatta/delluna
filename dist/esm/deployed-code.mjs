export const name="deployed-code";
export const id="dl_77c9a71f95b25064e3b6";
export const url=new URL("../icons/development/code/deployed-code/deployed-code.svg?v=d3fc027150e7dd343e1ec45e5dbd2548862b09443a0a320debe0198276343540",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
