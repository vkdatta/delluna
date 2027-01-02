export const name="planet";
export const id="dl_ba4f5ae8fc19188c474a";
export const url=new URL("../icons/nature/space-landscape-fire/planet/planet.svg?v=49927ef5bc0e5bc93163dc7d5fd8ad342fc5663d23be942dd4e5abe9a53e2001",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
