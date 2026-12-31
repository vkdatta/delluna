export const name="stool-light";
export const id="dl_6f7012ca4db1980e1da7";
export const url=new URL("../icons/smart-home/doors-windows-furniture/stool/stool-light.svg?v=753059ee5e3055b53f1afa9fcb0df278421e024bcf4d68e1aaf88acc5998c233",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
