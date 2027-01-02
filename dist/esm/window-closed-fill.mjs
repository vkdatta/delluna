export const name="window-closed-fill";
export const id="dl_a38326835686e29aba31";
export const url=new URL("../icons/ui/windows-tabs/window-closed/window-closed-fill.svg?v=a845180a404d5383ea41eee1d18d7edde6592beef03853209a42e2ebb96fefae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
