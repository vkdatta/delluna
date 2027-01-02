export const name="pinboard";
export const id="dl_7f9b13c020591f247e27";
export const url=new URL("../icons/ui/layout-panels/pinboard/pinboard.svg?v=ef30144ac33a536f07092f7b21376b42fd31d6ff4409bfd3ac1d5c6e45c62e5b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
