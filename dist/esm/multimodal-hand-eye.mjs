export const name="multimodal-hand-eye";
export const id="dl_c4ebe246dec0806cac0e";
export const url=new URL("../icons/people/hands-gestures/multimodal-hand-eye/multimodal-hand-eye.svg?v=2055b0940f962dce6c2be5fa9b8d3ab019e94eb586281c18aee3e53d17e84299",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
