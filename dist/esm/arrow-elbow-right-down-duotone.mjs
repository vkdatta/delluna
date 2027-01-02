export const name="arrow-elbow-right-down-duotone";
export const id="dl_98b0e45ccd0c4495883d";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-right-down/arrow-elbow-right-down-duotone.svg?v=3fc5a22f2be5626017e1715fa3b3a43844b05091ac4c9cbeb821f608d58f01f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
