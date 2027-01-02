export const name="chevron-first";
export const id="dl_1f18f8eb418e4569ace8";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-first/chevron-first.svg?v=b536052325442cc77b27b4a275f26cf18f968eb73082fc1fca14a8ffe0bbd5bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
