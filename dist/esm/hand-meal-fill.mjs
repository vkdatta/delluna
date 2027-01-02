export const name="hand-meal-fill";
export const id="dl_5ee722831b37793e6aef";
export const url=new URL("../icons/people/hands-gestures/hand-meal/hand-meal-fill.svg?v=46e3adf036f29c7aaa3fc02a53db3ef7adaece80f46446b5c33d9963066cc8c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
