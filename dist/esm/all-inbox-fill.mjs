export const name="all-inbox-fill";
export const id="dl_3687207ea7e0555aec3d";
export const url=new URL("../icons/communication/email/all-inbox/all-inbox-fill.svg?v=2d6daf87cdea39dd2ee8803692bdcbed9f15c99c65488ede7a3ddbad947a9c71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
