export const name="baseball-cap";
export const id="dl_12a7b75157114f92b250";
export const url=new URL("../icons/leisure/sports/baseball-cap/baseball-cap.svg?v=9b9ee4713e4fedc8600e82a3d9e50403a6a29e1e3c6e52e7b4e226ff0650b994",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
