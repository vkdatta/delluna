export const name="loader-circle";
export const id="dl_972179fdbc7e4d5d923b";
export const url=new URL("../icons/ui/loading-progress/loader-circle/loader-circle.svg?v=9bd686b6ce6c8bb5969666c97c8c0eb4a34e81893250a439eabcce6535a67ad2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
