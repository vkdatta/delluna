export const name="arrows-split-fill";
export const id="dl_52d725e00898402c8473";
export const url=new URL("../icons/arrows/swap-sync/arrows-split/arrows-split-fill.svg?v=04eb17c39968ed25fe4239e34b98985a3c8c2194855f81f41ac2e9ab18a71a05",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
