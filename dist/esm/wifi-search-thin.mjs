export const name="wifi-search-thin";
export const id="dl_4cd5660aef8d4b0fa1f9";
export const url=new URL("../icons/wifi-icons/wifi-search/wifi-search-thin.svg?v=d5b4b7b92ac1b732c89c4057832ddd4cf628bcdf28fc021224ad643f6a77427f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
