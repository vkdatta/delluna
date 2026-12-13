export const name="arrow-circle-down-right-duotone";
export const id="dl_0ba6300a803440bb8805";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-down-right/arrow-circle-down-right-duotone.svg?v=b69dc1609f79fead297c7ca1a1ee6662eb4b3046fa06456d65e7d95f024dda17",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
