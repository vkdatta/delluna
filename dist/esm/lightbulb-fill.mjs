export const name="lightbulb-fill";
export const id="dl_482bae43798e499fad04";
export const url=new URL("../icons/smart-home/lighting/lightbulb/lightbulb-fill.svg?v=31539e7dee97567a4fa3e5c8c8830cf4e23a1050d073b6f871ebb07d1694e664",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
