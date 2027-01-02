export const name="home-max";
export const id="dl_85aab2fbd5706a74dbe4";
export const url=new URL("../icons/smart-home/nest-devices/home-max/home-max.svg?v=b7e3a5ce46c02a71e0d30bc61f9aef15e56f40465a279bb3229223d0b2995270",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
