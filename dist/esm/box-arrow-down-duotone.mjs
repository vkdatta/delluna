export const name="box-arrow-down-duotone";
export const id="dl_09746bf59c034c88967c";
export const url=new URL("../icons/ui/layout-panels/box-arrow-down/box-arrow-down-duotone.svg?v=9f053bd44eb49138a76cc79df359fcd66660c0c7e3b1f6c23f6d7753324ef34a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
