export const name="rotate-ccw-clock";
export const id="dl_c84fdcb5c2ef4728afc6";
export const url=new URL("../icons/arrows/swap-sync/rotate-ccw-clock/rotate-ccw-clock.svg?v=d3098264ace685d39669b666a5e1634476e26940a44d3e52b3cc45dba2d3e432",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
