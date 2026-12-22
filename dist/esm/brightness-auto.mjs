export const name="brightness-auto";
export const id="dl_2772a8797b61bfdc4f61";
export const url=new URL("../icons/ui/display-theme/brightness-auto/brightness-auto.svg?v=27927aa8b56c37cd796f5f6bd4a344f6f27919c0325d3df2062fb8ee50f9cd6d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
