export const name="arrow-elbow-left-down-duotone";
export const id="dl_6c5d7a1dd5f34eeca751";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-left-down/arrow-elbow-left-down-duotone.svg?v=87e769f3db17b156ffbd5718ddaa77a7deff11e4012a9102df46f73d2b3a7c6f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
