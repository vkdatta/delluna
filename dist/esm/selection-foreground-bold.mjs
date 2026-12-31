export const name="selection-foreground-bold";
export const id="dl_6b9b97c218c195874f6d";
export const url=new URL("../icons/ui/selection-controls/selection-foreground/selection-foreground-bold.svg?v=82adfef55d7fa54c241314aed43da36aa7b744dac51f6ef593883592e140487c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
