export const name="asterisk-simple-light";
export const id="dl_8e3f9e1d04724a18a24f";
export const url=new URL("../icons/symbols/flags-signs/asterisk-simple/asterisk-simple-light.svg?v=5b6958d4b9a832312ca697882f2afab3e6d5c1d4799acf8506c225db20d99543",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
