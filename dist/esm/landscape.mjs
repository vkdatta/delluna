export const name="landscape";
export const id="dl_6ba092a80002ee9b9dfd";
export const url=new URL("../icons/nature/space-landscape-fire/landscape/landscape.svg?v=087c35c283280a8ad0f02c0426742720fc2768c5ea653482c057396d5353320c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
