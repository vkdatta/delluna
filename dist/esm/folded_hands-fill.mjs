export const name="folded_hands-fill";
export const id="dl_b2f3d2feb90d8c6c51f5";
export const url=new URL("../icons/people/hands-gestures/folded_hands/folded_hands-fill.svg?v=cbbc231531d15067fbad842493d3f79f25dde3f6047dc2a7bfa15f2082f276da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
