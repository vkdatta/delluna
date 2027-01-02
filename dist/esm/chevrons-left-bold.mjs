export const name="chevrons-left-bold";
export const id="dl_1d9f8333690d4a4b9dc5";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left/chevrons-left-bold.svg?v=4596f53c9912cec80f40ddebb732d4c9602318fcdde60bf625d20133bb1b80ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
