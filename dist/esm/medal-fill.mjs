export const name="medal-fill";
export const id="dl_80df1827891a49ac9eb5";
export const url=new URL("../icons/leisure/sports/medal/medal-fill.svg?v=f2e47d98711e5ce8d9b85484e0678149648ad467821ef6ac63b18f36b76b327e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
