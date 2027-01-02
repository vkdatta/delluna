export const name="line-start-circle";
export const id="dl_6bd2fa4c6d3cee73fcb7";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-start-circle/line-start-circle.svg?v=ff2cd4eac754c4feb89c5bcc348681faf1d8f30f60a9680ab643c28942e2b4b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
