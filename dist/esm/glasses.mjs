export const name="glasses";
export const id="dl_046f7648b58c4bf69ba0";
export const url=new URL("../icons/leisure/fashion/glasses/glasses.svg?v=1c3bcfff6a85e92c4735b6af0b9cc24e49cbb6924b09da080235bd2e33ceb69f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
