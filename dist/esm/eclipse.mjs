export const name="eclipse";
export const id="dl_f9ab737aa01b4350ad34";
export const url=new URL("../icons/nature/space-landscape-fire/eclipse/eclipse.svg?v=c89ffef1442fe4f0a2ec4c2f5355e5e97a9e04b27a633fdd31f73e12f4f0de68",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
