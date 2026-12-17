export const name="chess_bishop-bold";
export const id="dl_879900aa6d1d42a19b3d";
export const url=new URL("../icons/icons/chess_bishop/chess_bishop-bold.svg?v=51a35091ca59b108df79397e39417fbe039065b98c4b631357d21cdfa8b696c8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
