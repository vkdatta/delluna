export const name="ac-unit-bold";
export const id="dl_1fc307770dd243d4afd6";
export const url=new URL("../icons/icons-all/ac-unit/ac-unit-bold.svg?v=8cc2861056410fa3aba836dcea5013364857036df29e2ee05e20a4923d59f4a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
