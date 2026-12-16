import {test, expect} from '@playwright/test';

test('static product table', async({page})=>{
    await page.goto('https://sdetqa.vercel.app/autoplay.html');

    const table = page.locator('table').first();
    const headers = table.locator('tr th');
    const rows = table.locator('tbody tr');

    console.log("Number of Rows :", await rows.count());
    console.log("Number of columns :",await headers.count());


    await expect(headers).toHaveCount(5);
    await expect(rows).toHaveCount(4);


    const thirdRow = rows.nth(2).locator('td');
    console.log(" thirdRow cells are :", await thirdRow.allInnerTexts())
    //await expect(thirdRow).toHaveText("[ 'Keyboard', 'Electronics', '$79', '0', 'Out of Stock' ]")

    const tabledata =[];
    console.log("Product Name \t Category \t Price\t Stock\t Status\t");

    for(let r=0; r<await rows.count(); r++){
        const values = await rows.nth(r).locator('td').allInnerTexts();
        tabledata.push(values);
        console.log(`Row ${r+1}:`, values);
    }

    console.log('specific row :', tabledata[1])

    const productNames =[];

    for(let r=0; r<tabledata.length; r++){
        productNames.push(tabledata[r][0])
        
    }
    console.log(" Product Names:", productNames);
    expect(productNames).toEqual([ 'Laptop', 'Mouse', 'Keyboard', 'Monitor' ]);

    const outOfStock =[];

    for(let r=0;r<tabledata.length;r++){
        if(tabledata[r][3]==="0"){
            outOfStock.push(tabledata[r][0])
        }
    }
    console.log("outOfStock products :", outOfStock);
    expect(outOfStock).toEqual([ 'Keyboard' ]);

    const inStock = []

    for(let r=0;r<tabledata.length; r++){
        if(tabledata[r][4]==="In Stock"){
            inStock.push(tabledata[r][0])
        }
    }
    console.log("inStock products:", inStock)
    expect(inStock).toEqual([ 'Laptop', 'Mouse', 'Monitor' ]);

    let mouseprice;

    for(let r=0;r<tabledata.length;r++){
        if(tabledata[r][0]==="Mouse"){
            mouseprice = tabledata[r][2];
            break; 
        }
    }

    console.log("MousePrice:", mouseprice);

    let totalPrice =0;

    for(let i=0;i<tabledata.length;i++){
        totalPrice += Number(tabledata[i][2].replace("$", ""))
    }
    console.log("Total price:", totalPrice);
    expect(totalPrice).toEqual(1456);

    const ExpensiveProduct =[];
    for(let i=0;i<tabledata.length;i++){
       const price = Number(tabledata[i][2].replace("$", ""));
        if(price>100){
            ExpensiveProduct.push(tabledata[i][0]);
        }
        
    }
    console.log("ExpensiveProduct:", ExpensiveProduct);
    expect(ExpensiveProduct).toEqual(['Laptop', 'Monitor']);


    let maxprice = Number(tabledata[0][2].replace("$", ""));
    let minprice = Number(tabledata[0][2].replace("$", ""));

    for(let i=0;i<tabledata.length;i++){
        const price = Number(tabledata[i][2].replace("$", ""))
        if(price > maxprice){
            maxprice = price;
        }
        if(price < minprice){
            minprice = price;
        }
    }
    console.log("Maxprice :", maxprice);
    console.log("Minprice :", minprice);
    expect(minprice).toBe(29);
    expect(maxprice).toBe(999);


})