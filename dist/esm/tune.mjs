export const name="tune";
export const id="dl_163a91981ed8ea261072";
export const url=new URL("../icons/ui/selection-controls/tune/tune.svg?v=f404cf373506b25fefab4c5ad43feb5f55a0e8bd913d0d1c3a64bd515029b54d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
