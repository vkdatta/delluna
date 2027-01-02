export const name="cat-duotone";
export const id="dl_8f53998a2b33413e916b";
export const url=new URL("../icons/nature/animals-insects/cat/cat-duotone.svg?v=8462e1aca5a4be2a2a28178f65b91e4f51756aeae36648d94550fa706431844a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
