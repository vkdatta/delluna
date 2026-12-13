export const name="network-slash-duotone";
export const id="dl_b19ac7fedfbc4163bc0d";
export const url=new URL("../icons/shapes/basic-shapes/network-slash/network-slash-duotone.svg?v=ed20a0611ae250da31f34f3f7bb149a4c0737facdfacd3a1bf320efcbda74140",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
