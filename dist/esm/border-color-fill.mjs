export const name="border-color-fill";
export const id="dl_fc2d42a19a95efa4d633";
export const url=new URL("../icons/text-editing/tables/border-color/border-color-fill.svg?v=15dc6e2c79d34fcb540e39807c7725f4f0e2dd6e69f4c31e93a99bb83818f54f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
