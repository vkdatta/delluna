export const name="multimodal-hand-eye";
export const id="dl_c4ebe246dec0806cac0e";
export const url=new URL("../icons/people/hands-gestures/multimodal-hand-eye/multimodal-hand-eye.svg?v=7017e5372be39b131fa4dbda3017c6016a87eb747bc64de81b83ccd26708cf77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
