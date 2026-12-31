export const name="presentation-chart-duotone";
export const id="dl_3a1bce5ab88c4f72b998";
export const url=new URL("../icons/media/video-cinema/presentation-chart/presentation-chart-duotone.svg?v=4ad46ec6414bcccda58f70b9819d2467536519a107f94e6b98022027721a532f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
