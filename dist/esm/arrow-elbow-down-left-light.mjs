export const name="arrow-elbow-down-left-light";
export const id="dl_1c718e6a60c64d0a97fc";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-down-left/arrow-elbow-down-left-light.svg?v=09dcb555a762c48b0feb30430894b284f1ebc3cf35f8dfd476ab9418bc94dd58",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
