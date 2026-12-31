export const name="fishing-hook";
export const id="dl_c2236589e57f4facb013";
export const url=new URL("../icons/leisure/sports/fishing-hook/fishing-hook.svg?v=e5333b3f9241582194e71c6ea3c3aac62067e25534b1584c1a2e514d4ed10abf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
