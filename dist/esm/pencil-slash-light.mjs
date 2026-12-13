export const name="pencil-slash-light";
export const id="dl_fad2a7a47b284e76ad8f";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-slash/pencil-slash-light.svg?v=a565f577f3adcf24e07b5a8eceb9c30636c58eb9d0db881512564fdab24e8a27",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
