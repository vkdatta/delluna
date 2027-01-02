export const name="hand-meal";
export const id="dl_05649127c09df43e0cf4";
export const url=new URL("../icons/people/hands-gestures/hand-meal/hand-meal.svg?v=227bd91a3337d517cd0f1785fdbfeb1042487a369e3222683e8a8ca26f4e3584",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
