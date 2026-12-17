export const name="arrow-elbow-right-up-duotone";
export const id="dl_447c8d4f9e68438494c8";
export const url=new URL("../icons/arrows/straight/arrow-elbow-right-up/arrow-elbow-right-up-duotone.svg?v=272e28eafeddaf669a77ebf9ebf01793ab5ba3050045e0a076038425e925f6ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
