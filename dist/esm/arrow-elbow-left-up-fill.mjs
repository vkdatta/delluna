export const name="arrow-elbow-left-up-fill";
export const id="dl_89d5ff13ce164340a6a5";
export const url=new URL("../icons/arrows/straight/arrow-elbow-left-up/arrow-elbow-left-up-fill.svg?v=202e5ccb10d1b95546f4c074d95801230e19a3653d3026c5a24c79ea750e6304",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
