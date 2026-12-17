export const name="cactus";
export const id="dl_bcc19d53df6a4347a1d6";
export const url=new URL("../icons/nature/plants-trees/cactus/cactus.svg?v=65b1bd1d59bb68238b9aa5236cf8f07e4fe2bf011a65548bc55cb5bffe9e75f1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
