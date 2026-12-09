import { AssetsDiscoverer } from './AssetsDiscoverer.js';

/**
 * Discoverer for assets served by Visual Studio Code Live Server extension.
 * @extends AssetsDiscoverer
 */
export class LiveServerDiscoverer extends AssetsDiscoverer
{
    async discover()
    {
        const assets_folder = this.assets_folder;
        async function loop(directory)
        {
            let data = await fetch(directory).then((res) => res.text());
            let doc = new DOMParser().parseFromString(data, 'text/html');

            let files = await Promise.all(
                Array.from(doc.getElementById('files').children)
                .map(async(file) =>
                {
                    let infos = file.querySelector('a');
                    let path = infos.getAttribute('href');
                    let is_dir = infos.classList.contains('icon-directory');

                    if (!path.startsWith(assets_folder)) return null;

                    return {
                        name: infos.querySelector('.name').textContent,
                        path, is_dir,
                        files: is_dir ? (await loop(path)) : null
                    };
                })
            );
            
            return files.filter((file) => file !== null);
        }

        return this.files = await(loop(this.assets_folder));
    }
}