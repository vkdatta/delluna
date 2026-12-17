export const name="door-open";
export const id="dl_ff73ef87428545d18d0c";
export const url=new URL("../icons/smart-home/doors-windows-furniture/door-open/door-open.svg?v=fc110c40bbfb55f82513702c7eab63d00f2e5ce3435748a554995108ba7fc22d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
