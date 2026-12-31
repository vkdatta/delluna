export const name="arrow-elbow-left-down-fill";
export const id="dl_cfd7bf2ec83a420ea58e";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-left-down/arrow-elbow-left-down-fill.svg?v=e49be7c59ce401a7cb62837ba28be9f88ca74d4bc05200a3e88a480c01e92939",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
