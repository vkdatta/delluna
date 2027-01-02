export const name="arrow-elbow-right-up";
export const id="dl_badb54b4c740421eb70b";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-right-up/arrow-elbow-right-up.svg?v=e77aed96c4469849767c7394dc342910fc15aac4d8fa77ec4445fd6ebf79508b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
