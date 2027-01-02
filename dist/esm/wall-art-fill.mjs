export const name="wall-art-fill";
export const id="dl_f951d8192eb9d1130a2a";
export const url=new URL("../icons/drawing-design/drawing-tools/wall-art/wall-art-fill.svg?v=7cd0d6a25d23f99420b153dd4d4ef372f09d23ef96d4ad38e44fc21654c30f4c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
