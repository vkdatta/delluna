export const name="arrow-down-lucide";
export const id="dl_df11064ebc1c49888595";
export const url=new URL("../icons/arrows/straight/arrow-down-lucide/arrow-down-lucide.svg?v=5b595fb72ee76ea69100d02e3d3b8b466d15c90fbe018e883b3c7a92647f936d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
