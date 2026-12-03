export class AssetsDiscoverer
{
    constructor(assets_folder)
    {
        this.assets_folder = assets_folder;
        this.files = [];
    }

    async discover()
    {
        throw new Error(
            'Abstract method called!' +
            'You must override this method and must not call its super method.'
        );
    }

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