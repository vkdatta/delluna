export const name="deceased";
export const id="dl_41fad0fc65f94d64f695";
export const url=new URL("../icons/health-medical/medical-care/deceased/deceased.svg?v=e3cbcc9f855915a91ed79d237c4dbc0e8f9c5c63aa2311be01a57e0d8744de4e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
