export const name="sports-tennis";
export const id="dl_a42548496c3fad360b98";
export const url=new URL("../icons/leisure/sports/sports-tennis/sports-tennis.svg?v=ce8c9ee215bc58c35e1b9a275c5f36bd09002a6ba311b8c4fde5627a22fb07d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
