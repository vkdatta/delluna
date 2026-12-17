export const name="link-simple-break";
export const id="dl_3a5177b9e14a4a50ba8e";
export const url=new URL("../icons/communication/sharing-links/link-simple-break/link-simple-break.svg?v=6908dea8c0f5b94e9c92b2fe552ab47b6b08d0010391721ccb0b844eb5d2cbd1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
