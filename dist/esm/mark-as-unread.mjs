export const name="mark-as-unread";
export const id="dl_0e9d970d295bfb2cb507";
export const url=new URL("../icons/communication/email/mark-as-unread/mark-as-unread.svg?v=61bb86538d3f306dab849d57225f289efd506de99d2b0e6ac40a3415b5cf3e88",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
