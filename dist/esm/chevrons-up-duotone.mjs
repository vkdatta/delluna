export const name="chevrons-up-duotone";
export const id="dl_54c3254bba8344169ce0";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-up/chevrons-up-duotone.svg?v=9e26c79b9c65615e844e0ad6cdfa748bec42031c0abad442c6ea520664c88821",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
