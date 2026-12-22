export const name="mood-heart";
export const id="dl_b7e51ae0b52af69e6f0d";
export const url=new URL("../icons/people/faces-emotions/mood-heart/mood-heart.svg?v=df535a9a30df56c6ea58afe8edd6165aa33bf448ee676ddf199927d0fa8e7848",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
