export const name="pest-control-rodent-fill";
export const id="dl_1fd401bcef7d4418ee2c";
export const url=new URL("../icons/nature/animals-insects/pest-control-rodent/pest-control-rodent-fill.svg?v=bc85fcab9781cabc30dd59e0f79901f94eb816945d7130a893821154e6182c93",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
