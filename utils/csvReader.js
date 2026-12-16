import fs from 'fs';
import {parse} from 'csv-parse/sync';

/**
 * @returns {{Username: string, Password: string, Expected: string}[]}
 */


export function readCSV(filepath){
    const fileContent = fs.readFileSync(filepath);
    const records = parse(fileContent,{
        columns:true,
        skip_empty_line:true
    })
    return records;
}