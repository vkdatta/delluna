export const name="widget-small-fill";
export const id="dl_1db7d5f23c885c3fb1e3";
export const url=new URL("../icons/mobile/apps/widget-small/widget-small-fill.svg?v=f4d49f66476b68c52c17e5b23cea469e53f4fa50e2bf444f1de42eabdf70f52d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
