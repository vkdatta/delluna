export const name="comic-bubble";
export const id="dl_52210a2ac76ea0f5b46e";
export const url=new URL("../icons/data-charts/charts/comic-bubble/comic-bubble.svg?v=2b116fec8e791eaf615827157bf4a984802216433157b3a972216acf8d4633df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
