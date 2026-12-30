export const name="chevrons-down-bold";
export const id="dl_a57cd465d96c4d59a369";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-down/chevrons-down-bold.svg?v=40a0739055e2dc8740c1c1969270eb7988d8f8b766710bb476ddc323571f2acd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
