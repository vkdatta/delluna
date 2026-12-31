export const name="check-square-offset";
export const id="dl_0c529e852e5047dba609";
export const url=new URL("../icons/ui/selection-controls/check-square-offset/check-square-offset.svg?v=8d50d49e9b26d39aecfe101a995b4a7b7e1b213ee0525ce2dc1bd8a3fd6ceb2f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
