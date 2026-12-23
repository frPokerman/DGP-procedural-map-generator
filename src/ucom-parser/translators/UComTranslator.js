import { ObjectRepository } from './ObjectRepository.js';
import { UComAsset } from '../language/objects/UComAsset.js';
import { UComPrototype } from '../language/objects/UComPrototype.js';
import { UComConstant } from '../language/objects/UComConstant.js';
import { UComFile } from './UComFile.js';

export class UComTranslator
{
    constructor()
    {
        this.repository = new ObjectRepository();
        this.files = {};
    }

    async translate(file, data = null)
    {
        if (file in this.files) return this.files[file];

        let vf = this.files[file] = new UComFile();
        
        data ??= await fetch(file).then((res) => res.text());
        vf.fill(data);

        // vf.translate();
        try
        {
            vf.parse();
        
        }
        catch (error)
        {
            console.warn(error);
        }

        return vf;
    }

    bulkTranslate(files)
    {
        return Promise.all(files.map(
            (file) => this.translate(file)
        ));
    }
}

/*

define ASSET main_room inherit room
{
    width = 3
    height = 3
    preview_bg = Color(0, 0, 255)
}

--> Does extend / import ?
    --> Is import in same file ?
        No: Try parsing it first
            --> Not found ?
                --> Error, exit

--> No block comment ?


*/