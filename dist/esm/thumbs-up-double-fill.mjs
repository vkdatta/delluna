export const name="thumbs-up-double-fill";
export const id="dl_0f6a95d7483076aa0dea";
export const url=new URL("../icons/people/hands-gestures/thumbs-up-double/thumbs-up-double-fill.svg?v=89ca523ce9772f86e9205630ef5ef06b3b7d41f1a37e6597fd753b8a96d53bb6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
