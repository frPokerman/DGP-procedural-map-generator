/**
 * @typedef {Object} AssetItem
 * @property {string} name The name of the asset
 * @property {string} path The path to the asset
 * @property {boolean} is_dir Whether the asset is a directory
 * @property {AssetItem[]|null} files The files within the asset, if it's a directory
 * @memberof AssetsDiscoverer
 */

/**
 * Base class for discovering assets in a folder.
 * @namespace
 */
export class AssetsDiscoverer
{
    /**
     * Creates a new assets discoverer.
     * @param {string} assets_folder The path to the assets folder
     */
    constructor(assets_folder)
    {
        /**
         * The path to the assets folder.
         * @type {string}
         */
        this.assets_folder = assets_folder;

        /**
         * The discovered assets.
         * @type {AssetItem[]}
         */
        this.files = [];
    }

    /**
     * Discovers the assets in the folder.
     * @typedef
     * @returns {Promise<AssetItem[]>} A promise that resolves when the discovery is complete
     */
    async discover()
    {
        throw new Error(
            'Abstract method called!' +
            'You must override this method and must not call its super method.'
        );
    }

    /**
     * Flattens the discovered assets into a single array of paths.
     * @returns {string[]} A flattened array of all asset paths
     */
    flatten()
    {
        function loop(items)
        {
            return [].concat(...items.map(
                (item) => item.files === null ? item.path : loop(item.files)
            ));
        }

        return loop(this.files);
    }

    /**
     * Returns a string representation of the discovered assets.
     * @returns {string} A string representing the assets in a tree-like format
     */
    toString()
    {
        function loop(items, indent = 0)
        {
            let string = '';
            for (let item of items)
            {
                string += ' '.repeat(indent * 2) + '- ' + item.name;
                if (item.files === null)
                {
                    string += '\n';
                }
                else
                {
                    string += '/\n';
                    string += loop(item.files, indent + 1);
                }
            }

            return string;
        }

        return loop(this.files);
    }
}