export const name="hands-praying-duotone";
export const id="dl_3bda0eb30baa4e49a4d8";
export const url=new URL("../icons/people/hands-gestures/hands-praying/hands-praying-duotone.svg?v=2cbd126334c4b9aa45b13fbbf85f2e7f48f8d333708959b218df0d3d2f99dc67",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
