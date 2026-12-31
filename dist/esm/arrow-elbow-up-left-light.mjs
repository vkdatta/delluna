export const name="arrow-elbow-up-left-light";
export const id="dl_5b25a29e6d9e47f48b64";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-up-left/arrow-elbow-up-left-light.svg?v=91996ba0058b8f353644be78e5a99e8dcd5b9e2c9566789653eec98c5a50d539",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
