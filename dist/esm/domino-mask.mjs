export const name="domino-mask";
export const id="dl_7929d542fd5321b87864";
export const url=new URL("../icons/health-medical/medical-care/domino-mask/domino-mask.svg?v=39896a08eb97987f6b6f86db7703ac81f5815d6022084c87a0ca216ba7f55d21",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
