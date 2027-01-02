export const name="browse-activity";
export const id="dl_b930e2f7957f299c036c";
export const url=new URL("../icons/ui/windows-tabs/browse-activity/browse-activity.svg?v=8fbc8c41314c953fc1d161c76fdc75e6185676ed516d4543aa6c9b9f7e10634e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
