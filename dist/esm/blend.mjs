export const name="blend";
export const id="dl_dd41c9fc6f6f4ccc8148";
export const url=new URL("../icons/drawing-design/color-effects/blend/blend.svg?v=1df4c2bec6a9f4b7a8725ddbe186ebee63058d8178d56603fb03609501196b49",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
