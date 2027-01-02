export const name="hand-package-fill";
export const id="dl_7dc9704641b464bf7666";
export const url=new URL("../icons/people/hands-gestures/hand-package/hand-package-fill.svg?v=705241cb97cd4a3bfc8cdf133a749308eda07e0345d63b1ec5b5faf468b276b3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
