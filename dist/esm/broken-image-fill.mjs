export const name="broken-image-fill";
export const id="dl_504725011ad278dc7c18";
export const url=new URL("../icons/media/images-gallery/broken-image/broken-image-fill.svg?v=9c93fb5ff50e9ba9e8eebfafa435e8509f93a86e316e6b69f9e811098bd53c71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
