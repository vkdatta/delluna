export const name="water-loss-fill";
export const id="dl_ea487f8145117ce62a50";
export const url=new URL("../icons/nature/weather/water-loss/water-loss-fill.svg?v=bb1b505b823ee2d6c84fe7ec052745a11b66164c23b611382e59c92b1e85f024",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
