export const name="envelope-open";
export const id="dl_4044b787205b4bff9882";
export const url=new URL("../icons/communication/email/envelope-open/envelope-open.svg?v=538aa142c231df1b004e7dfd2c709be06a3be062adf7a24f0ff52f31e5de3a87",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
