export const name="ac-unit-fill";
export const id="dl_68abb972151e5c1639c2";
export const url=new URL("../icons/icons-all/ac-unit/ac-unit-fill.svg?v=5ea897c39b07b7975e756f16a56e1de2840faa720fb95ff62f06ad43738c87c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
