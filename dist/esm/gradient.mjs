export const name="gradient";
export const id="dl_38f1febde70642a9b999";
export const url=new URL("../icons/shapes/lines-dots-patterns/gradient/gradient.svg?v=24e817636474a1dfd0a7389d2aec6e9d2f44728a0bbd9f9afe40da9a30413aa0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
