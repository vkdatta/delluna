export const name="face-4";
export const id="dl_c811e6ea83695565209c";
export const url=new URL("../icons/people/faces-emotions/face-4/face-4.svg?v=800fbcc6aba1a02ab6e8c5da38412dec42cb327faab43b34505624197d7e52c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
