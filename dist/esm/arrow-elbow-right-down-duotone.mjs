export const name="arrow-elbow-right-down-duotone";
export const id="dl_98b0e45ccd0c4495883d";
export const url=new URL("../icons/arrows/straight/arrow-elbow-right-down/arrow-elbow-right-down-duotone.svg?v=da80f98814ef69f0730eb95110e272e5009bc392a627e67e4773737ec8c85322",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
