export const name="arrow-circle-down-thin";
export const id="dl_d394fe1710cd4657b9e1";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-down/arrow-circle-down-thin.svg?v=91ac66126723d566c0dd0147717211207a302968710fbcb3594611c841134ba2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
