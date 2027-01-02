export const name="bottom-sheets-fill";
export const id="dl_6e8cd3c17d5bba8685dc";
export const url=new URL("../icons/ui/windows-tabs/bottom-sheets/bottom-sheets-fill.svg?v=76073d13e4a89f575709cec3589afbbd19f693f325038ca798325feb3275363c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
