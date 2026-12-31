export const name="arrow-elbow-down-right-fill";
export const id="dl_80930e6146f4426480e8";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-down-right/arrow-elbow-down-right-fill.svg?v=bb1e7ac40d12d944687701ef9de1356bf84400e685c18a20bc4b908fbe7d6406",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
