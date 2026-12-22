export const name="bottom-sheets-fill";
export const id="dl_6e8cd3c17d5bba8685dc";
export const url=new URL("../icons/ui/windows-tabs/bottom-sheets/bottom-sheets-fill.svg?v=0b6813a8193e3b11751202ead703e613890ed4e120c9bf4efa0eef6ee8d541f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
