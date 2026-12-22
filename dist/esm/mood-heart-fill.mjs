export const name="mood-heart-fill";
export const id="dl_8a5dd3a2f5d000178bb3";
export const url=new URL("../icons/people/faces-emotions/mood-heart/mood-heart-fill.svg?v=63214fd08df0b5203393cee804c8838dd27426a570a40a1fe4641afd221b8eb6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
