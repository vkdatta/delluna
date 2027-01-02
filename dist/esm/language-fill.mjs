export const name="language-fill";
export const id="dl_21f8d93101d956498e44";
export const url=new URL("../icons/maps-places/globes-world/language/language-fill.svg?v=158a1cfafff456000925c058af20ece5e727a61720b886399dfd0bfc70e82114",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
