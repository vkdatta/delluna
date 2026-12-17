export const name="hand-pointing-thin";
export const id="dl_f94522bd94d94f95a106";
export const url=new URL("../icons/people/hands-gestures/hand-pointing/hand-pointing-thin.svg?v=5a43e7504b33b857f21d96d4217014d21950c03d92d72656d7989b7142c0a47e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
