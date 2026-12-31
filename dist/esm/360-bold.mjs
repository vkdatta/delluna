export const name="360-bold";
export const id="dl_08416fcbb6f5460f950c";
export const url=new URL("../icons/math/numbers/360/360-bold.svg?v=d78d41d500bdeadd2bd3e5aa8351eeef0e727a6373ec9f7913628a5ac5abd807",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
