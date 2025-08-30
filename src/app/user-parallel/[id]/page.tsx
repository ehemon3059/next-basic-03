import { Suspense } from "react";

type Post = {
    UserId: number;
    id: number;
    title: string;
    body: string;
}

type Album = {
    userID : number;
    id: number;
    title: string;

};

async function getUserPost(userID:string){
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const res = await fetch(`http://jsonplaceholder.typicode.com/posts?userId=${userID}`);
    return res.json();
}
async function getUserAlbum(userID:string){
        
    const res = await fetch(`http://jsonplaceholder.typicode.com/albums?userId=${userID}`);
    return res.json();
}

export default async function UserProfile({
    params,
}:{
    params: Promise<{ id:string}>;

}){
    const {id} = await params;

    const postData = getUserPost(id);
    const albumData = getUserAlbum(id);

    const [posts,albums] =  await Promise.all([postData, albumData]);

    return (
        <div className="p-4 max-w-7xl mx-auto">
            <h1 className="text-3xl font-extrabold mb-8">User Profile</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h2 className="text-2xl font-bold mb-4">Posts</h2>
                    <div className="space-y-4">
                        {posts.map((post:Post) => (
                            <div key={post.id} className="bg-white shadow-md rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-gray-800 leading-tight">{post.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{post.body}</p>
                            </div>
                        ))}
                        
                    
                    </div>
                </div>
                <div>
                    <h2 className="text-2xl font-bold mb-4">Albums</h2>
                   
                        <div className="space-y-4">
                            {albums.map((album:Album) => (
                                <div key={album.id} className="bg-white shadow-md rounded-lg p-6">
                                    <h3 className=" text-gray-700 ">{album.title}</h3>
                                    
                                </div>
                            ))}

                        </div>
        
                    

                </div>  
            
            </div>
        </div>
    )
}