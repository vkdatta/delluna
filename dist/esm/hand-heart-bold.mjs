export const name="hand-heart-bold";
export const id="dl_640f127094c54f1b8705";
export const url=new URL("../icons/people/hands-gestures/hand-heart/hand-heart-bold.svg?v=81c7e8b3426ebf524489a580e36b3f9cb2f46fd11688c0d23e0fca26a7244639",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
