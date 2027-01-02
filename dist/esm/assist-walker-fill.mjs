export const name="assist-walker-fill";
export const id="dl_4c67bf6db9716963bb60";
export const url=new URL("../icons/people/accessibility/assist-walker/assist-walker-fill.svg?v=9a38a8a9bb82ff62388274a615983a7ecad076d2c86dc6bfb1fbef884c7c20e2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
