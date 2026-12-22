export const name="switch-left";
export const id="dl_0edfbae14cefed714d04";
export const url=new URL("../icons/ui/selection-controls/switch-left/switch-left.svg?v=1b00b8f047c357ade085cc6f1e5bef9323965c217ac0039a6d551ddfeb2f96f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
