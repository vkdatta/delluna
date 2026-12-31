export const name="bed-thin";
export const id="dl_d7d7fdd945b04c018569";
export const url=new URL("../icons/smart-home/doors-windows-furniture/bed/bed-thin.svg?v=559ee59720350069472ae30fe319efd26e841fb8e90a41e8c626cd39fb463c10",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
