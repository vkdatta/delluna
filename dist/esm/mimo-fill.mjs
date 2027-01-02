export const name="mimo-fill";
export const id="dl_ad0649d6b014d7a55d4b";
export const url=new URL("../icons/development/code/mimo/mimo-fill.svg?v=3137e1a7bde674cac3ce6602682146998c96b72a708cc785fcba4d0466f461dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
