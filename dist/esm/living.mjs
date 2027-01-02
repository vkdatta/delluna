export const name="living";
export const id="dl_b4f1f9fd6ed2bc2d1edb";
export const url=new URL("../icons/smart-home/doors-windows-furniture/living/living.svg?v=3e5e8f274a8a90267502fd1315e498e29ff9627613f99b4556f824abb326fd3f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
