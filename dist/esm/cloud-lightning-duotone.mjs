export const name="cloud-lightning-duotone";
export const id="dl_325756e062f1483892b0";
export const url=new URL("../icons/nature/weather/cloud-lightning/cloud-lightning-duotone.svg?v=fd71cd76fd067cc726614ca17508b0cf036ae63c5ac5d029bad74998d960904f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
