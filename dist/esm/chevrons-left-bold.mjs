export const name="chevrons-left-bold";
export const id="dl_1d9f8333690d4a4b9dc5";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left/chevrons-left-bold.svg?v=7400fcb53f2bebcc536161abbc7debce1f6b80a7bc62929b9fd1764663ee32f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
