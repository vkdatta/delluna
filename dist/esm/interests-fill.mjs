export const name="interests-fill";
export const id="dl_c26f9d80ed709640db24";
export const url=new URL("../icons/symbols/ratings-favorites/interests/interests-fill.svg?v=6f67898aaf8a34957100eab67fd1c977cd9f3b11266a27f94c3dd3912980edc5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
