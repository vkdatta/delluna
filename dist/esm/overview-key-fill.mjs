export const name="overview-key-fill";
export const id="dl_30d2b855657dfd806c45";
export const url=new URL("../icons/ui/layout-panels/overview-key/overview-key-fill.svg?v=5d936ce6d38552cb6f9ab100683affc14ab43e6b78477ce9ece0f3d70163aa99",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
