export const name="tsunami";
export const id="dl_af76addf23144c5d9fe6";
export const url=new URL("../icons/nature/hazards-disasters/tsunami/tsunami.svg?v=8021c2b7423d81bab8a02e82350fdd7a47de5ea036caef732970bd5de3c3f057",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
