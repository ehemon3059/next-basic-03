import { PrismaClient } from "../src/generated/prisma";


const prisma = new PrismaClient();

const seedProducts =  async () => {
    const count = await prisma.product.count();
    if(count === 0){
        await prisma.product.createMany({
            data:[
                {title:"Product 1", price:100, description:"This is product 1"},
                {title:"Product 2", price:200, description:"This is product 2"},
                {title:"Product 3", price:300, description:"This is product 3"},
                {title:"Product 4", price:400, description:"This is product 4"},
                {title:"Product 5", price:500, description:"This is product 5"},    
            ]
        })
    }
};
    seedProducts();

    //Normal data get assending order
    // export async function getProducts(){
    //     await new Promise ((resolve) => setTimeout(resolve,1500));
    //     return prisma.product.findMany();
    // }

    //data get desecnding order
    export async function getProducts(query?: string) {

    await new Promise ((resolve) => setTimeout(resolve,1500));
   // await new Promise ((resolve) => resolve);

        if(query){
            return prisma.product.findMany({
                where:{
                    OR: [
                        {title: {contains: query}},
                        {description: {contains: query}},
                     ],
                },
            })
        }


    return prisma.product.findMany({
        orderBy: {
            id: 'desc'
        }
    });
}

    //without setTime out
    // export async function getProducts() {
    // return prisma.product.findMany();
    // }

    export async function getProduct(id: number){
        await new Promise((resolve) => setTimeout(resolve,1500));
        return prisma.product.findUnique({
            where: {id},
        });
    }

    export async function addProduct(
        title: string,
        price: number,
        description:string
    ){
        await new Promise((resolve) => setTimeout(resolve,1500));
        return prisma.product.create({
            data: {title, price, description},
        });
    }

    export async function updateProduct(
        id: number,
        title: string,
        price: number,
        description:string
    ){

        await new Promise((resolve)=> setTimeout(resolve,1500));
        return prisma.product.update({
            where: {id},
            data: {title, price, description},
        });
    }

    export async function deleteProduct(id: number){
        await new Promise((resolve)=> setTimeout(resolve,1500));
        return prisma.product.delete({
            where: {id},
        });
    }