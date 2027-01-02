export const name="multimodal-hand-eye-fill";
export const id="dl_6da657c5d7883751ccd5";
export const url=new URL("../icons/people/hands-gestures/multimodal-hand-eye/multimodal-hand-eye-fill.svg?v=48c7cf984a1578647954ca85b6b77bbd8391f44d0fa50bdedba5df5f8cf61e94",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
