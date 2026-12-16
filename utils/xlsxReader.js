import * as XLSX from 'xlsx';
import path from 'path';

export function readExcel(filepath, sheetName) {
    const workbook = XLSX.readFile(filepath);
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet);
    return data;
}
