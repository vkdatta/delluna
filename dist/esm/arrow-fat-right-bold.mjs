export const name="arrow-fat-right-bold";
export const id="dl_77be4270ccfb4d0ba846";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-right/arrow-fat-right-bold.svg?v=7d83dfa17b050b2f12a5084b1086b899465292f52a0daad7ca02e4d14d637f9a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
