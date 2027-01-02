export const name="all-inbox-fill";
export const id="dl_3687207ea7e0555aec3d";
export const url=new URL("../icons/communication/email/all-inbox/all-inbox-fill.svg?v=1c84a3c9794af7a0b4c008229e1bff34db35c94e2b11052c8a1dfe6f31bbe845",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
