export const name="arrow-elbow-down-left-duotone";
export const id="dl_499a8427948b4e5ebe51";
export const url=new URL("../icons/arrows/straight/arrow-elbow-down-left/arrow-elbow-down-left-duotone.svg?v=8ea7782a57ed066bcff5410618a4fd24335946a3305c7c1c68474946255b3f1e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
