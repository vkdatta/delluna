export const name="vacuum-2-fill";
export const id="dl_83f44a9ce16adca6e2ee";
export const url=new URL("../icons/smart-home/appliances-kitchen/vacuum-2/vacuum-2-fill.svg?v=87ef6777b9af7d081b1600f31ab8304e0543fa725294eb27c95792ad20f5d95a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
