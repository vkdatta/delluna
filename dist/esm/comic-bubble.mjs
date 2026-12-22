export const name="comic-bubble";
export const id="dl_52210a2ac76ea0f5b46e";
export const url=new URL("../icons/data-charts/charts/comic-bubble/comic-bubble.svg?v=3a1fed95857d48b94c2673a6899bca436a001e405a14d84fd1f7e26320951c4c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
