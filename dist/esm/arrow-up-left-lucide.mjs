export const name="arrow-up-left-lucide";
export const id="dl_a1c81d2a7ca54493b25e";
export const url=new URL("../icons/arrows/straight/arrow-up-left-lucide/arrow-up-left-lucide.svg?v=1978f63fd1af552591d219f3e671514bea3284736c3bff7cafe90e6434839943",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
