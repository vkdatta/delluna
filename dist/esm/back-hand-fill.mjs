export const name="back-hand-fill";
export const id="dl_890590def2ca3c99eac5";
export const url=new URL("../icons/people/hands-gestures/back-hand/back-hand-fill.svg?v=15614176defc257bde6b8e4f0625206fca5a7773d180a358dde0c9d888a82416",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
