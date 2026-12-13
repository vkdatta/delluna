export const name="arrow-circle-down-left-fill";
export const id="dl_20c7d10227ca487e8192";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-down-left/arrow-circle-down-left-fill.svg?v=08d24246c72cfcb2802d75d78653a846596f1fc21a63e1cf048967a2235985db",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
