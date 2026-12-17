export const name="number-four-fill";
export const id="dl_4d559be18edb42878bd7";
export const url=new URL("../icons/math/numbers/number-four/number-four-fill.svg?v=896d2c6dbc10b948252dd202917563f32376a327e7c00def8bd13bb8018895af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
