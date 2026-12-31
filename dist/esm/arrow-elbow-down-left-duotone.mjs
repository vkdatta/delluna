export const name="arrow-elbow-down-left-duotone";
export const id="dl_499a8427948b4e5ebe51";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-down-left/arrow-elbow-down-left-duotone.svg?v=dfcb8210055bc51267f53a90d653763c72215d31c0ccba68fd1e6a8903ac2091",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
