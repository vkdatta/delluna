export const name="switch-left";
export const id="dl_0edfbae14cefed714d04";
export const url=new URL("../icons/ui/selection-controls/switch-left/switch-left.svg?v=27950b76749c32028a97f237a9a6ea11dbabf8484ba5ea07d53048f59f0e1d6e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
