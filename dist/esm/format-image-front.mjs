export const name="format-image-front";
export const id="dl_59ddc5e957402e71c546";
export const url=new URL("../icons/text-editing/formatting/format-image-front/format-image-front.svg?v=ecf250808662b73cbf79a1e18c0d0168a7b4e92a36f967e3c1b80a27e5413e77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
