export const name="list-chevrons-up-down-bold";
export const id="dl_c641cc5efda54ff18fa4";
export const url=new URL("../icons/delluna-chevrons-6-weights/list-chevrons-up-down/list-chevrons-up-down-bold.svg?v=f666ec9c1d524462815e17c6526c318edc11ab179acb785c7e08cfb0f977daf3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
