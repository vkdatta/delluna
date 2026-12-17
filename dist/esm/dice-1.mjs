export const name="dice-1";
export const id="dl_85aabfbcdf284c1a944e";
export const url=new URL("../icons/leisure/games-toys/dice-1/dice-1.svg?v=771e7c26a629e1f53ade17ee240c0526a92bda9b5f4ba9efa9378caec518bb76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
