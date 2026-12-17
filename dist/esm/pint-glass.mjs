export const name="pint-glass";
export const id="dl_f27d9e570d4a4d878aed";
export const url=new URL("../icons/food-drink/drinks/pint-glass/pint-glass.svg?v=b8fa4ace14298c5b5be6742c43c810a5c08f5f829a5b5c7a86c10696db96ccaf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
