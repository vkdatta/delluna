export const name="back-to-tab-fill";
export const id="dl_a91e78a2b6093ddb377c";
export const url=new URL("../icons/ui/windows-tabs/back-to-tab/back-to-tab-fill.svg?v=de525b2e2bfdfcabef5e39d1d20b5436e3dc3cd13acda24efc1d0e71409117ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
