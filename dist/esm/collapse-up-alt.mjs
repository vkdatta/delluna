export const name="collapse-up-alt";
export const id="dl_6ba092d51fa69fe26efc";
export const url=new URL("../icons/arrows/expand-collapse/collapse-up-alt/collapse-up-alt.svg?v=2027cf97a2aebbf1a882892d2919bf2aeeac88865cdbaac377e11276dceacf2b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
