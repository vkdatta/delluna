export const name="dock-to-bottom";
export const id="dl_18e14a3048e990122301";
export const url=new URL("../icons/devices/peripherals/dock-to-bottom/dock-to-bottom.svg?v=02fceb9d3477a21c7a99962d8444919e4cc3a85e80bbb045b5ca04f204fcdc40",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
