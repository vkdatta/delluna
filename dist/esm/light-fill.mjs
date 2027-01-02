export const name="light-fill";
export const id="dl_d816c5b805b71a351437";
export const url=new URL("../icons/smart-home/lighting/light/light-fill.svg?v=ebac6678cd0521b9467aaf6dc5c24cbb4b607a7c94bea2208cb3bf4aa0449075",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
