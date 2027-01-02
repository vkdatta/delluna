export const name="single-bed";
export const id="dl_03e3b0f456cc781eccb9";
export const url=new URL("../icons/smart-home/doors-windows-furniture/single-bed/single-bed.svg?v=bc4c249072bb63b9e78218bbc6219390a2e1fd0da3f012d906148749331ea2a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
